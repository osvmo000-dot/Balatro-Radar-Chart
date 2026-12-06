import React, { useEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

// ====================== 阻滞效果参数（可按需调整） ======================
// 阻滞持续帧数：从切换帧开始的持续时长
const BLOCK_DURATION_FRAMES = 20;
// 时间回溯最大帧数：阻滞中时间最多倒退多少帧（转换为秒）
const BLOCK_AMPLITUDE_FRAMES = -90;
// 曲线指数：1 为标准正弦；小于 1 时减速更集中在前段（可自行调试）
const BLOCK_CURVE_EXPONENT = 0.6;
// 🎯 凝滞缓动下限：触底/保持段保留的动画速度比例（1 = 常速）。
// 最慢时像素仍在爬行，不再出现"完全静止"。0.12 = 每秒走 0.12s 的动画量。
// 想更明显的慢动作调 0.2；想几乎停住但非静止调 0.06。
const FREEZE_MIN_SPEED = 0.12;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ============================================================
// 🌀 漩涡中心横向偏移时间轴（S 级演出专用，只在本组件内生效）
// 常规画面：offset = 0.12（偏右，涡心 ≈ 右侧总分位置）。
// 33200 帧起缓慢左移：开头 12s 余弦缓入 → 中段匀速 → 结尾 12s 余弦缓出，
// 37420 帧缓出结束，offset 精确 = 0（涡心完全位于屏幕中心）。
// 之后保持居中，直到 S1.MP4 全屏遮罩帧（vortexCenterReturnFrame 传入）：
// 该帧瞬间移回 0.12——画面被视频完全遮住，跳变不可见。
// 未传 vortexCenterReturnFrame（JokerPage 等）：37420 后保持居中
// （JokerPage 在接管帧前就退场，实际渲染不到那么远，零影响）。
// ============================================================
const VORTEX_CENTER_REST_OFFSET_X = 0.12;  // 默认偏右偏移（对齐右侧总分）
const VORTEX_CENTER_MOVE_START_FRAME = 33200; // 开始缓慢左移
const VORTEX_CENTER_MOVE_END_FRAME = 37420;   // 缓动结束，涡心完全居中

const getVortexCenterOffsetX = (
  currentFrame: number,
  fps: number,
  returnFrame?: number
) => {
  // S1.MP4 全屏遮罩帧起：移回偏右默认位（被视频遮住，不可见）
  if (returnFrame !== undefined && currentFrame >= returnFrame) {
    return VORTEX_CENTER_REST_OFFSET_X;
  }
  if (currentFrame < VORTEX_CENTER_MOVE_START_FRAME) {
    return VORTEX_CENTER_REST_OFFSET_X;
  }
  if (currentFrame >= VORTEX_CENTER_MOVE_END_FRAME) {
    return 0; // 已完全居中
  }

  const span = VORTEX_CENTER_MOVE_END_FRAME - VORTEX_CENTER_MOVE_START_FRAME;
  const E = Math.min(Math.round(12 * fps), Math.floor(span / 2)); // 12s 缓动，两端各一次
  const D = VORTEX_CENTER_REST_OFFSET_X; // 总位移 0.12 → 0
  // 等效匀速速度：两端余弦段各占 0.5E，其余为全速 → 总积分 = span - E
  const v = D / Math.max(1, span - E);

  const t = currentFrame - VORTEX_CENTER_MOVE_START_FRAME;
  let traveled: number;
  if (t < E) {
    // 余弦缓入：速度 0 → v
    traveled =
      v * (0.5 * t - (E / (2 * Math.PI)) * Math.sin((Math.PI * t) / E));
  } else if (t < span - E) {
    // 中段匀速
    traveled = v * (0.5 * E + (t - E));
  } else {
    // 余弦缓出：速度 v → 0，u=E 时积分恰好走满 D
    const u = t - (span - E);
    traveled =
      v *
      (0.5 * E +
        (span - 2 * E) +
        0.5 * u +
        (E / (2 * Math.PI)) * Math.sin((Math.PI * u) / E));
  }
  return VORTEX_CENTER_REST_OFFSET_X - traveled;
};
// ======================================================================
// ======================================================================

// 顶点着色器
const vertexShaderSource = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// 片段着色器（从你提供的代码转换，做了兼容处理）
const fragmentShaderSource = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_spin_time;
uniform vec4 u_colour_1;
uniform vec4 u_colour_2;
uniform vec4 u_colour_3;
uniform float u_contrast;
uniform float u_spin_amount;
uniform float u_center_offset_x; // 🌀 漩涡中心横向偏移（0.12=偏右对齐总分，0=屏幕正中）

#define PIXEL_SIZE_FAC 600.
#define SPIN_EASE 0.5

void main() {
    vec2 screen_coords = gl_FragCoord.xy;
    float pixel_size = length(u_resolution) / PIXEL_SIZE_FAC;
    vec2 uv = (floor(screen_coords * (1.0 / pixel_size)) * pixel_size - 0.5 * u_resolution) / length(u_resolution) - vec2(u_center_offset_x, 0.0);
    float uv_len = length(uv);

    float speed = (u_spin_time * SPIN_EASE * 0.2) + 302.2;
    float new_pixel_angle = atan(uv.y, uv.x) + speed - SPIN_EASE * 20.0 * (1.0 * u_spin_amount * uv_len + (1.0 - 1.0 * u_spin_amount));
    vec2 mid = (u_resolution / length(u_resolution)) / 2.0;
    uv = (vec2((uv_len * cos(new_pixel_angle) + mid.x), (uv_len * sin(new_pixel_angle) + mid.y)) - mid);

    uv *= 30.0;
    speed = u_time * 2.0;
    vec2 uv2 = vec2(uv.x + uv.y);

    for (int i = 0; i < 5; i++) {
        uv2 += sin(max(uv.x, uv.y)) + uv;
        uv += 0.5 * vec2(cos(5.1123314 + 0.353 * uv2.y + speed * 0.131121),
                          sin(uv2.x - 0.113 * speed));
        uv -= 1.0 * cos(uv.x + uv.y) - 1.0 * sin(uv.x * 0.711 - uv.y);
    }

    float contrast_mod = (0.25 * u_contrast + 0.5 * u_spin_amount + 1.2);
    float paint_res = min(2.0, max(0.0, length(uv) * 0.035 * contrast_mod));
    float c1p = max(0.0, 1.0 - contrast_mod * abs(1.0 - paint_res));
    float c2p = max(0.0, 1.0 - contrast_mod * abs(paint_res));
    float c3p = 1.0 - min(1.0, c1p + c2p);

    vec4 ret_col = (0.3 / u_contrast) * u_colour_1 + (1.0 - 0.3 / u_contrast) * (u_colour_1 * c1p + u_colour_2 * c2p + vec4(c3p * u_colour_3.rgb, c3p * u_colour_1.a));
    gl_FragColor = ret_col;
}
`;

// 编译着色器
function compileShader(gl: WebGLRenderingContext, source: string, type: number) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

// 绘制函数
function draw(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  uniforms: any,
  width: number,
  height: number,
  time: number,
  spinTime: number,
  colors?: {
    c1: [number, number, number];
    c2: [number, number, number];
    c3: [number, number, number];
    spin?: number;
    spinSpeed?: number;
  },
  centerOffsetX: number = VORTEX_CENTER_REST_OFFSET_X
) {
  gl.useProgram(program);
  gl.viewport(0, 0, width, height);

  gl.uniform2f(uniforms.u_resolution, width, height);
  gl.uniform1f(uniforms.u_time, time);

  // 🧵 u_spin_time 由调用方直接给出（分段积分后的旋转钟），不再乘 spinSpeed
  gl.uniform1f(uniforms.u_spin_time, spinTime);

  // 柔和黄蓝配色（不饱和）—— DEFAULT 配色；如果外部传入 colors 则使用外部配色
  const c1 = colors?.c1 ?? [0.85, 0.25, 0.25]; // 淡黄
  const c2 = colors?.c2 ?? [0.25, 0.45, 0.85]; // 淡蓝
  const c3 = colors?.c3 ?? [0.20, 0.25, 0.65]; // 深蓝灰

  gl.uniform4fv(uniforms.u_colour_1, [...c1, 1.0]);
  gl.uniform4fv(uniforms.u_colour_2, [...c2, 1.0]);
  gl.uniform4fv(uniforms.u_colour_3, [...c3, 1.0]);

  const contrast = 1.2;
  const spinAmount = colors?.spin ?? 0.05; // 漩涡强度，0~1
  gl.uniform1f(uniforms.u_contrast, contrast);
  gl.uniform1f(uniforms.u_spin_amount, spinAmount);

  // 🌀 漩涡中心横向偏移（0.12=偏右对齐总分 → S 级演出期间缓慢移到 0=屏幕正中）
  gl.uniform1f(uniforms.u_center_offset_x, centerOffsetX);

  gl.clearColor(0.0, 0.0, 0.0, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

export const Background: React.FC<{
  switchFrames?: number[];
  colors?: {
    c1: [number, number, number];
    c2: [number, number, number];
    c3: [number, number, number];
    spin?: number;
    spinSpeed?: number;
  };
  // 🧊 凝滞：freezeStart 起缓凝 → freezeFull 完全冻结 → freezeHoldEnd 保持结束
  // → unfreezeEnd 缓释完成（动画速度恢复 1）
  freezeStartFrame?: number;
  freezeFullFrame?: number;
  freezeHoldEndFrame?: number;
  unfreezeEndFrame?: number;
   // 🧵 新增：背景时间段数组（与 sTimelineConfig 一致，按 startFrame 升序）。
  // 传入后旋转相位改为分段积分：换段只改增加量，相位连续，不再转圈较位。
  // ⚠️ 建议在 0 帧补一段"基础段"（startFrame=0、转速=首段前的转速），保证前后相位无缝。
  // 不传该参数时行为与原版完全一致（对其他区域零影响）。
  segments?: Array<{
    startFrame: number;
    durationFrames: number;
    spin?: number;
    spinSpeed?: number;
  }>;
  // 🌀 切换后"惯性加速"（阻滞脉冲）持续帧数，实例级覆盖。
  // 默认沿用全局 BLOCK_DURATION_FRAMES=20；SSequence 传 40 实现时长翻倍。
  // 其他调用处不传 → 与原来完全一致（零影响）。
  blockDurationFrames?: number;
  // 🌀 漩涡中心回归帧：从该帧起瞬间移回偏右（0.12）。
  // SSequence 传 S_ENTRANCE_MP4_FRAME（S1.MP4 全屏遮罩帧，跳变被视频盖住）。
  // 不传 = 永不回归（37420 后保持居中）。
  vortexCenterReturnFrame?: number;
}> = ({ switchFrames = [], colors, freezeStartFrame, freezeFullFrame, freezeHoldEndFrame, unfreezeEndFrame, segments, blockDurationFrames, vortexCenterReturnFrame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig(); // 获取 fps

  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const uniformsRef = useRef<any>({});

  // 计算"阻滞 + 凝滞"后的实际时间
  const getAdjustedTime = (currentFrame: number) => {
    const baseTime = currentFrame / fps; // 原始时间（秒）

    // ① 阻滞偏移（switchFrames 触发的短时回溯/推进）
    // 🌀 S级"惯性加速"时长翻倍：持续帧数实例可覆盖（默认 20，SSequence 传 40）
    const blockDur = Math.max(1, blockDurationFrames ?? BLOCK_DURATION_FRAMES);
    let offsetFrames = 0;
    for (const triggerFrame of switchFrames) {
      const localFrame = currentFrame - triggerFrame;
      if (localFrame < 0) continue;
      if (localFrame < blockDur) {
        const progress = localFrame / blockDur;
        const easedProgress = Math.pow(progress, BLOCK_CURVE_EXPONENT);
        const sinValue = Math.sin(easedProgress * (Math.PI / 2));
        offsetFrames += BLOCK_AMPLITUDE_FRAMES * sinValue;
      } else {
        offsetFrames += BLOCK_AMPLITUDE_FRAMES;
      }
    }

    // ② 🧊 凝滞偏移（缓凝 → [可选保持] → 缓释 → 恢复，全程平滑无跳变）：
    //    帧 x 处动画时间 = x - offset(x)，动画速度 = 1 - offset'
    //    [freezeStart, freezeFull]：速度 k + (1-k)*0.5*(1+cos(pi*t))，1→k（渐缓）
    //    [freezeFull, freezeHoldEnd]：速度 k（慢速爬行，不再静止；holdEnd===full 时此段长 0）
    //    [freezeHoldEnd, unfreezeEnd]：速度 k + (1-k)*0.5*(1-cos(pi*u))，k→1（缓释）
    //    unfreezeEnd 之后：速度恢复 1
    //    k = FREEZE_MIN_SPEED：最慢点保留的爬行速度
    let freezeOffsetFrames = 0;
    if (
      freezeStartFrame !== undefined &&
      freezeFullFrame !== undefined &&
      freezeHoldEndFrame !== undefined &&
      unfreezeEndFrame !== undefined
    ) {
      const F0 = freezeStartFrame;
      const F1 = Math.max(F0 + 1, freezeFullFrame);
      const D1 = F1 - F0;
      const F2 = Math.max(F1, freezeHoldEndFrame);
      const F3 = Math.max(F2 + 1, unfreezeEndFrame);
      const D2 = F3 - F2;
      const t = clamp01((currentFrame - F0) / D1); // 缓凝进度
      const u = clamp01((currentFrame - F2) / D2); // 缓释进度
      const k = FREEZE_MIN_SPEED;      // 最慢速度下限
      const kIntegral = 0.5 + 0.5 * k; // 一段 ramp 以 k 为底时的完整积分系数

      let animFrames: number; // 动画时钟相对 F0 的前进量
      if (currentFrame < F0) {
        animFrames = 0;
      } else if (currentFrame < F1) {
        animFrames =
          D1 * (k * t + (1 - k) * (0.5 * t + (0.5 * Math.sin(t * Math.PI)) / Math.PI));
      } else if (currentFrame < F2) {
        // 保持段：不再完全停住，以最慢速度 k 爬行（当前 F2===F1，此段长 0）
        animFrames = D1 * kIntegral + k * (currentFrame - F1);
      } else if (currentFrame < F3) {
        animFrames =
          D1 * kIntegral +
          k * (F2 - F1) +
          D2 * (k * u + (1 - k) * (0.5 * u - (0.5 * Math.sin(u * Math.PI)) / Math.PI));
      } else {
        animFrames =
          D1 * kIntegral + k * (F2 - F1) + D2 * kIntegral + (currentFrame - F3);
      }
      const wallFrames = Math.max(0, currentFrame - F0);
      freezeOffsetFrames = wallFrames - animFrames;
    }

    // 调整后的时间 = 原始时间 - 偏移（偏移为正时使时间减速/滞后）
    return baseTime - (offsetFrames + freezeOffsetFrames) / fps;
  };

  // 🧵 分段积分旋转钟（只改增加量，相位连续）：
  //   旧行为：u_spin_time = spinSpeed × 全局调整时间 → 换段瞬间相位跳变 ∝ 已走过总时长
  //   新行为：Σ(每帧中点按单段引擎缓动后的转速 × 该帧调整时间增量)
  //          → 换段瞬间相位连续；转速变化与 SSequence 单段引擎同款 ease-out quad
  //   spin（扭曲度）仍直接使用 colors.spin（SSequence 单段引擎已做缓动），此处不再二次处理
  //   缓存表惰性向前生长、幂等：与渲染顺序无关，符合 Remotion 逐帧确定性渲染
  const spinClockCacheRef = useRef<{ key: string; end: number; prefix: number[] } | null>(null);

  const getSpinClock = (currentFrame: number) => {
    // 未传 segments：完全保持原行为（对其他区域零影响）
    if (!segments || segments.length === 0) {
      return getAdjustedTime(currentFrame) * (colors?.spinSpeed ?? 1);
    }

    const firstStart = segments[0].startFrame;
    // 首段之前（generic 兜底）：按首段转速匀速走原公式，保证首段起点相位连续
    if (currentFrame < firstStart) {
      return getAdjustedTime(currentFrame) * (segments[0].spinSpeed ?? colors?.spinSpeed ?? 1);
    }

    const key = JSON.stringify([
      fps,
      switchFrames,
      freezeStartFrame,
      freezeFullFrame,
      freezeHoldEndFrame,
      unfreezeEndFrame,
      segments,
      blockDurationFrames, // 🌀 覆盖值变了要重建积分缓存，否则旋转相位错位
      FREEZE_MIN_SPEED,    // 🎯 最慢速度下限变了也要重建
    ]);
    let cache = spinClockCacheRef.current;
    if (!cache || cache.key !== key) {
      cache = { key, end: firstStart, prefix: [0] };
      spinClockCacheRef.current = cache;
    }
    if (cache.end < currentFrame) {
      for (let f = cache.end + 1; f <= currentFrame; f++) {
        const mid = f - 0.5;
        let spd = 0;
        let found = false;
        let lastSeg: (typeof segments)[number] | null = null;
        for (let i = 0; i < segments.length; i++) {
          const s = segments[i];
          if (mid < s.startFrame) break;
          lastSeg = s;
          const nextStart = segments[i + 1]?.startFrame ?? Number.POSITIVE_INFINITY;
          const effEnd = Math.min(s.startFrame + Math.max(1, s.durationFrames), nextStart);
          if (mid < effEnd) {
            const prevSpeed = i === 0 ? (s.spinSpeed ?? 0) : (segments[i - 1].spinSpeed ?? 0);
            const targetSpeed = s.spinSpeed ?? 0;
            const p = clamp01((mid - s.startFrame) / Math.max(1, s.durationFrames));
            // 🎯 与 SSequence 同步改 linear：拍内转速恒定、每拍上台阶，不再"冲一下→放缓"
            const e = p;
            spd = prevSpeed + (targetSpeed - prevSpeed) * e;
            found = true;
            break;
          }
        }
        // 段间空隙 / 末段之后：保持"上一段"的转速（与 SSequence 单段引擎的保持行为一致）
        if (!found && lastSeg) {
          spd = lastSeg.spinSpeed ?? 0;
        }
        cache.prefix.push(
          cache.prefix[cache.prefix.length - 1] +
            spd * (getAdjustedTime(f) - getAdjustedTime(f - 1))
        );
      }
      cache.end = currentFrame;
    }
    const baseClock = getAdjustedTime(firstStart) * (segments[0].spinSpeed ?? 0);
    return cache.prefix[currentFrame - firstStart] + baseClock;
  };

  const getSpinState = (currentFrame: number) => ({
    spinClock: getSpinClock(currentFrame),
    spinAmount: colors?.spin ?? 0.05,
  });

  // 初始化 WebGL（仅一次）
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = width;
    canvas.height = height;

    const gl = canvas.getContext("webgl", { antialias: false });
    if (!gl) {
      console.error("WebGL not supported");
      return;
    }
    glRef.current = gl;

    gl.viewport(0, 0, width, height);

    const vertexShader = compileShader(gl, vertexShaderSource, gl.VERTEX_SHADER);
    const fragmentShader = compileShader(gl, fragmentShaderSource, gl.FRAGMENT_SHADER);
    const program = gl.createProgram()!;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);
    programRef.current = program;

    // 创建全屏平面
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    );
    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    uniformsRef.current = {
      u_resolution: gl.getUniformLocation(program, "u_resolution"),
      u_time: gl.getUniformLocation(program, "u_time"),
      u_spin_time: gl.getUniformLocation(program, "u_spin_time"),
      u_colour_1: gl.getUniformLocation(program, "u_colour_1"),
      u_colour_2: gl.getUniformLocation(program, "u_colour_2"),
      u_colour_3: gl.getUniformLocation(program, "u_colour_3"),
      u_contrast: gl.getUniformLocation(program, "u_contrast"),
      u_spin_amount: gl.getUniformLocation(program, "u_spin_amount"),
      u_center_offset_x: gl.getUniformLocation(program, "u_center_offset_x"),
    };

    // 初始绘制（时间0）
    draw(gl, program, uniformsRef.current, width, height, 0, 0, colors);
  }, [width, height]);

  // 每帧更新
  useEffect(() => {
    const gl = glRef.current;
    const program = programRef.current;
    const uniforms = uniformsRef.current;
    if (!gl || !program || !uniforms) return;

    // 应用阻滞效果后的时间
    const adjustedTime = getAdjustedTime(frame);
    // 🧵 分段积分旋转钟（换段只改增加量）与 colors 里已缓动的扭曲度
    const { spinClock, spinAmount } = getSpinState(frame);
    // 🌀 漩涡中心横向偏移（33200 → 37420 缓动居中，MP4 遮罩帧回归偏右）
    const centerOffsetX = getVortexCenterOffsetX(frame, fps, vortexCenterReturnFrame);
    draw(gl, program, uniforms, width, height, adjustedTime, spinClock, {
      ...colors,
      spin: spinAmount,
    }, centerOffsetX);
   }, [frame, width, height, fps, switchFrames, colors, freezeStartFrame, freezeFullFrame, freezeHoldEndFrame, unfreezeEndFrame, segments, blockDurationFrames, vortexCenterReturnFrame]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        imageRendering: "pixelated",
      }}
    />
  );
};