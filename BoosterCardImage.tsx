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

// ============================================================
// 📦 补充包卡牌组件
// 素材 boosters.png：568×1710 = 4 列 × 9 行，单格 142×190（与 jokers.png 同格）
// 漂浮动画参数复用 JokerCard 的导出常量，保证与小丑卡完全一致
// ============================================================

export const BOOSTER_IMAGE_FILE = "boosters.png";
export const BOOSTER_CELL_WIDTH = 142;
export const BOOSTER_CELL_HEIGHT = 190;
export const BOOSTER_TOTAL_COLS = 4;
export const BOOSTER_TOTAL_ROWS = 9;
export const BOOSTER_IMAGE_WIDTH = BOOSTER_CELL_WIDTH * BOOSTER_TOTAL_COLS; // 568
export const BOOSTER_IMAGE_HEIGHT = BOOSTER_CELL_HEIGHT * BOOSTER_TOTAL_ROWS; // 1710

// 显示宽度：已按需求调大（300px = 小丑卡 200px 的 1.5 倍），所有包卡一起变大
export const BOOSTER_DISPLAY_WIDTH = 300;
export const BOOSTER_DISPLAY_HEIGHT =
  BOOSTER_DISPLAY_WIDTH * (BOOSTER_CELL_HEIGHT / BOOSTER_CELL_WIDTH);

// 六张补充包在图集中的位置（0 起始 行/列）
// D:九行一列  C:九行二列  B:九行三列  A:九行四列  F:六行一列  S:五行四列
export const BOOSTER_POS: Record<string, { posX: number; posY: number }> = {
  D: { posX: 0, posY: 8 },
  C: { posX: 1, posY: 8 },
  B: { posX: 2, posY: 8 },
  A: { posX: 3, posY: 8 },
  F: { posX: 0, posY: 5 },
  S: { posX: 3, posY: 4 },
};

export interface BoosterCellPos {
  posX: number;
  posY: number;
}

export const getBoosterPhaseSeed = (pos: BoosterCellPos): number =>
  pos.posY * BOOSTER_TOTAL_COLS + pos.posX + 1;

// ============================================================
// 与 JokerCardImage 同源的图片独立浮动 + 透视扭动 + 呼吸感
// 拆成辅助函数供 BoosterCardImage 与消解画布（DissolveCard 包装层）共用，
// 保证消解开始时卡面动画相位无缝衔接。
// ============================================================
export const getBoosterIdleMotion = (
  pos: BoosterCellPos,
  time: number
): { transform: string; breathe: number } => {
  const phaseSeed = getBoosterPhaseSeed(pos);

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

export const BoosterCardImage: React.FC<{ boosterId: string }> = ({
  boosterId,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const pos = BOOSTER_POS[boosterId] ?? { posX: 0, posY: 0 };

  const displayWidth = BOOSTER_DISPLAY_WIDTH;
  const displayHeight = BOOSTER_DISPLAY_HEIGHT;

  const backgroundSize = `${displayWidth * BOOSTER_TOTAL_COLS}px ${displayHeight * BOOSTER_TOTAL_ROWS}px`;
  const backgroundPosition = `-${pos.posX * displayWidth}px -${pos.posY * displayHeight}px`;

  const { transform: cardTransform, breathe } = getBoosterIdleMotion(pos, time);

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
        {/* 🕳️ 地面投影（与小丑卡一致：剪影 + 模糊 + 偏移 + 半透明） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${staticFile(BOOSTER_IMAGE_FILE)})`,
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
              src={staticFile(BOOSTER_IMAGE_FILE)}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: displayWidth * BOOSTER_TOTAL_COLS,
                height: displayHeight * BOOSTER_TOTAL_ROWS,
                maxWidth: "none",
                imageRendering: "pixelated",
                transform: `translate(${-pos.posX * displayWidth}px, ${-pos.posY * displayHeight}px)`,
              }}
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};