import React from "react";
import { useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { DissolveCard } from "./DissolveCard";
import { JokerNameText, GROUND_SHADOW_CONFIG } from "./JokerCard";
import {
  OPENING_IMAGE_FILE,
  OPENING_CELL_WIDTH,
  OPENING_CELL_HEIGHT,
  OPENING_IMAGE_WIDTH,
  OPENING_IMAGE_HEIGHT,
  OPENING_DISPLAY_WIDTH,
  OPENING_DISPLAY_HEIGHT,
  OPENING_POS,
  getOpeningIdleMotion,
  OpeningFloatLayers,
} from "./OpeningCard";

// ============================================================
// 🌀 S 级中央开场卡序列（只负责"开场卡留中央"这段）
// 【正常开包】由 PackOpeningSequence 负责（S包角弹→飞中→UI下坠→蓄力→
// 爆开→卡1实体化），实体化完成帧（materializedFrame）起本组件无缝接手：
//   卡1(唤灵) 中央常驻
//   → secondSwapFrame 开始消解（firstDissolveFrames）
//   → 半秒空档（gapFrames）
//   → 卡2(S级) 实体化（secondMaterializeFrames）并中央常驻
//   → card2DissolveStartFrame 起缓慢消解让位
//     （39330 → 40070，740 帧，S1.MP4 反向消解入场前完全消失）
// 浮动/扭动/投影复用 getOpeningIdleMotion，与开包段同相位无缝衔接。
// ✨ 两张开场卡均有漂浮层（S=The Soul 残影漂浮 / S2=霓虹文字「S」漂浮，
//    无辉光），漂浮层与底层卡图同步溶解/实体化。
// ============================================================

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const bezierPop = (p: number) => Easing.bezier(0.34, 1.56, 0.64, 1)(p);

interface SCenterCardSequenceProps {
  firstOpeningId: string;
  secondOpeningId: string;
  firstOpeningName: string;
  secondOpeningName: string;
  secondScoreRange: string;
  materializedFrame: number;
  secondSwapFrame: number;
  firstDissolveFrames: number;
  gapFrames: number;
  secondAppearFrame: number;
  secondMaterializeFrames: number;
  /** 🎴 卡2 让位消解开始帧（绝对帧，39330） */
  card2DissolveStartFrame: number;
  /** 🎴 卡2 让位消解时长（40070-39330 = 740 帧） */
  card2DissolveFrames: number;
  /** ✨ S2 霓虹文字颜色（与总分文字同色，SSequence 传 neonColor） */
  neonGlowColor?: string;
}

// 开场卡画布（剪影 + 本体 + 漂浮层，浮动/扭动相位与 OpeningCardImage 一致）
// 🎯 导出供 PackOpeningSequence 复用：整条生命周期用同一个渲染器，
//    消除"实体化中/实体化后/SCenter接管"三段的渲染器切换跳变
export const OpeningCanvas: React.FC<{
  openingId: string;
  dissolve: number;
  popScale: number;
  /** ✨ S2 霓虹文字颜色（可选，默认 OPENING_FLOAT_NEON_DEFAULT） */
  neonGlowColor?: string;
}> = ({ openingId, dissolve, popScale, neonGlowColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const pos = OPENING_POS[openingId] ?? { posX: 0 };
  const idle = getOpeningIdleMotion(openingId, time);

  const cellProps = {
    imageFile: OPENING_IMAGE_FILE,
    imageWidth: OPENING_IMAGE_WIDTH,
    imageHeight: OPENING_IMAGE_HEIGHT,
    cellPosY: 0,
    cellWidth: OPENING_CELL_WIDTH,
    cellHeight: OPENING_CELL_HEIGHT,
    displayWidth: OPENING_DISPLAY_WIDTH,
    displayHeight: OPENING_DISPLAY_HEIGHT,
    dissolve,
    time,
  };

  return (
    <div style={{ perspective: 600 }}>
      <div
        style={{
          position: "relative",
          width: OPENING_DISPLAY_WIDTH,
          height: OPENING_DISPLAY_HEIGHT,
          transform: `${idle.transform} scale(${popScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* 🕳️ 地面投影（🐛 修复：改用 DissolveCard 普通模式 + brightness(0)；
            原 shadow 模式在 dissolve=0 时投影不可见 → "开场卡无投影"） */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            transform: `translate(${GROUND_SHADOW_CONFIG.offsetX}px, ${GROUND_SHADOW_CONFIG.offsetY}px)`,
            filter: `brightness(0) blur(${GROUND_SHADOW_CONFIG.blur}px)`,
            opacity: GROUND_SHADOW_CONFIG.opacity,
          }}
        >
          <DissolveCard {...cellProps} cellPosX={pos.posX} mode="normal" />
        </div>

        {/* 🃏 卡牌本体 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            filter: `brightness(${idle.breathe})`, // 🎯 与实体化帧/常驻帧亮度对齐：37713→37714 不闪
          }}
        >
          <DissolveCard {...cellProps} cellPosX={pos.posX} mode="normal" />
        </div>

        {/* ✨ 开场卡漂浮层（S/S2）：与底层同 dissolve 值同步溶解/实体化。
            S2 文字层走 DissolveTextCard 方块溶解（canvas），不再渐隐 */}
        <OpeningFloatLayers
          openingId={openingId}
          time={time}
          dissolve={dissolve}
          renderCell={(posX, key) => (
            <DissolveCard key={key} {...cellProps} cellPosX={posX} mode="normal" />
          )}
        />
      </div>
    </div>
  );
};

export const SCenterCardSequence: React.FC<SCenterCardSequenceProps> = ({
  firstOpeningId,
  secondOpeningId,
  firstOpeningName,
  secondOpeningName,
  secondScoreRange,
  materializedFrame,
  secondSwapFrame,
  firstDissolveFrames,
  gapFrames,
  secondAppearFrame,
  secondMaterializeFrames,
  card2DissolveStartFrame,
  card2DissolveFrames,
  neonGlowColor,
}) => {
  const frame = useCurrentFrame();
  if (frame < materializedFrame) return null;

  const firstDissolveEnd = secondSwapFrame + firstDissolveFrames;
  const effectiveSecondAppear = Math.max(
    secondAppearFrame,
    secondSwapFrame + firstDissolveFrames + gapFrames
  );
  const secondMatEnd = effectiveSecondAppear + secondMaterializeFrames;
  const card2DissolveEnd = card2DissolveStartFrame + card2DissolveFrames;

  // ===== 🎴 卡1（唤灵）：常驻 → 消解 =====
  let showCard1 = true;
  let card1Dissolve = 0;
  let card1Pop = 1;
  if (frame >= secondSwapFrame) {
    if (frame < firstDissolveEnd) {
      card1Dissolve = clamp01((frame - secondSwapFrame) / firstDissolveFrames);
    } else {
      showCard1 = false;
    }
  }
  const showCard1Name = frame < secondSwapFrame;

  // ===== 🎴 卡2（S级）：半秒空档后实体化 → 常驻 → 39330 起缓慢消解让位 =====
  let showCard2 = false;
  let card2Dissolve = 1;
  let card2Pop = 0.3;
  if (frame >= effectiveSecondAppear) {
    showCard2 = true;
    if (frame < secondMatEnd) {
      const p = clamp01((frame - effectiveSecondAppear) / secondMaterializeFrames);
      card2Dissolve = 1 - p;
      card2Pop = 0.3 + 0.7 * bezierPop(p);
    } else {
      card2Dissolve = 0;
      card2Pop = 1;
    }
  }
  // 🎴 让位消解：card2DissolveStartFrame → card2DissolveEnd 缓慢消解
  //   （39330 → 40070，替换原 hanging_chad 入场帧的 15 帧快消解）
  if (showCard2 && frame >= card2DissolveStartFrame) {
    card2Dissolve = clamp01(
      (frame - card2DissolveStartFrame) / Math.max(1, card2DissolveFrames)
    );
  }
  const showCard2Name =
    showCard2 && frame >= secondMatEnd && frame < card2DissolveStartFrame;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      {/* 卡1（唤灵） */}
      {showCard1 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <OpeningCanvas
            openingId={firstOpeningId}
            dissolve={card1Dissolve}
            popScale={card1Pop}
            neonGlowColor={neonGlowColor}
          />
          {showCard1Name && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 18px)",
                left: "50%",
                transform: "translateX(-50%)",
                textAlign: "center",
                color: "#fff",
                fontFamily: "'PixelFont', sans-serif",
              }}
            >
              <span style={{ fontSize: 34, fontWeight: "bold", textShadow: "2px 6px 0px #000" }}>
                <JokerNameText name={firstOpeningName} />
              </span>
            </div>
          )}
        </div>
      )}

      {/* 卡2（S级） */}
      {showCard2 && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <OpeningCanvas
            openingId={secondOpeningId}
            dissolve={card2Dissolve}
            popScale={card2Pop}
            neonGlowColor={neonGlowColor}
          />
          {showCard2Name && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 18px)",
                left: "50%",
                transform: "translateX(-50%)",
                textAlign: "center",
                color: "#fff",
                fontFamily: "'PixelFont', sans-serif",
              }}
            >
              <span style={{ fontSize: 34, fontWeight: "bold", textShadow: "2px 6px 0px #000" }}>
                <JokerNameText name={secondOpeningName} />
              </span>
              <div
                style={{
                  fontSize: 26,
                  marginTop: 4,
                  opacity: 0.9,
                  textShadow: "2px 4px 0px #000",
                }}
              >
                {secondScoreRange}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};