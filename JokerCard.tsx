import React from "react";
import { useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { Joker, JokerDescriptionSegment } from "./jokerTypes";

// 图集单格原始尺寸
const CELL_WIDTH = 142;
const CELL_HEIGHT = 190;

// 图集总列数、总行数
const TOTAL_COLS = 10;
const TOTAL_ROWS = 16;

// ============================================================
// 🎚️ 【速度调节面板】：漂浮速度
// ============================================================
export const FLOAT_X_SPEED = 0.436;
export const FLOAT_Y_SPEED = 0.366;
export const FLOAT_ROT_SPEED = 1;
export const TILT_SPEED = 1;
export const BREATHE_SPEED_DIVISOR = 1000;
// ============================================================
// 文字浮动参数（可调）
// ============================================================
const TEXT_FLOAT_AMPLITUDE = 0.6;
const TEXT_FLOAT_FREQ = 2;
const TEXT_FLOAT_PHASE_STEP = 180;
// ============================================================

// ============================================================
// 🕳️ 【地面投影调节面板】
// 剪影层 = 卡牌图 brightness(0) 涂黑 + blur 模糊 + 偏移 + 半透明
// 🎴 脉冲时投影与卡图一起震动、一起闪白光（叠加在偏移之上）；
//    卡牌抬起（lift）时投影仍留在原地（两者只在脉冲瞬间同步）。
// ============================================================
export const GROUND_SHADOW_CONFIG = {
  offsetX: 4,   // 水平偏移（px，正=向右）
  offsetY: 12,  // 垂直偏移（px，正=向下，越大像悬浮越高）
  blur: 1,      // 模糊程度（px，0=锐利剪影，越大越柔）
  opacity: 0.3, // 不透明度（0=消失，1=纯黑实心）
  scaleX: 1,    // 水平缩放（备用，默认 1）
  scaleY: 1,    // 垂直缩放（备用，默认 1）
};

// ============================================================
// 🪩 【传奇小丑灵魂图层投影调节面板】（仅卡面漂浮小图使用）
// ============================================================
const SOUL_SHADOW_CONFIG = {
  offsetX: 2,   // 水平偏移（px）
  offsetY: 11,  // 垂直偏移（px）
  blur: 1,      // 模糊程度（px）
  opacity: 0.4, // 不透明度
};
// ============================================================
// 🔆 【小丑简介文字亮度调节面板】
// 仅影响描述框内文字（含富文本片段），不影响名称与卡图。
// 与 JokerPage 中右侧面板整体亮度（RIGHT_CONTENT_BRIGHTNESS=0.92）相乘。
// ============================================================
export const DESC_TEXT_BRIGHTNESS = 0.89;
export const CARD_NAME_BRIGHTNESS = 0.92;    // 小丑名称
export const CARD_IMAGE_BRIGHTNESS = 0.92;   // 卡图

// ============================================================
// 🎴 【卡图脉冲调节面板】（4/12 拍 + 抬起 + 飞出：卡图+投影 震动 + 白光闪光）
// 卡图本体与地面投影一起脉冲；名称、简介内容不参与脉冲。
// ⚠️ 与 SSequence.tsx 的 CARD_PULSE_FLASH_BLUR / CARD_PULSE_FLASH_ALPHA 保持一致：
//    调亮度/光晕请两处同步修改（SSequence 负责算强度，这里负责渲染）。
// ============================================================
export const CARD_PULSE_FLASH_BLUR = 18;   // 白光光晕半径 px
export const CARD_PULSE_FLASH_ALPHA = 0.7; // 白光峰值亮度（0~1）
// ============================================================

// ============================================================
// ✨ 【特殊小丑发光描边调节面板】
//   发光层 = 卡图同款剪影副本，放在卡牌图像上层（screen 叠加），内收一点点：
//     · 形状完全来自卡图轮廓（圆角/镂空跟着卡图走，没有矩形描边缝隙）
//     · 与卡图本体同一组 pulse 位移 → 震动/抬起/倾斜/灭绝 transform 全程跟随
//     · 地面投影是独立兄弟层，发光不影响投影
//   金色（riff_raff/burnt/mail/trousers/hanging_chad/cavendish）；
//   霓虹灯色（blueprint，与总分文字同色，由 neonGlowColor 传入覆盖）。
//   ⚠️ 涌现小方块已移到 RadarChart 的"最佳XX"称号下层（不再画在卡图下方）。
//   ⚠️ 仅 SSequence 轮换场景传 specialEffects=true 才显示（JokerPage 默认关闭）；
//      cavendish 自毁时由 SSequence 传 false，一并去除发光描边。
// ============================================================
export const SPECIAL_GLOW_GOLD = "#FFD76A";   // 金色描边颜色
export const SPECIAL_GLOW_NEON = "#3FE0FF";   // 霓虹灯色（占位；SSequence 会传 neonColor 覆盖）
export const SPECIAL_GLOW_MIN_RADIUS = 12;     // 呼吸光晕最小半径 px
export const SPECIAL_GLOW_MAX_RADIUS = 18;    // 呼吸光晕最大半径 px
export const SPECIAL_GLOW_BREATHE_SPEED = 2.0;// 呼吸每秒周期数
export const SPECIAL_GLOW_INSET_SCALE = 0.975;// 发光层内收比例（1 = 与卡图同大）
export const SPECIAL_GLOW_OVERLAY_BRIGHTNESS = 0.3; // 只控制卡面被点亮的浓度，不影响光晕
export const SPECIAL_GLOW_ALPHA = 0.5;              // 泛光晕浓度 0~1（主旋钮，0=无光晕）
// ============================================================
// 把 #RRGGBB 或 rgba() 统一套上泛光浓度 alpha
const withGlowAlpha = (color: string, alpha: number): string => {
  const hex = color.trim().match(/^#([0-9a-fA-F]{6})$/);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  const rgba = color.match(/rgba?\(([^)]+)\)/i);
  if (rgba) {
    const parts = rgba[1].split(/[,\s]+/).filter(Boolean);
    if (parts.length >= 3) {
      return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${alpha})`;
    }
  }
  return color;
};
// ✨ 特殊小丑发光描边表
const GOLD_GLOW_JOKER_IDS = new Set([
  "j_riff_raff",
  "j_burnt",
  "j_mail",
  "j_trousers",
  "j_hanging_chad",
  "j_cavendish", // ⚠️ 请核对 cavendish 的实际 id，若不同改这里
]);
const NEON_GLOW_JOKER_IDS = new Set(["j_blueprint"]);

export type CardSpecialEffects = { glow: "gold" | "neon" };

export const getCardSpecialEffects = (
  jokerId: string
): CardSpecialEffects | null => {
  if (GOLD_GLOW_JOKER_IDS.has(jokerId)) {
    return { glow: "gold" };
  }
  if (NEON_GLOW_JOKER_IDS.has(jokerId)) {
    return { glow: "neon" };
  }
  return null;
};

interface JokerCardProps {
  joker: Joker;
  liftPixels?: number;
  // 🎴 卡图脉冲（由 SSequence 传入：4/12 拍 + 抬起 + 飞出帧触发）
  pulseShakeX?: number;  // 水平震动 px（与容器震动同参数，已 clamp ±21）
  pulseShakeY?: number;  // 垂直震动 px
  pulseFlash?: number;   // 白光强度 0~1（前 7 帧正弦峰值，与雷达折线闪光同长）
  /** 🌽 灭绝挤扁（pinch.x）：只作用于卡图 + 地面投影（scaleX 0~1），
   *    名称/简介不挤；阴影与卡图同层缩放、保持一致。1 = 不挤 */
  squashScaleX?: number;
  /** 🌽 灭绝自毁 transform（倾斜 T.r=-0.2 / juice_up / drag 飞出）：
   *    只作用于卡图 + 地面投影；名称、简介 UI 栏保持不动。 */
  extinctionImageTransform?: string;
  /** 🌽 灭绝自毁透明度（飞出渐隐 1→0）：只作用于卡图 + 地面投影 */
  extinctionImageOpacity?: number;
  /** ✨ 特殊特效开关（发光描边；SSequence 轮换场景传 true） */
  specialEffects?: boolean;
  /** ✨ blueprint 霓虹描边颜色（与总分文字同色，SSequence 传 neonColor） */
  neonGlowColor?: string;
}

// 按字符独立浮动（原有逻辑）
const FloatingText: React.FC<{ text: string; whole?: boolean }> = ({ text, whole = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const chars = Array.from(text);
  const commonOffset = whole ? TEXT_FLOAT_AMPLITUDE * Math.sin(TEXT_FLOAT_FREQ * time) : 0;

  return (
    <span style={{ display: "inline-block" }}>
      {chars.map((char, index) => {
        const offsetY = whole
          ? commonOffset
          : TEXT_FLOAT_AMPLITUDE * Math.sin(TEXT_FLOAT_FREQ * time + TEXT_FLOAT_PHASE_STEP * index);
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

// 富文本片段渲染组件（支持 text、styled、xmult）
const RichFloatingText: React.FC<{ segments: JokerDescriptionSegment[] }> = ({ segments }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  return (
    <span style={{ display: "inline" }}>
      {segments.map((seg, segIndex) => {
        if (seg.type === "text") {
          return <FloatingText key={segIndex} text={seg.text} />;
        }
        if (seg.type === "styled") {
          return (
            <span
              key={segIndex}
              style={{
                color: seg.color,
                fontSize: seg.scale ? `${seg.scale * 100}%` : undefined,
                fontWeight: seg.bold ? "bold" : undefined,
                display: "inline-block",
              }}
            >
              <FloatingText text={seg.text} />
            </span>
          );
        }
        if (seg.type === "xmult") {
          // 乘倍符号：红底白字圆角矩形，整体浮动
          const offsetY = TEXT_FLOAT_AMPLITUDE * Math.sin(TEXT_FLOAT_FREQ * time + segIndex * 0.5);
          return (
            <span
              key={segIndex}
              style={{
                display: "inline-block",
                backgroundColor: "#FE5F55",
                color: "#FFFFFF",
                borderRadius: 6,
                padding: "0px 4px",
                lineHeight: 1.4,
                marginRight: 2,
                transform: `translateY(${offsetY}px)`,
              }}
            >
              {seg.text}
            </span>
          );
        }
        return null;
      })}
    </span>
  );
};

// ============================================================
// 🖼️ 卡牌图片部分（独立导出，供飞出动画使用）
// liftPixels：抬起高度（0~20），第 7 拍抬起时卡牌上移、投影不动
// 🎴 pulseShakeX/Y、pulseFlash：脉冲震动 + 白光光晕（卡图本体 + 地面投影一起动）。
//    飞出动画（JokerCardImage 单独使用）不传 → 默认 0，行为不变。
// ✨ specialEffects：特殊小丑金色/霓虹呼吸发光描边（发光层 = 卡图同款剪影，
//    位于卡牌图像上层、内收一点点；形状/位移跟随卡图，不影响地面投影）
// ============================================================
export const JokerCardImage: React.FC<{
  joker: Joker;
  liftPixels?: number;
  pulseShakeX?: number;
  pulseShakeY?: number;
  pulseFlash?: number;
  /** ✨ 特殊特效开关（发光描边）；SSequence 轮换场景传 true */
  specialEffects?: boolean;
  /** ✨ blueprint 霓虹描边颜色（与总分文字同色，SSequence 传 neonColor） */
  neonGlowColor?: string;
}> = ({
  joker,
  liftPixels = 0,
  pulseShakeX = 0,
  pulseShakeY = 0,
  pulseFlash = 0,
  specialEffects = false,
  neonGlowColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // ✨ 特殊特效：卡图轮廓发光（呼吸半径 + 颜色）
  const special = getCardSpecialEffects(joker.id);
  const effectsOn = specialEffects && !!special;
  const glowBreathe = 0.5 + 0.5 * Math.sin(SPECIAL_GLOW_BREATHE_SPEED * time);
  const glowRadius =
    SPECIAL_GLOW_MIN_RADIUS +
    (SPECIAL_GLOW_MAX_RADIUS - SPECIAL_GLOW_MIN_RADIUS) * glowBreathe;
  const glowColor =
    special?.glow === "neon"
      ? neonGlowColor ?? SPECIAL_GLOW_NEON
      : SPECIAL_GLOW_GOLD;
  const glowShadowColor = withGlowAlpha(glowColor, SPECIAL_GLOW_ALPHA); // ← 光晕颜色套上浓度 alpha

  const imageUrl = staticFile("jokers.png");

  const displayWidth = 200;
  const displayHeight = displayWidth * (CELL_HEIGHT / CELL_WIDTH);

  const backgroundSize = `${displayWidth * TOTAL_COLS}px ${displayHeight * TOTAL_ROWS}px`;
  const backgroundPosition = `-${joker.posX * displayWidth}px -${joker.posY * displayHeight}px`;

  // 图片独立浮动
  const imgFloatX = 0.03 * Math.sin(FLOAT_X_SPEED * time + joker.posX);
  const imgFloatY = 0.03 * Math.sin(FLOAT_Y_SPEED * time + joker.posX);
  const imgFloatR = 0.030 * Math.sin(FLOAT_ROT_SPEED * time + joker.posX);

  // 透视扭动
  const cardId = joker.posY * TOTAL_COLS + joker.posX + 1;
  const ambientTilt = 0.2;
  const tiltFactor = 0.3;
  const tiltAngle = time * (TILT_SPEED + (cardId / 1.14212) % 1) + cardId / 1.35122;
  const lightX = 0.5 + 0.5 * ambientTilt * Math.cos(tiltAngle);
  const lightY = 0.5 + 0.5 * ambientTilt * Math.sin(tiltAngle);
  const tiltAmt = ambientTilt * (0.5 + Math.cos(tiltAngle)) * tiltFactor;
  const rotY = (lightX - 0.5) * 2 * tiltAmt * 250;
  const rotX = -(lightY - 0.5) * 2 * tiltAmt * 250;

  // 呼吸感
  const shaderPhase = time / BREATHE_SPEED_DIVISOR + tiltAmt;
  const breathe = 1 + 0.025 * Math.sin(shaderPhase * Math.PI * 2);

  // 漂浮图层动画参数
  const hasSoul = joker.soulPosX !== undefined && joker.soulPosY !== undefined;
  const isHologram = joker.id === "j_hologram";
  const soulScaleMod = 0.07 + 0.02 * Math.sin(1.8 * time);
  const soulRotateMod = 0.05 * Math.sin(1.219 * time);
  const extraScale = isHologram ? 2 * soulScaleMod : soulScaleMod;
  const extraRotate = isHologram ? 2 * soulRotateMod : soulRotateMod;

  // 小小丑缩放
  const isWee = joker.id === "j_wee";
  const cardTransform = isWee
    ? `translate(${imgFloatX * 50}px, ${imgFloatY * 50}px) rotate(${imgFloatR}rad) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(0.7)`
    : `translate(${imgFloatX * 50}px, ${imgFloatY * 50}px) rotate(${imgFloatR}rad) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

  // 🎴 卡图脉冲：白光光晕（叠加在呼吸亮度之上）
  const pulseGlowFilter =
    pulseFlash > 0
      ? `brightness(${breathe}) drop-shadow(0 0 ${Math.round(
          CARD_PULSE_FLASH_BLUR * pulseFlash
        )}px rgba(255,255,240,${(CARD_PULSE_FLASH_ALPHA * pulseFlash).toFixed(2)}))`
      : `brightness(${breathe})`;

  // 🎴 投影脉冲：白光光晕（叠加在涂黑+模糊之上，与卡图同强度）
  const shadowPulseFilter =
    pulseFlash > 0
      ? `brightness(0) blur(${GROUND_SHADOW_CONFIG.blur}px) drop-shadow(0 0 ${Math.round(
          CARD_PULSE_FLASH_BLUR * pulseFlash
        )}px rgba(255,255,240,${(CARD_PULSE_FLASH_ALPHA * pulseFlash).toFixed(2)}))`
      : `brightness(0) blur(${GROUND_SHADOW_CONFIG.blur}px)`;

  return (
    <div style={{ perspective: 600 }}>
      <div
        style={{
          width: displayWidth,
          height: displayHeight,
          marginBottom: 12,
          flexShrink: 0,
          position: "relative",
          transform: cardTransform,
          transformOrigin: "center center",
        }}
      >
        {/* 🕳️ 地面投影（剪影层：卡牌抬起时留在原地不动；
            🎴 脉冲时与卡图一起震动 + 闪白光） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: backgroundSize,
            backgroundPosition: backgroundPosition,
            imageRendering: "pixelated",
            transform: `translate(${GROUND_SHADOW_CONFIG.offsetX + pulseShakeX}px, ${
              GROUND_SHADOW_CONFIG.offsetY + pulseShakeY
            }px) scale(${GROUND_SHADOW_CONFIG.scaleX}, ${GROUND_SHADOW_CONFIG.scaleY})`,
            transformOrigin: "center bottom",
            filter: shadowPulseFilter,
            opacity: GROUND_SHADOW_CONFIG.opacity,
            pointerEvents: "none",
          }}
        />

        {/* 🃏 卡牌本体（第 7 拍抬起 20px，投影不动）
            🎴 脉冲震动叠加在抬起的 transform 上，投影同步震动 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            transform: `translate(${pulseShakeX}px, ${pulseShakeY - liftPixels}px)`,
            filter: pulseGlowFilter,
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
            }}
          >
            {/* 底图裁剪 */}
            <img
              src={imageUrl}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: displayWidth * TOTAL_COLS,
                height: displayHeight * TOTAL_ROWS,
                maxWidth: "none",
                imageRendering: "pixelated",
                transform: `translate(${-joker.posX * displayWidth}px, ${-joker.posY * displayHeight}px)`,
              }}
              draggable={false}
            />

            {/* 🪩 漂浮图层（如果有 soul_pos） */}
            {hasSoul && (
              <>
                {/* 阴影层（仅传奇小丑） */}
                {!isHologram && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      backgroundImage: `url(${imageUrl})`,
                      backgroundSize: backgroundSize,
                      backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                      imageRendering: "pixelated",
                      transform: `translate(${SOUL_SHADOW_CONFIG.offsetX}px, ${SOUL_SHADOW_CONFIG.offsetY}px) scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                      transformOrigin: "center",
                      filter: `brightness(0) blur(${SOUL_SHADOW_CONFIG.blur}px)`,
                      opacity: SOUL_SHADOW_CONFIG.opacity,
                      pointerEvents: "none",
                    }}
                  />
                )}

                {/* 正常漂浮图层 */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundImage: `url(${imageUrl})`,
                    backgroundSize: backgroundSize,
                    backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                    imageRendering: "pixelated",
                    transform: `scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                    transformOrigin: "center",
                    pointerEvents: "none",
                  }}
                />

                {/* 全息影像特效层 */}
                {isHologram && (
                  <>
                    {/* 青色光晕层 */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundImage: `url(${imageUrl})`,
                        backgroundSize: backgroundSize,
                        backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                        imageRendering: "pixelated",
                        transform: `scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                        transformOrigin: "center",
                        filter: "drop-shadow(0 0 10px rgba(80,255,210,0.7)) drop-shadow(0 0 4px rgba(80,255,210,0.5))",
                        pointerEvents: "none",
                      }}
                    />

                    {/* 青色变色彩层 */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        backgroundImage: `url(${imageUrl})`,
                        backgroundSize: backgroundSize,
                        backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                        imageRendering: "pixelated",
                        transform: `scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                        transformOrigin: "center",
                        filter: "brightness(1.8) saturate(0.4) hue-rotate(180deg) blur(1px)",
                        mixBlendMode: "screen",
                        opacity: 0.2,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Glitch 条 1 */}
                    <div
                      style={{
                        position: "absolute",
                        top: `${20 + 10 * Math.sin(time * 3)}%`,
                        left: 0,
                        width: "100%",
                        height: "20%",
                        backgroundImage: `url(${imageUrl})`,
                        backgroundSize: backgroundSize,
                        backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                        imageRendering: "pixelated",
                        transform: `translateX(${Math.sin(time * 8) * 8}px) scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                        transformOrigin: "center",
                        filter: "brightness(2) saturate(0.5) hue-rotate(180deg)",
                        mixBlendMode: "screen",
                        clipPath: `inset(${20 + 10 * Math.sin(time * 3)}% 0 ${80 - 10 * Math.sin(time * 3)}% 0)`,
                        opacity: 0.9,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Glitch 条 2 */}
                    <div
                      style={{
                        position: "absolute",
                        top: `${60 + 10 * Math.sin(time * 4)}%`,
                        left: 0,
                        width: "100%",
                        height: "15%",
                        backgroundImage: `url(${imageUrl})`,
                        backgroundSize: backgroundSize,
                        backgroundPosition: `-${joker.soulPosX! * displayWidth}px -${joker.soulPosY! * displayHeight}px`,
                        imageRendering: "pixelated",
                        transform: `translateX(${Math.cos(time * 7) * 8}px) scale(${1 + extraScale}) rotate(${extraRotate}rad)`,
                        transformOrigin: "center",
                        filter: "brightness(2) saturate(0.5) hue-rotate(180deg)",
                        mixBlendMode: "screen",
                        clipPath: `inset(${60 + 10 * Math.sin(time * 4)}% 0 ${85 - 10 * Math.sin(time * 4)}% 0)`,
                        opacity: 0.9,
                        pointerEvents: "none",
                      }}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {/* ✨ 特殊小丑发光描边：卡图同款剪影副本，放在卡牌图像上层（screen 叠加），
            内收一点点（0.975）。形状 = 卡图轮廓（圆角跟随，无矩形缝隙）；
            位移与卡图本体完全同组（pulse 震动 / 抬起）→ 全程跟随不脱节；
            地面投影是独立兄弟层，不受发光影响。 */}
        {effectsOn && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: backgroundSize,
              backgroundPosition: backgroundPosition,
              imageRendering: "pixelated",
              transform: `translate(${pulseShakeX}px, ${pulseShakeY - liftPixels}px) scale(${SPECIAL_GLOW_INSET_SCALE})`,
              transformOrigin: "center",
              mixBlendMode: "screen",
              filter: `brightness(${SPECIAL_GLOW_OVERLAY_BRIGHTNESS}) drop-shadow(0 0 ${glowRadius}px ${glowShadowColor}) drop-shadow(0 0 ${Math.max(2, glowRadius * 0.4)}px ${glowShadowColor})`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>
    </div>
  );
};

// ============================================================
// 🔤 【名称文字调参面板】
// PixelFont 下汉字视觉上比同字号字母数字更大，故分开设置字号，
// 并预留字母数字上下微调像素以对齐基线。
// ============================================================
const NAME_CJK_FONT_SIZE = 28;   // 汉字字号（px）
const NAME_ALNUM_FONT_SIZE = 32; // 字母数字字号（px）
const NAME_ALNUM_OFFSET_Y = 3;   // 字母数字垂直微调（px，正=下移，负=上移）
// ============================================================

const isCjkChar = (char: string): boolean => {
  const code = char.codePointAt(0) ?? 0;
  return (
    (code >= 0x4e00 && code <= 0x9fff) || // CJK 统一表意文字
    (code >= 0x3000 && code <= 0x303f) || // CJK 标点
    (code >= 0xff00 && code <= 0xffef)    // 全角标点/字母
  );
};

// 名称文字：汉字/字母数字分设字号 + 字母数字垂直微调。
// 小丑名与开场卡名（"D级"等）共用此组件。
export const JokerNameText: React.FC<{ name: string }> = ({ name }) => {
  const chars = Array.from(name);
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        justifyContent: "center",
      }}
    >
      {chars.map((char, index) => (
        <span
          key={index}
          style={{
            display: "inline-block",
            fontSize: isCjkChar(char) ? NAME_CJK_FONT_SIZE : NAME_ALNUM_FONT_SIZE,
            transform: isCjkChar(char)
              ? undefined
              : `translateY(${NAME_ALNUM_OFFSET_Y}px)`,
            whiteSpace: "pre",
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
};

// 🎴 脉冲只作用在卡图 + 地面投影上（pulseShakeX/Y = 震动，pulseFlash = 白光），
//    名称、简介内容保持静止。
// 🌽 灭绝（squashScaleX 挤扁 / extinctionImageTransform 倾斜·juice·飞出 /
//    extinctionImageOpacity 渐隐）只作用在卡图 + 地面投影上（阴影与卡图同层，
//    保持一致），名称、简介 UI 栏保持不动。
// ✨ 特殊特效（发光描边）在灭绝自毁 transform 出现时一并关闭
//    （cavendish 自毁 → 发光描边随卡图同帧消失）。
export const JokerCard: React.FC<JokerCardProps> = ({
  joker,
  liftPixels = 0,
  pulseShakeX = 0,
  pulseShakeY = 0,
  pulseFlash = 0,
  squashScaleX = 1,
  extinctionImageTransform,
  extinctionImageOpacity,
  specialEffects = false,
  neonGlowColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // ✨ 灭绝自毁（transform 出现）时一并关闭特效（cavendish 自毁去除发光描边）
  const effectsActive = specialEffects && !extinctionImageTransform;

  // 介绍框独立浮动
  const infoFloatX = 0.02 * Math.sin(0.6 * time + 2.0);
  const infoFloatY = 0.02 * Math.sin(0.45 * time + 0.3);
  const infoFloatR = 0.01 * Math.sin(0.55 * time + 1.2);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        color: "white",
        fontFamily: "'PixelFont', sans-serif",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* 卡牌图片（第 7 拍抬起，投影不动；🎴 脉冲时卡图+投影一起震动、一起闪白光）
          🌽 灭绝：倾斜/juice/飞出 与 挤扁 都只包在卡图+地面投影外面，
          名称、简介 UI 栏不参与、保持不动（阴影随卡一致缩放，不脱节）
          ✨ 特殊小丑：卡图轮廓发光描边（自毁时随卡图一并去除） */}
      <div
        style={{
          opacity: extinctionImageOpacity,
          transform: extinctionImageTransform,
          transformOrigin: "center",
        }}
      >
        <div
          style={{
            transform: squashScaleX === 1 ? undefined : `scaleX(${squashScaleX})`,
            transformOrigin: "center",
          }}
        >
          <JokerCardImage
            joker={joker}
            liftPixels={liftPixels}
            pulseShakeX={pulseShakeX}
            pulseShakeY={pulseShakeY}
            pulseFlash={pulseFlash}
            specialEffects={effectsActive}
            neonGlowColor={neonGlowColor}
          />
        </div>
      </div>

      {/* 名称与描述框 */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flex: 1,
          minHeight: 0,
          transform: `translate(${infoFloatX * 50}px, ${infoFloatY * 50}px) rotate(${infoFloatR}rad)`,
        }}
      >
        {/* 名称：保持原样，不参与脉冲 */}
        <h2
          style={{
            margin: "0 0 8px",
            fontWeight: "bold",
            textShadow: "2px 6px 0px #000",
            lineHeight: 1.2,
          }}
        >
          <JokerNameText name={joker.name} />
        </h2>

        {/* 简介框：不参与脉冲，保持静止 */}
        <div
          style={{
            width: "100%",
            maxWidth: 300,
            padding: "10px 14px",
            backgroundColor: "rgba(0,0,0,0.2)",
            borderRadius: 10,
            border: "none",
            boxSizing: "border-box",
            marginTop: 6,
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 80,
          }}
        >
          <p
            style={{
              fontSize: 22,
              lineHeight: 1.6,
              textShadow: "1px 1px 0px #000",
              margin: 0,
              whiteSpace: "pre-wrap",
              color: "rgb(255,255,255)",
              display: "inline-block",
              filter: `brightness(${DESC_TEXT_BRIGHTNESS})`,   // ← 新增
            }}
          >
            <RichFloatingText segments={joker.description} />
          </p>
        </div>
      </div>
    </div>
  );
};