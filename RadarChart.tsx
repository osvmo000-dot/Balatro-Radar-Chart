import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

// ============================================================
// 文字浮动参数（与 JokerCard 保持一致）
// ============================================================
const TEXT_FLOAT_AMPLITUDE = 0.6;
const TEXT_FLOAT_FREQ = 2;
const TEXT_FLOAT_PHASE_STEP = 180;
// ============================================================

// ============================================================
// ✨ 【特殊小丑称号调节面板】
//    位置 = 总分文字的左侧中线对称位（总分在雷达右侧 angle 0，称号在左侧 angle π），
//    漂浮公式/旋转与总分文字完全同一套变量 → 天然同步。
//    字号：48px（比属性数值"5/5"大）；黑色描边 2px 单方向（细边，不再用总分的 7px 厚边）。
//    想整体右移几像素调 LEFT_TAG_OFFSET_X。
const LEFT_TAG_FONT_SIZE = 48;
const LEFT_TAG_OFFSET_X = 0;
// ============================================================

// ============================================================
// ✨ 称号下层涌现小方块（以"最佳XX"为发散中心向四周扩散；
//    颜色由 SSequence 传入：gold 组白色 / blueprint 红黄蓝）
// ============================================================
const TAG_SPARKLE_COUNT = 24;          // 同屏方块数量
const TAG_SPARKLE_MIN_SIZE = 7;        // 最小边长 px
const TAG_SPARKLE_MAX_SIZE = 14;       // 最大边长 px
const TAG_SPARKLE_SPREAD_RADIUS = 150; // 扩散半径 px
const TAG_SPARKLE_OPACITY = 0.9;       // 峰值不透明度
const TAG_SPARKLE_CYCLE_MIN = 1.6;     // 生命周期最短秒
const TAG_SPARKLE_CYCLE_MAX = 2.8;     // 生命周期最长秒
// ============================================================

