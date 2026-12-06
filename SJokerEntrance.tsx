import React from "react";
import { useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { DissolveCard } from "./DissolveCard";
import { SquareParticles, PARTICLE_WHITE } from "./SquareParticles";
import { JokerNameText } from "./JokerCard";
import { Joker } from "./jokerTypes";

// jokers.png 图集参数（与 JokerCard.tsx 一致）
const JOKERS_IMAGE_FILE = "jokers.png";
const JOKER_CELL_WIDTH = 142;
const JOKER_CELL_HEIGHT = 190;
const JOKER_IMAGE_WIDTH = JOKER_CELL_WIDTH * 10;
const JOKER_IMAGE_HEIGHT = JOKER_CELL_HEIGHT * 16;
const BASE_W = 200;
const BASE_H = BASE_W * (JOKER_CELL_HEIGHT / JOKER_CELL_WIDTH);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export interface SJokerEntranceConfig {
  materializeFrames: number;
  holdFrames: number;
  dissolveOutFrames: number;
  scale: number;
}

// ============================================================
// 🎬 S 级特殊小丑全屏入场（纯程序生成，反向消解实体化）
// 相位：dissolve 1→0 实体化 → 停留 → dissolve 0→1 消解（露出页面）
// ============================================================
export const SJokerEntrance: React.FC<{
  joker: Joker;
  startFrame: number;
  config: SJokerEntranceConfig;
}> = ({ joker, startFrame, config }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const total =
    config.materializeFrames + config.holdFrames + config.dissolveOutFrames;
  const local = frame - startFrame;
  if (local < 0 || local >= total) return null;

  const w = BASE_W * config.scale;
  const h = BASE_H * config.scale;
  const inEnd = config.materializeFrames;
  const holdEnd = inEnd + config.holdFrames;

  let dissolve: number;
  let popScale = 1;
  let bgAlpha = 0.85;
  if (local < inEnd) {
    const p = Easing.inOut(Easing.cubic)(clamp01(local / inEnd));
    dissolve = 1 - p;
    popScale = 0.3 + 0.7 * Easing.bezier(0.34, 1.56, 0.64, 1)(p);
    bgAlpha = 0.85 * clamp01(local / 10);
  } else if (local < holdEnd) {
    dissolve = 0;
    popScale = 1;
    bgAlpha = 0.85;
  } else {
    const p = clamp01((local - holdEnd) / config.dissolveOutFrames);
    dissolve = Easing.in(Easing.cubic)(p);
    popScale = 1;
    bgAlpha = 0.85 * (1 - p);
  }

  const floatY = Math.sin(time * 1.2) * 6;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 30,
        pointerEvents: "none",
      }}
    >
      {/* 暗幕 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,1)",
          opacity: bgAlpha,
        }}
      />

      {/* 居中大卡 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${popScale})`,
        }}
      >
        <div style={{ perspective: 600 }}>
          <div style={{ position: "relative", width: w, height: h }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                transform: "translate(4px, 12px)",
                filter: "blur(1px)",
              }}
            >
              <DissolveCard
                imageFile={JOKERS_IMAGE_FILE}
                imageWidth={JOKER_IMAGE_WIDTH}
                imageHeight={JOKER_IMAGE_HEIGHT}
                cellPosX={joker.posX}
                cellPosY={joker.posY}
                cellWidth={JOKER_CELL_WIDTH}
                cellHeight={JOKER_CELL_HEIGHT}
                displayWidth={w}
                displayHeight={h}
                dissolve={dissolve}
                time={time}
                mode="shadow"
              />
            </div>
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
              <DissolveCard
                imageFile={JOKERS_IMAGE_FILE}
                imageWidth={JOKER_IMAGE_WIDTH}
                imageHeight={JOKER_IMAGE_HEIGHT}
                cellPosX={joker.posX}
                cellPosY={joker.posY}
                cellWidth={JOKER_CELL_WIDTH}
                cellHeight={JOKER_CELL_HEIGHT}
                displayWidth={w}
                displayHeight={h}
                dissolve={dissolve}
                time={time}
                mode="normal"
              />
            </div>
          </div>
        </div>

        {/* 名称（实体化完成后显示） */}
        {local >= inEnd && local < holdEnd && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 16px)",
              left: "50%",
              transform: "translateX(-50%)",
              textAlign: "center",
              color: "#fff",
              fontFamily: "'PixelFont', sans-serif",
            }}
          >
            <span
              style={{ fontSize: 34, fontWeight: "bold", textShadow: "2px 6px 0px #000" }}
            >
              <JokerNameText name={joker.name} />
            </span>
          </div>
        )}
      </div>

      {/* 实体化白方块（start_materialize 同款） */}
      {local < inEnd + 10 && (
        <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0 }}>
          <SquareParticles
            startFrame={startFrame}
            stopFrame={startFrame + 15}
            intervalFrames={1}
            lifespanFrames={25}
            maxSizePx={30}
            speedPx={80}
            fillRect={{ w, h }}
            colours={PARTICLE_WHITE}
            seed={7103}
          />
        </div>
      )}
    </div>
  );
};