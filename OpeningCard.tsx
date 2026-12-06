import React from "react";
import { useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import {
  FLOAT_X_SPEED,
  FLOAT_Y_SPEED,
  FLOAT_ROT_SPEED,
  TILT_SPEED,
  BREATHE_SPEED_DIVISOR,
  GROUND_SHADOW_CONFIG,
} from "./JokerCard";
import { DissolveCard } from "./DissolveCard";

// ============================================================
// 🎴 补充包开场牌组件（包打开后揭示的"本组介绍"牌）
// 素材 Enhancers.png：1136×190 = 8 列 × 1 行，单格 142×190（与小丑牌同格）
// 显示尺寸与小丑卡牌完全一致（200×268），漂浮/扭动/呼吸/投影复用 JokerCard 常量
// ============================================================

export const OPENING_IMAGE_FILE = "Enhancers.png";
export const OPENING_CELL_WIDTH = 142;
export const OPENING_CELL_HEIGHT = 190;
export const OPENING_TOTAL_COLS = 8;
export const OPENING_TOTAL_ROWS = 1;
export const OPENING_IMAGE_WIDTH = OPENING_CELL_WIDTH * OPENING_TOTAL_COLS; // 1136
export const OPENING_IMAGE_HEIGHT = OPENING_CELL_HEIGHT * OPENING_TOTAL_ROWS; // 190

export const OPENING_DISPLAY_WIDTH = 200;
export const OPENING_DISPLAY_HEIGHT =
  OPENING_DISPLAY_WIDTH * (OPENING_CELL_HEIGHT / OPENING_CELL_WIDTH);
export const S_EXTRA_OPENING_ID = "S2";

export const OPENING_POS: Record<string, { posX: number }> = {
  D: { posX: 1 },
  C: { posX: 2 },
  B: { posX: 3 },
  A: { posX: 4 },
  F: { posX: 5 },
  S: { posX: 6 },
  [S_EXTRA_OPENING_ID]: { posX: 7 },
};

// ============================================================
// ✨ 【开场卡漂浮层调节面板】（仅 S 组两张开场卡：S 与 S2）
//   · S（唤灵）：复刻原版 The Soul——
//       漂浮素材 = Enhancers.png 第 1 行第 1 列（posX=0）
//       底层残影（暗色副本 + 微小下移 + 软边）+ 上层主图标
//       缩放/旋转 = 呼吸正弦 + 高频震颤（源码 scale_mod / rotate_mod 直译）
//   · S2：传奇小丑同款漂浮（参考 j_perkeo）——
//       漂浮素材 = S.PNG（透明底白色字母 S，142×190，颜色烘焙在素材里）
//       投影 = 黑色字母 S 剪影（mode="shadow"）
//       漂浮层本体与投影都用 DissolveCard 渲染 → 与底层卡图共用同一个
//       溶解着色器与 dissolve 时间轴，实体化/消解完全同步（不再渐隐）
// ============================================================
export const OPENING_FLOAT_SOUL_POS_X = 0; // S 卡漂浮层素材列（0 = 第 1 列）
export const OPENING_FLOAT_SOUL_UNDERGLOW = {
  blur: 2,      // 残影软边 px
  opacity: 0.9, // 残影浓度（0=无残影，1=纯黑）
};
// S2 漂浮素材（S.PNG：142×190，与卡图单格同比例）
export const OPENING_FLOAT_LEGENDARY_IMAGE_FILE = "S.PNG";
export const OPENING_FLOAT_LEGENDARY_CELL_WIDTH = 142;
export const OPENING_FLOAT_LEGENDARY_CELL_HEIGHT = 190;
export const OPENING_FLOAT_LEGENDARY_DISPLAY_WIDTH = OPENING_DISPLAY_WIDTH; // 200
export const OPENING_FLOAT_LEGENDARY_DISPLAY_HEIGHT = OPENING_DISPLAY_HEIGHT; // ≈268
export const OPENING_FLOAT_LEGENDARY_SCALE = 1; // 漂浮层基础缩放（1 = 与卡图同尺寸）
export const OPENING_FLOAT_LEGENDARY_SHADOW = {
  offsetX: 2,   // 漂浮层投影水平偏移 px
  offsetY: 11,  // 漂浮层投影垂直偏移 px
  blur: 1,      // 投影模糊 px
  opacity: 0.4, // 投影不透明度
};
// ============================================================

export type OpeningFloatLayerType = "soul" | "legendary";

export const getOpeningFloatLayer = (
  openingId: string
): { type: OpeningFloatLayerType; posX: number } | null => {
  if (openingId === "S") {
    return { type: "soul", posX: OPENING_FLOAT_SOUL_POS_X };
  }
  if (openingId === S_EXTRA_OPENING_ID) {
    return {
      type: "legendary",
      posX: OPENING_POS[S_EXTRA_OPENING_ID].posX,
    };
  }
  return null;
};

// 漂浮层运动（每帧）：返回 { scale, rotate, underglowY }
export const getOpeningFloatMotion = (
  type: OpeningFloatLayerType,
  time: number
): { scale: number; rotate: number; underglowY: number } => {
  if (type === "soul") {
    // 原版 The Soul 源码：
    // scale_mod = 0.05 + 0.05*sin(1.8t) + 0.07*sin(frac*π*14)*(1-frac)^3
    // rotate_mod = 0.1*sin(1.219t) + 0.07*sin(t*π*5)*(1-frac)^2
    const fract = time - Math.floor(time);
    const scaleMod =
      0.05 +
      0.05 * Math.sin(1.8 * time) +
      0.07 * Math.sin(fract * Math.PI * 14) * Math.pow(1 - fract, 3);
    const rotateMod =
      0.1 * Math.sin(1.219 * time) +
      0.07 * Math.sin(time * Math.PI * 5) * Math.pow(1 - fract, 2);
    return {
      scale: 1 + scaleMod,
      rotate: rotateMod,
      // 原版 draw_shader 的 my = 0.1 + 0.03*sin(1.8t)（微小下移）
      underglowY: 0.1 + 0.03 * Math.sin(1.8 * time),
    };
  }
  // 传奇小丑同款（JokerCard soulScaleMod / soulRotateMod）
  return {
    scale:
      OPENING_FLOAT_LEGENDARY_SCALE *
      (1 + (0.07 + 0.02 * Math.sin(1.8 * time))),
    rotate: 0.05 * Math.sin(1.219 * time),
    underglowY: 0,
  };
};

// 漂浮层通用渲染器：
//   - soul：renderCell 按格子画图像（底层残影 + 上层主图标）
//   - legendary：S.PNG 用 DissolveCard 渲染（本体 normal + 投影 shadow），
//     与底层卡图共用同一个 dissolve → 溶解/实体化完全同步
export const OpeningFloatLayers: React.FC<{
  openingId: string;
  time: number;
  /** @deprecated S2 已改用 S.PNG 素材（白色烘焙在素材里），此参数不再生效，仅为兼容旧调用保留 */
  neonGlowColor?: string;
  /** 与底层卡图相同的溶解进度（0=完整，1=完全消解） */
  dissolve?: number;
  renderCell: (posX: number, key: string) => React.ReactNode;
}> = ({ openingId, time, dissolve = 0, renderCell }) => {
  const cfg = getOpeningFloatLayer(openingId);
  if (!cfg) return null;
  const motion = getOpeningFloatMotion(cfg.type, time);

  if (cfg.type === "soul") {
    return (
      <>
        {/* 底层残影（原版第一遍 shadow 绘制：暗色副本 + 微小下移 + 软边） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            transform: `translate(0, ${motion.underglowY}px) scale(${motion.scale}) rotate(${motion.rotate}rad)`,
            transformOrigin: "center",
            filter: `brightness(0) blur(${OPENING_FLOAT_SOUL_UNDERGLOW.blur}px)`,
            opacity: OPENING_FLOAT_SOUL_UNDERGLOW.opacity,
            pointerEvents: "none",
          }}
        >
          {renderCell(cfg.posX, "soul-under")}
        </div>
        {/* 主图标（原版第二遍绘制） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            transform: `scale(${motion.scale}) rotate(${motion.rotate}rad)`,
            transformOrigin: "center",
            pointerEvents: "none",
          }}
        >
          {renderCell(cfg.posX, "soul-main")}
        </div>
      </>
    );
  }

  // legendary：S.PNG 漂浮素材，直接走 DissolveCard 溶解着色器
  const legendaryCell = {
    imageFile: OPENING_FLOAT_LEGENDARY_IMAGE_FILE,
    imageWidth: OPENING_FLOAT_LEGENDARY_CELL_WIDTH,
    imageHeight: OPENING_FLOAT_LEGENDARY_CELL_HEIGHT,
    cellPosX: 0,
    cellPosY: 0,
    cellWidth: OPENING_FLOAT_LEGENDARY_CELL_WIDTH,
    cellHeight: OPENING_FLOAT_LEGENDARY_CELL_HEIGHT,
    displayWidth: OPENING_FLOAT_LEGENDARY_DISPLAY_WIDTH,
    displayHeight: OPENING_FLOAT_LEGENDARY_DISPLAY_HEIGHT,
    dissolve,
    time,
  };
  return (
    <>
      {/* 漂浮层投影：黑色字母 S 剪影（shadow 模式 = 纯黑 + 与卡面同节奏溶解） */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: `translate(${OPENING_FLOAT_LEGENDARY_SHADOW.offsetX}px, ${OPENING_FLOAT_LEGENDARY_SHADOW.offsetY}px) scale(${motion.scale}) rotate(${motion.rotate}rad)`,
          transformOrigin: "center",
          filter: `blur(${OPENING_FLOAT_LEGENDARY_SHADOW.blur}px)`,
          opacity: OPENING_FLOAT_LEGENDARY_SHADOW.opacity,
          pointerEvents: "none",
        }}
      >
        <DissolveCard {...legendaryCell} mode="shadow" shadowAlpha={1} />
      </div>
      {/* 漂浮素材本体：白色字母 S，与底层卡图完全相同的溶解效果 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${motion.scale}) rotate(${motion.rotate}rad)`,
          transformOrigin: "center",
          pointerEvents: "none",
        }}
      >
        <DissolveCard {...legendaryCell} mode="normal" />
      </div>
    </>
  );
};

// ============================================================
// 与 JokerCardImage 同源的闲置动画（浮动 + 扭动 + 呼吸感）
// 拆成辅助函数供 OpeningCardImage 与实体化画布（DissolveCard 包装层）共用。
// ============================================================
export const getOpeningIdleMotion = (
  openingId: string,
  time: number
): { transform: string; breathe: number } => {
  const pos = OPENING_POS[openingId] ?? { posX: 0 };
  const phaseSeed = pos.posX + 1;

  const imgFloatX = 0.03 * Math.sin(FLOAT_X_SPEED * time + phaseSeed);
  const imgFloatY = 0.03 * Math.sin(FLOAT_Y_SPEED * time + phaseSeed);
  const imgFloatR = 0.03 * Math.sin(FLOAT_ROT_SPEED * time + phaseSeed);

  const ambientTilt = 0.2;
  const tiltFactor = 0.3;
  const tiltAngle =
    time * (TILT_SPEED + ((phaseSeed / 1.14212) % 1)) + phaseSeed / 1.35122;
  const lightX = 0.5 + 0.5 * ambientTilt * Math.cos(tiltAngle);
  const lightY = 0.5 + 0.5 * ambientTilt * Math.sin(tiltAngle);
  const tiltAmt = ambientTilt * (0.5 + Math.cos(tiltAngle)) * tiltFactor;
  const rotY = (lightX - 0.5) * 2 * tiltAmt * 250;
  const rotX = -(lightY - 0.5) * 2 * tiltAmt * 250;

  const shaderPhase = time / BREATHE_SPEED_DIVISOR + tiltAmt;
  const breathe = 1 + 0.025 * Math.sin(shaderPhase * Math.PI * 2);

  const transform = `translate(${imgFloatX * 50}px, ${imgFloatY * 50}px) rotate(${imgFloatR}rad) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

  return { transform, breathe };
};

export const OpeningCardImage: React.FC<{
  openingId: string;
  /** @deprecated S2 已改用 S.PNG 素材，此参数不再生效，仅为兼容旧调用保留 */
  neonGlowColor?: string;
}> = ({ openingId }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const pos = OPENING_POS[openingId] ?? { posX: 0 };

  const displayWidth = OPENING_DISPLAY_WIDTH;
  const displayHeight = OPENING_DISPLAY_HEIGHT;

  const backgroundSize = `${displayWidth * OPENING_TOTAL_COLS}px ${displayHeight * OPENING_TOTAL_ROWS}px`;
  const backgroundPosition = `-${pos.posX * displayWidth}px 0px`;

  const { transform: cardTransform, breathe } = getOpeningIdleMotion(
    openingId,
    time
  );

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
        {/* 🕳️ 地面投影（与小丑卡一致） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${staticFile(OPENING_IMAGE_FILE)})`,
            backgroundSize: backgroundSize,
            backgroundPosition: backgroundPosition,
            imageRendering: "pixelated",
            transform: `translate(${GROUND_SHADOW_CONFIG.offsetX}px, ${GROUND_SHADOW_CONFIG.offsetY}px) scale(${GROUND_SHADOW_CONFIG.scaleX}, ${GROUND_SHADOW_CONFIG.scaleY})`,
            transformOrigin: "center bottom",
            filter: `brightness(0) blur(${GROUND_SHADOW_CONFIG.blur}px)`,
            opacity: GROUND_SHADOW_CONFIG.opacity,
            pointerEvents: "none",
          }}
        />

        {/* 🃏 卡牌本体 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            filter: `brightness(${breathe})`,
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
              src={staticFile(OPENING_IMAGE_FILE)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: displayWidth * OPENING_TOTAL_COLS,
                height: displayHeight * OPENING_TOTAL_ROWS,
                maxWidth: "none",
                imageRendering: "pixelated",
                transform: `translate(${-pos.posX * displayWidth}px, 0px)`,
              }}
              draggable={false}
            />
          </div>
        </div>

        {/* ✨ 开场卡漂浮层（S/S2）：放在卡牌图像上层，随卡图一起扭动 */}
        <OpeningFloatLayers
          openingId={openingId}
          time={time}
          renderCell={(posX, key) => (
            <div
              key={key}
              style={{
                width: "100%",
                height: "100%",
                backgroundImage: `url(${staticFile(OPENING_IMAGE_FILE)})`,
                backgroundSize: backgroundSize,
                backgroundPosition: `-${posX * displayWidth}px 0px`,
                imageRendering: "pixelated",
              }}
            />
          )}
        />
      </div>
    </div>
  );
};