// 确定性伪随机（逐帧一致，方块不抖动）
const mulberry32 = (seed: number) => {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

const hashString = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

// ✨ 特殊称号下层涌现小方块：以称号文字中心为发散原点向四周扩散，正弦渐显渐隐循环
const TagSparkles: React.FC<{ seedKey: string; colors: string[] }> = ({
  seedKey,
  colors,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const squares = Array.from({ length: TAG_SPARKLE_COUNT }, (_, i) => {
    const rnd = mulberry32(hashString(seedKey) + i * 1013);
    const phase = rnd();
    const cycle =
      TAG_SPARKLE_CYCLE_MIN +
      rnd() * (TAG_SPARKLE_CYCLE_MAX - TAG_SPARKLE_CYCLE_MIN);
    const angle = rnd() * Math.PI * 2;
    const size =
      TAG_SPARKLE_MIN_SIZE +
      rnd() * (TAG_SPARKLE_MAX_SIZE - TAG_SPARKLE_MIN_SIZE);
    const rotation = rnd() * 90 - 45;
    const local = (time / cycle + phase) % 1; // 0→1：涌现-扩散-消失
    const dist = TAG_SPARKLE_SPREAD_RADIUS * local;
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      size,
      rotation,
      opacity: Math.sin(local * Math.PI) * TAG_SPARKLE_OPACITY,
      color: colors[i % colors.length],
    };
  });

  return (
    <div
      style={{
        position: "absolute",
        // ✨ 发散原点 = 称号文字正中：容器尺寸 = 文字尺寸，
        //    left/top 50% 恰好落在文字中心（不再是左上角）
        left: "50%",
        top: "50%",
        width: 0,
        height: 0,
        pointerEvents: "none",
      }}
    >
      {squares.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            transform: `translate(${s.x - s.size / 2}px, ${s.y - s.size / 2}px) rotate(${s.rotation}deg)`,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
};

// 浮动文字组件：按字符独立浮动
const FloatingText: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const chars = Array.from(text);

  return (
    <span style={{ display: "inline-block" }}>
      {chars.map((char, index) => {
        const offsetY =
          TEXT_FLOAT_AMPLITUDE *
          Math.sin(TEXT_FLOAT_FREQ * time + TEXT_FLOAT_PHASE_STEP * index);
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              transform: `translateY(${offsetY}px)`,
              whiteSpace: "pre-wrap",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
};

interface RadarChartProps {
  stats: { label: string; value: number; note: string }[];
  size?: number;
  color?: string;
  showLabels?: boolean;
  showAvgPolygon?: boolean;
  showDataPolygon?: boolean;
  score?: number;
  scoreColor?: string;
  extraScore?: number;
  // 每个标签的"出现帧"，用于触发一次闪光
  labelRevealFrames?: Record<string, number>;
  // 闪光持续帧数
  labelRevealFlashDurationFrames?: number;
  // 红色虚线平均值弹出帧（全局帧）；不传则立即显示
  avgRevealFrame?: number;
  // 平均值弹出闪光持续帧数
  avgFlashDurationFrames?: number;
  // 虚线中间的文字注释（仅开场占位阶段使用）；传 null 或不传则不显示
  avgLabelText?: string | null;
  // 总分位置弹出文字（"来赌吧！"）；不传则不显示
  scorePopText?: string | null;
  // 总分位置弹出文字弹出帧（全局帧）；不传则立即显示
  scorePopFrame?: number;
  // "来赌吧！"放大动画起始帧（与全 UI 容器闪光同帧；不传则不放大）
  scorePopScaleBoostStartFrame?: number;
  // "来赌吧！"放大动画持续帧数（默认 6，= 容器闪光亮度最大所需帧）
  scorePopScaleBoostDurationFrames?: number;
  // "来赌吧！"放大目标倍率（默认 1 = 不放大）
  scorePopScaleBoostTarget?: number;
  // 总分位置占位文字（如 "？？"）：与数字总分完全相同的
  // 字体(PixelScore)/字号(size*0.185)/描边辉光/浮动；不传则不显示
  scorePlaceholderText?: string | null;
  // 雷达得分霓虹折线 + 总分数字脉冲帧（全局帧数组，如 4/12 拍 + 抬起 + 飞出）：
  // 折线发光 + 总分震动/白光闪光；不传则不触发
  scorePulseFrames?: number[];
  // 脉冲持续帧数（默认 24，与容器震动一致）
  scorePulseDurationFrames?: number;
  // ✨ 特殊小丑称号（雷达左边沿、与总分文字沿中线对称；样式/漂浮与总分一致，
  //    字号 48px + 2px 细黑描边；不传则不显示；清屏时随雷达容器一并消失）
  leftTagText?: string | null;
  // ✨ 称号下层涌现小方块颜色（白色 / 红黄蓝）；不传则只有称号没有方块
  leftTagSparkleColors?: string[];
}

export const RadarChart: React.FC<RadarChartProps> = ({
  stats,
  size = 800,
  color = "#ffffff",
  showLabels = true,
  showAvgPolygon = true,
  showDataPolygon = true,
  score = null,
  scoreColor = "rgba(255,255,255,1)",
  extraScore,
  labelRevealFrames = {},
  labelRevealFlashDurationFrames = 30,
  avgRevealFrame,
  avgFlashDurationFrames = 30,
  avgLabelText = null,
  scorePopText = null,
  scorePopFrame,
  scorePopScaleBoostStartFrame,
  scorePopScaleBoostDurationFrames = 6,
  scorePopScaleBoostTarget = 1,
  scorePlaceholderText = null,
  scorePulseFrames = [],
  scorePulseDurationFrames = 24,
  leftTagText = null,
  leftTagSparkleColors,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const progress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const center = size / 2;
  const radius = size / 2 - 130;
  const angleStep = (Math.PI * 2) / 6;

  const fixedOrder = [
    "数值",
    "泛用",
    "稳定",
    "过渡",
    "损益",
    "启动",
  ];

  const ringRadii = [
    radius / 6,
    radius * 0.35,
    radius * 0.55,
    radius * (23 / 30),
    radius,
  ];

  const ringRadius6 = 1.25 * radius;

  const valueToRadius = (value: number): number => {
    const clamped = Math.max(0, Math.min(6, value));
    if (clamped <= 1) {
      return clamped * ringRadii[0];
    } else if (clamped <= 2) {
      return ringRadii[0] + (clamped - 1) * (ringRadii[1] - ringRadii[0]);
    } else if (clamped <= 3) {
      return ringRadii[1] + (clamped - 2) * (ringRadii[2] - ringRadii[1]);
    } else if (clamped <= 4) {
      return ringRadii[2] + (clamped - 3) * (ringRadii[3] - ringRadii[2]);
    } else if (clamped <= 5) {
      return ringRadii[3] + (clamped - 4) * (ringRadii[4] - ringRadii[3]);
    } else {
      return ringRadii[4] + (clamped - 5) * (ringRadius6 - ringRadii[4]);
    }
  };

  const statsByLabel: Record<string, { label: string; value: number; note: string }> = {};
  stats.forEach((stat) => {
    const labelMap: Record<string, string> = {
      "对局泛用性": "泛用",
      "泛用性": "泛用",
      "收益稳定性": "稳定",
      "稳定性": "稳定",
      "代价友好度": "损益",
      "代价友好": "损益",
      "过渡能力": "过渡",
      "启动方式": "启动",
    };
    const mappedLabel = labelMap[stat.label] || stat.label;
    statsByLabel[mappedLabel] = stat;
  });

  const averageValues = [3.34, 2.85, 3.72, 1.91, 3.24, 3.29];

  const dataPoints = fixedOrder.map((label, i) => {
    const stat = statsByLabel[label];
    const value = stat && Number.isFinite(stat.value) ? stat.value : 0;
    const angle = -Math.PI / 2 + i * angleStep;
    const baseR = valueToRadius(value);
    const r = baseR * progress;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  });

  const avgDataPoints = fixedOrder.map((_, i) => {
    const value = averageValues[i];
    const angle = -Math.PI / 2 + i * angleStep;
    const baseR = valueToRadius(value);
    const r = baseR * progress;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  });

  // ===== 红色虚线平均值弹出动画 =====
  const AVG_POP_DURATION_FRAMES = 18;
  const avgLocal = avgRevealFrame === undefined ? -1 : frame - avgRevealFrame;
  const avgVisible =
    showAvgPolygon && (avgRevealFrame === undefined || frame >= avgRevealFrame);
  const avgPopProgress =
    avgRevealFrame === undefined
      ? 1
      : interpolate(avgLocal, [0, AVG_POP_DURATION_FRAMES], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
  const avgFlashIntensity =
    avgRevealFrame === undefined
      ? 0
      : interpolate(avgLocal, [0, avgFlashDurationFrames], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  // ============================================================

  // ===== 总分位置弹出文字动画（"来赌吧！"） =====
  const SCORE_POP_DURATION_FRAMES = 18;
  const SCORE_POP_FLASH_DURATION_FRAMES = 72;
  const scorePopLocal =
    scorePopFrame === undefined ? -1 : frame - scorePopFrame;
  const scorePopVisible =
    scorePopText != null &&
    (scorePopFrame === undefined || frame >= scorePopFrame);
  const scorePopProgress =
    scorePopFrame === undefined
      ? 1
      : interpolate(scorePopLocal, [0, SCORE_POP_DURATION_FRAMES], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
  const scorePopFlashIntensity =
    scorePopFrame === undefined
      ? 0
      : interpolate(
          scorePopLocal,
          [0, SCORE_POP_FLASH_DURATION_FRAMES],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );
  // ============================================================

  // ===== "来赌吧！"放大倍率（与全 UI 容器闪光同步：闪光亮度最大时完成放大） =====
  const scorePopScaleBoost =
    scorePopScaleBoostStartFrame === undefined
      ? 1
      : interpolate(
          frame,
          [
            scorePopScaleBoostStartFrame,
            scorePopScaleBoostStartFrame + scorePopScaleBoostDurationFrames,
          ],
          [1, scorePopScaleBoostTarget],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }
        );
  // ============================================================

  // 🎴 雷达折线 + 总分脉冲（震动 + 白光闪光，参数对齐容器震动）
  //    想调亮度/帧数/幅度就改这里
const SCORE_PULSE_FLASH_FRAMES = 7;    // 闪光持续帧数
const SCORE_PULSE_FLASH_BLUR = 36;     // 总分数字光晕半径 px
const SCORE_PULSE_FLASH_ALPHA = 0.9;   // 总分数字白光峰值亮度（0~1）
const SCORE_PULSE_POLYGON_BLUR = 24;   // 折线光晕半径 px
const SCORE_PULSE_POLYGON_ALPHA = 0.8; // 折线白光峰值透明度（0~1）
const SCORE_PULSE_SHAKE_AMPLITUDE = 14;  // 震动幅度 px
const SCORE_PULSE_SHAKE_DAMPING = 0.18;  // 衰减速度，越大震得越短
  const SCORE_PULSE_SHAKE_FREQ_X = 1.3;
  const SCORE_PULSE_SHAKE_FREQ_Y = 1.5;
  const SCORE_PULSE_SHAKE_PHASE_Y = 0.7;
const SCORE_PULSE_SHAKE_CLAMP = 21;      // 单帧位移上限：幅度改大必须同步调大，否则被截断

  let scorePulseLocal = -1;
  let scorePulseAmp = 0;
  for (const tf of scorePulseFrames) {
    const local = frame - tf;
    if (local >= 0 && local < scorePulseDurationFrames) {
      scorePulseLocal = local;
      scorePulseAmp = Math.exp(-SCORE_PULSE_SHAKE_DAMPING * local);
      break;
    }
  }
  const scorePulseShakeX =
    scorePulseLocal >= 0
      ? Math.max(
          -SCORE_PULSE_SHAKE_CLAMP,
          Math.min(
            SCORE_PULSE_SHAKE_CLAMP,
            SCORE_PULSE_SHAKE_AMPLITUDE *
              Math.sin(scorePulseLocal * SCORE_PULSE_SHAKE_FREQ_X) *
              scorePulseAmp
          )
        )
      : 0;
  const scorePulseShakeY =
    scorePulseLocal >= 0
      ? Math.max(
          -SCORE_PULSE_SHAKE_CLAMP,
          Math.min(
            SCORE_PULSE_SHAKE_CLAMP,
            SCORE_PULSE_SHAKE_AMPLITUDE *
              Math.sin(
                scorePulseLocal * SCORE_PULSE_SHAKE_FREQ_Y +
                  SCORE_PULSE_SHAKE_PHASE_Y
              ) *
              scorePulseAmp
          )
        )
      : 0;
  const scorePulseFlash =
    scorePulseLocal >= 0 && scorePulseLocal < SCORE_PULSE_FLASH_FRAMES
      ? Math.sin((scorePulseLocal / SCORE_PULSE_FLASH_FRAMES) * Math.PI)
      : 0;
  // ============================================================

  // 总分浮动动画
  const scoreFloatX = 0.05 * Math.sin(1.436 * time + 1.3);
  const scoreFloatY = 0.03 * Math.sin(0.666 * time + 0.7);
  const scoreFloatR = 0.02 * Math.sin(2.0 * time + 2.1);
  const floatPixelX = scoreFloatX * (size * 0.05);
  const floatPixelY = scoreFloatY * (size * 0.05);

  // ===== 总分文字样式（原样保留，含黑色描边） =====
  const scoreOutlineColor = "rgba(0,0,0,1)";
  const outlineOffsets = [7];
  const outlineShadows = outlineOffsets.flatMap((offset) => [
    `${offset}px ${offset}px 0 ${scoreOutlineColor}`,
    `${-offset}px ${-offset}px 0 ${scoreOutlineColor}`,
    `${offset}px ${-offset}px 0 ${scoreOutlineColor}`,
    `${-offset}px ${offset}px 0 ${scoreOutlineColor}`,
    `${offset}px 0 0 ${scoreOutlineColor}`,
    `${-offset}px 0 0 ${scoreOutlineColor}`,
    `0 ${offset}px 0 ${scoreOutlineColor}`,
    `0 ${-offset}px 0 ${scoreOutlineColor}`,
  ]);
  const glowColor = scoreColor.replace("rgb", "rgba").replace(")", ",0.5)");
  const glowShadows = [`0 0 5px ${glowColor}`, `0 0 140px ${glowColor}`];
  const extraGlowShadows = [`0 0 0px ${glowColor}`, `0 0 40px ${glowColor}`];
  const textShadowString = [...extraGlowShadows, ...outlineShadows, ...glowShadows].join(", ");
  // ============================================================

  // ✨ 特殊称号文字样式：霓虹辉光与总分同色；黑色描边 2px 单方向（比总分的 7px 细）
  const leftTagTextShadow = `2px 2px 0 rgba(0,0,0,0.85), 0 0 8px ${glowColor}, 0 0 24px ${glowColor}`;

  const gridOpacity = [0.1, 0.18, 0.28, 0.38, 0.85];
  const axisOpacities = [0, 0, 0, 0, 0, 0];

  const gridPolygons = [];
  for (let level = 1; level <= 5; level++) {
    const r = ringRadii[level - 1];
    const points = fixedOrder
      .map((_, i) => {
        const angle = -Math.PI / 2 + i * angleStep;
        return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
      })
      .join(" ");
    const isOuter = level === 5;
    const strokeColor = isOuter
      ? `rgba(98,178,238,${gridOpacity[level - 1]})`
      : `rgba(255,255,255,${gridOpacity[level - 1]})`;
    gridPolygons.push(
      <polygon
        key={level}
        points={points}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2"
      />
    );
  }

  const axes = fixedOrder.map((_, i) => {
    const angle = -Math.PI / 2 + i * angleStep;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return (
      <line
        key={i}
        x1={center}
        y1={center}
        x2={x}
        y2={y}
        stroke={`rgba(255,255,255,${axisOpacities[i]})`}
        strokeWidth="2"
      />
    );
  });

  const dataPolygonPoints = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const avgPolygonPoints = avgDataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  const specialLabels = ["数值", "过渡"];

  const labelColorMap: Record<string, string> = {
    "数值": "rgba(238,98,98,0.95)",
    "泛用": "rgba(238,178,98,1)",
    "启动": "rgba(238,178,98,1)",
    "损益": "rgba(71, 165, 255,1)",
    "过渡": "rgba(71, 165, 255,1)",
    "稳定": "rgba(71, 165, 255,1)"
  };

  const scoreDistance = radius * 1.5;
  const scoreX = center + scoreDistance * Math.cos(0);
  const scoreY = center + scoreDistance * Math.sin(0);

  // ✨ 特殊称号位置：总分文字在雷达右侧（角度 0），称号在左侧沿中线对称（角度 π）
  const leftTagX = center - scoreDistance * Math.cos(0) + LEFT_TAG_OFFSET_X;
  const leftTagY = center + scoreDistance * Math.sin(0);

  const extraScoreNum = Number(extraScore);
  const showExtraScore = Number.isFinite(extraScoreNum) && extraScoreNum > 0;

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'PixelFont', sans-serif",
        overflow: "visible",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", top: 0, left: 0, zIndex: 4, overflow: "visible" }}
      >
        {gridPolygons}
        {axes}
        {avgVisible && (
          <g opacity={avgPopProgress}>
            {avgFlashIntensity > 0 && (
              <polygon
                points={avgPolygonPoints}
                fill="none"
                stroke="rgba(255,80,80,1)"
                strokeWidth={7}
                strokeLinejoin="round"
                strokeDasharray="8,8"
                opacity={avgFlashIntensity * 0.65}
                style={{ filter: "blur(6px)" }}
              />
            )}
            <polygon
              points={avgPolygonPoints}
              fill="none"
              stroke={`rgba(255,80,80,${(0.4 + 0.55 * avgFlashIntensity).toFixed(3)})`}
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeDasharray="8,8"
              transform={`translate(${center} ${center}) scale(${avgPopProgress}) translate(${-center} ${-center})`}
            />
          </g>
        )}
        {showDataPolygon && (
          <g transform={`translate(${scorePulseShakeX} ${scorePulseShakeY})`}>
            {/* 脉冲白光闪光层 */}
            {scorePulseFlash > 0 && (
              <polygon
                points={dataPolygonPoints}
                fill="none"
                stroke="rgba(255,255,240,1)"
                strokeWidth={12}
                strokeLinejoin="round"
                opacity={SCORE_PULSE_POLYGON_ALPHA * scorePulseFlash}
                style={{ filter: `blur(${4 + SCORE_PULSE_POLYGON_BLUR * scorePulseFlash}px)` }}
              />
            )}
            <polygon
              points={dataPolygonPoints}
              fill="none"
              stroke={color}
              strokeWidth={8}
              strokeLinejoin="round"
              opacity={0.7}
              style={{ filter: "blur(8px)" }}
            />
            <polygon
              points={dataPolygonPoints}
              fill="rgba(255,255,255,0.25)"
              stroke={color}
              strokeWidth="4"
            />
          </g>
        )}
      </svg>

      <div
        style={{
          position: "absolute",
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: "#fff",
          opacity: 0.1,
          boxShadow: "0 0 6px rgba(255,255,255,0.02)",
          zIndex: 4,
        }}
      />

      {/* 红色虚线平均值文字注释（仅开场占位阶段显示） */}
      {avgVisible && avgLabelText != null && (
        <div
          style={{
            position: "absolute",
            left: center,
            top: center,
            transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * avgPopProgress})`,
            opacity: avgPopProgress,
            fontSize: 26,
            fontFamily: "'PixelFont', sans-serif",
            color: "rgb(170,80,80)",
            textShadow:
              avgFlashIntensity > 0
                ? `2px 2px 0px rgba(0,0,0,0.7), 0 0 ${Math.round(
                    20 * avgFlashIntensity
                  )}px rgba(255,80,80,${avgFlashIntensity.toFixed(2)})`
                : "0px 0px 0px rgba(0,0,0,0.7)",
            zIndex: 5,
            pointerEvents: "none",
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {avgLabelText}
        </div>
      )}

      {/* 总分位置弹出文字（"来赌吧！"，霓虹色与总分一致） */}
      {scorePopVisible && scorePopText != null && (
        <div
          style={{
            position: "absolute",
            left: scoreX,
            top: scoreY,
            transform: `translate(-50%, -50%) translate(${floatPixelX}px, ${floatPixelY}px) rotate(${scoreFloatR}rad) scale(${(0.7 + 0.3 * scorePopProgress) * scorePopScaleBoost})`,
            opacity: scorePopProgress,
            fontSize: size * 0.1,
            color: scoreColor,
            fontFamily: "'PixelFont', sans-serif",
            textShadow:
              scorePopFlashIntensity > 0
                ? `${textShadowString}, 0 0 ${Math.round(
                    24 * scorePopFlashIntensity
                  )}px rgba(255,255,255,${scorePopFlashIntensity.toFixed(2)})`
                : textShadowString,
            zIndex: 6,
            pointerEvents: "none",
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {scorePopText}
        </div>
      )}

      {showLabels && (
        <>
          {fixedOrder.map((label, i) => {
            const stat = statsByLabel[label];
            if (!stat) return null;

            const angle = -Math.PI / 2 + i * angleStep;
            const baseLabelRadius = radius + 140;
            const isSpecial = specialLabels.includes(label);
            const extraOffset = isSpecial ? -54 : 30;
            const labelRadius = baseLabelRadius + extraOffset;
            const x = center + labelRadius * Math.cos(angle);
            const y = center + labelRadius * Math.sin(angle);
            const minHeight = isSpecial ? 110 : 120;

            const labelColor = labelColorMap[label] || "rgba(255,255,255,1)";
            const valueText = Number.isFinite(stat.value) ? `${stat.value}/5` : `?/5`;

            // 出现时闪光一次：从最强开始衰减
            const revealFrame = labelRevealFrames[label];
            const flashLocal = revealFrame !== undefined ? frame - revealFrame : -1;
            const flashIntensity =
              flashLocal >= 0 && flashLocal < labelRevealFlashDurationFrames
                ? interpolate(
                    flashLocal,
                    [0, labelRevealFlashDurationFrames],
                    [1, 0],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }
                  )
                : 0;

            return (
              <div
                key={label}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  transform: "translate(-50%, -50%)",
                  width: 264,
                  minHeight: minHeight,
                  backgroundColor:
                    flashIntensity > 0
                      ? `rgba(${Math.round(15 + 70 * flashIntensity)},${Math.round(
                          15 + 70 * flashIntensity
                        )},${Math.round(25 + 80 * flashIntensity)},0.7)`
                      : "rgba(15,15,25,0.7)",
                  border: "none",
                  borderRadius: 10,
                  boxShadow:
                    flashIntensity > 0
                      ? `0px 2px 0px rgba(0,0,0,0.5), 0 0 ${Math.round(
                          30 * flashIntensity
                        )}px rgba(255,255,255,${(0.9 * flashIntensity).toFixed(2)})`
                      : "0px 2px 0px rgba(0,0,0,0.5)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "10px 12px",
                  boxSizing: "border-box",
                  pointerEvents: "none",
                  textAlign: "center",
                  color: "white",
                  zIndex: 3,
                }}
              >
                <span
                  style={{
                    fontSize: 27,
                    fontWeight: "bold",
                    textShadow:
                      flashIntensity > 0
                        ? `2px 2px 0px #000, 0 0 ${Math.round(
                            18 * flashIntensity
                          )}px rgba(255,255,255,${flashIntensity.toFixed(2)})`
                        : "2px 2px 0px #000",
                    lineHeight: 1.2,
                    color: labelColor,
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "center",
                    gap: "0.1em",
                  }}
                >
                  {/* 汉字部分：保持原字号 */}
                  <span style={{ fontSize: 30 }}>
                    <FloatingText text={label} />
                  </span>
                  {/* 数值部分：加大字号 */}
                  <span style={{ fontSize: 33, transform: "translateY(3px)" }}>
                    <FloatingText text={valueText} />
                  </span>
                </span>

                <span
                  style={{
                    fontSize: 22,
                    color: "rgba(255,255,255,0.65)",
                    textShadow: "1px 1px 0px #000",
                    marginTop: 4,
                    lineHeight: 1.3,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  <FloatingText text={stat.note} />
                </span>
              </div>
            );
          })}
        </>
      )}

      {/* ✨ 特殊小丑称号（雷达左边沿，与总分文字沿中线对称；
          漂浮与总分同公式 → 同步；48px + 2px 细黑描边 + 霓虹辉光。
          下层以称号文字中心为发散原点向四周涌现小方块（白色/红黄蓝）。
          清屏时整个雷达容器被卸载 → 称号与方块一并去除） */}
      {leftTagText != null && (
        <div
          style={{
            position: "absolute",
            left: leftTagX,
            top: leftTagY,
                        transform: `translate(-50%, -50%) translate(${floatPixelX + scorePulseShakeX}px, ${floatPixelY + scorePulseShakeY}px) rotate(${scoreFloatR}rad)`,
            zIndex: 5,
            pointerEvents: "none",
          }}
        >
          {leftTagSparkleColors && leftTagSparkleColors.length > 0 && (
            <TagSparkles seedKey={leftTagText} colors={leftTagSparkleColors} />
          )}
          <div
            style={{
              position: "relative",
              fontSize: LEFT_TAG_FONT_SIZE,
              color: scoreColor,
              fontFamily: "'PixelScore', 'PixelFont', sans-serif",
              letterSpacing: "0.05em",
              // ✨ 抵消 letter-spacing 末尾空距：方块中心对准文字视觉中心
              marginRight: "-0.05em",
              textAlign: "center",
              textShadow: leftTagTextShadow,
              whiteSpace: "nowrap",
            }}
          >
            {leftTagText}
          </div>
        </div>
      )}

      {(score !== null || scorePlaceholderText != null) && (
        <div
          style={{
            position: "absolute",
            left: scoreX,
            top: scoreY,
            transform: `translate(-50%, -50%) translate(${floatPixelX + scorePulseShakeX}px, ${floatPixelY + scorePulseShakeY}px) rotate(${scoreFloatR}rad)`,
            fontSize: size * 0.185,
            color: scoreColor,
            fontFamily: "'PixelScore', sans-serif",
            letterSpacing: "0.05em",
            textAlign: "center",
            textShadow:
              scorePulseFlash > 0
                ? `${textShadowString}, 0 0 ${Math.round(
                    SCORE_PULSE_FLASH_BLUR * scorePulseFlash
                  )}px rgba(255,255,240,${(
                    SCORE_PULSE_FLASH_ALPHA * scorePulseFlash
                  ).toFixed(2)})`
                : textShadowString,
            zIndex: 5,
            pointerEvents: "none",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {showExtraScore && score !== null && (
            <span
              style={{
                position: "absolute",
                right: "100%",
                top: "50%",
                fontSize: 36,
                marginRight: "0.2em",
                lineHeight: 1,
                display: "inline-block",
                transform: "translateY(+21px)",
                textShadow: `0 0 8px ${glowColor}, 0 0 20px ${glowColor}`,
              }}
            >
              +{extraScoreNum}
            </span>
          )}
          <span>{score !== null ? score : scorePlaceholderText}</span>
        </div>
      )}
    </div>
  );
};