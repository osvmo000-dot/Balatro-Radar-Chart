import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

// ============================================================
// 🟪 小方块粒子组件（原版 particles.lua 的确定性移植）
// ------------------------------------------------------------
// 原版行为逐条对应：
//   - timer：每隔 intervalFrames 生成一个（float 支持亚帧，如 0.18）
//   - pulse_max：总生成数上限（爆开瞬间用 20）
//   - fill：出生点在卡片矩形内随机；否则出生在中心
//   - lifespan：方块大小封套 min(2·min(age, L−age)/L, 1)·maxSizePx
//     → 从小到大再消失（"涌现消失"）
//   - speed/vel_variation：velocity = speed·(rand·variation + 1−variation)·0.7
//     → 沿随机方向 (sin dir, cos dir) 漂移，每秒衰减 7%
//   - r_vel：自转；fade(delay)：整体淡出
// ------------------------------------------------------------
// ⚠️ Remotion 约束：纯函数式模拟 + 种子化 PRNG，任意帧独立可重现，
//    不使用 useEffect 逐步状态、不使用 Math.random()。
// ============================================================

export const PARTICLE_WHITE: [number, number, number, number][] = [
  [1, 1, 1, 1],
];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface SquareParticlesProps {
  /** 开始生成帧 */
  startFrame: number;
  /** 生成间隔（帧，支持小数） */
  intervalFrames: number;
  /** 方块生命周期（帧） */
  lifespanFrames: number;
  /** 方块最大边长（px） */
  maxSizePx: number;
  /** 漂移速度（px/秒） */
  speedPx: number;
  /** 速度随机度 0~1，默认 1 */
  velVariation?: number;
  /** 总生成数上限（原版 pulse_max，默认无限） */
  pulseMax?: number;
  /** 停止生成帧（原版 max 置 0，默认不停止） */
  stopFrame?: number;
  /** 出生矩形（相对组件中心），不传则出生在中心 */
  fillRect?: { w: number; h: number };
  /** 颜色数组，每颗粒子出生时随机取一个 */
  colours?: [number, number, number, number][];
  /** 整体淡出开始帧 */
  fadeStartFrame?: number;
  /** 整体淡出持续帧 */
  fadeDurationFrames?: number;
  /** 场景种子（保证跨帧确定性） */
  seed?: number;
}

export const SquareParticles: React.FC<SquareParticlesProps> = ({
  startFrame,
  intervalFrames,
  lifespanFrames,
  maxSizePx,
  speedPx,
  velVariation = 1,
  pulseMax,
  stopFrame,
  fillRect,
  colours = PARTICLE_WHITE,
  fadeStartFrame,
  fadeDurationFrames = 1,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dt = 1 / fps;

  if (frame < startFrame || intervalFrames <= 0 || lifespanFrames <= 0) {
    return null;
  }

  const effectiveStop = stopFrame === undefined ? frame : Math.min(frame, stopFrame);
  if (effectiveStop < startFrame) return null;

  const elapsed = effectiveStop - startFrame;
  let spawnCount = Math.floor(elapsed / intervalFrames) + 1;
  if (pulseMax !== undefined) spawnCount = Math.min(spawnCount, pulseMax);

  const rand = mulberry32(seed >>> 0);
  const particles: {
    x: number;
    y: number;
    size: number;
    facingDeg: number;
    fill: string;
  }[] = [];

  for (let i = 0; i < spawnCount; i++) {
    const spawnFrame = startFrame + i * intervalFrames;

    // ⚠️ 必须先按固定顺序消耗随机数（含已死亡/未出生的粒子），
    //    否则后续粒子的参数会因前面粒子死亡而漂移，破坏跨帧确定性。
    const ox = fillRect ? (rand() - 0.5) * fillRect.w : 0;
    const oy = fillRect ? (rand() - 0.5) * fillRect.h : 0;
    const dir = rand() * Math.PI * 2;
    const facing = rand() * Math.PI * 2;
    const v0 = speedPx * (velVariation * rand() + (1 - velVariation)) * 0.7;
    const rVel = 0.2 * (0.5 - rand());
    const colour =
      colours.length > 0
        ? colours[Math.floor(rand() * colours.length)]
        : ([1, 1, 1, 1] as [number, number, number, number]);

    const ageFrames = frame - spawnFrame;
    if (ageFrames < 0 || ageFrames >= lifespanFrames) continue;

    // 从出生帧积分到当前帧：漂移 + 自转 + 速度衰减（原版 move() 顺序）
    let x = ox;
    let y = oy;
    let facingRad = facing;
    let vel = v0;
    for (let f = spawnFrame + 1; f <= frame; f++) {
      x += vel * Math.sin(dir) * dt;
      y += vel * Math.cos(dir) * dt;
      facingRad += rVel * dt;
      vel = Math.max(0, vel - vel * 0.07 * dt);
    }

    // 大小封套：涌现 → 峰值 → 消失（原版三角形封套）
    const ageSec = ageFrames * dt;
    const lifeSec = lifespanFrames * dt;
    const size = Math.min(
      2 *
        Math.min(
          (ageSec / lifeSec) * maxSizePx,
          maxSizePx * ((lifeSec - ageSec) / lifeSec)
        ),
      maxSizePx
    );
    if (size <= 0) continue;

    // 整体淡出（原版 fade_alpha）
    let alpha = colour[3];
    if (fadeStartFrame !== undefined && frame >= fadeStartFrame) {
      const fp = Math.min(
        1,
        (frame - fadeStartFrame) / Math.max(1, fadeDurationFrames)
      );
      alpha *= 1 - fp;
    }
    if (alpha <= 0) continue;

    const r = Math.round(colour[0] * 255);
    const g = Math.round(colour[1] * 255);
    const b = Math.round(colour[2] * 255);
    particles.push({
      x,
      y,
      size,
      facingDeg: (facingRad * 180) / Math.PI,
      fill: `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(4)})`,
    });
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1"
        height="1"
        viewBox="0 0 1 1"
        style={{
          overflow: "visible",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        {particles.map((p, idx) => (
          <g key={idx} transform={`translate(${p.x} ${p.y}) rotate(${p.facingDeg})`}>
            <rect
              x={-p.size / 2}
              y={-p.size / 2}
              width={p.size}
              height={p.size}
              fill={p.fill}
              shapeRendering="crispEdges"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};