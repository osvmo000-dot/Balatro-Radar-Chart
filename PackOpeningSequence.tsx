import React from "react";
import { useCurrentFrame, useVideoConfig, Easing } from "remotion";
import {
  BoosterCardImage,
  BOOSTER_POS,
  BOOSTER_IMAGE_FILE,
  BOOSTER_DISPLAY_WIDTH,
  BOOSTER_DISPLAY_HEIGHT,
  BOOSTER_CELL_WIDTH,
  BOOSTER_CELL_HEIGHT,
  BOOSTER_IMAGE_WIDTH,
  BOOSTER_IMAGE_HEIGHT,
  getBoosterIdleMotion,
} from "./BoosterCardImage";
import {
  OPENING_IMAGE_FILE,
  OPENING_DISPLAY_WIDTH,
  OPENING_DISPLAY_HEIGHT,
  OPENING_CELL_WIDTH,
  OPENING_CELL_HEIGHT,
  OPENING_IMAGE_WIDTH,
  OPENING_IMAGE_HEIGHT,
  OPENING_POS,
  getOpeningIdleMotion,
  OpeningFloatLayers, // ← ✨ 新增：漂浮层统一渲染器
} from "./OpeningCard";
import { GROUND_SHADOW_CONFIG, JokerNameText } from "./JokerCard";
import { DissolveCard } from "./DissolveCard";
import { SquareParticles, PARTICLE_WHITE } from "./SquareParticles";
import { OpeningCanvas } from "./SCenterPackOpening";
// ============================================================
// 📦 补充包打开动画总控（原版 Card:explode / start_materialize 复现）
// 相位：
//   1) 角落漂浮（cornerStartFrame → packStartFrame）
//   2) 飞向屏幕中心（packStartFrame → +flyDuration）
//   3) 蓄力（+buildupFrames）：原版 juice 抖动渐强 + 白色方块涌现 + dissolve→0.3
//   4) 爆开（剩余 dissolveDuration）：20 白方块脉冲 + dissolve→1（原版 explode 收尾）
//   5) 开场牌实体化（+materializeFrames）：dissolve 1→0 + 白方块 + 回弹 pop
//   6) 开场牌中央停留（→ returnFrame）
//   7) 开场牌飞回右上角（returnFrame → +returnDuration）
//   8) 角落等待（自动填充到 firstJokerFrame）
//   9) 首卡切换：开场牌按 direct 参数飞出（firstJokerFrame → +flyOutDuration）
// 🎴 S 级扩展：角落等待阶段可指定第二张开场卡（secondSwapFrame 起
//    第一张卡消解淡出、露出第二张卡；无此参数时行为与旧版完全一致）
// ⚠️ UI 下坠/回归、音效（explosion_buildup1/release1、whoosh/crumple）、
//    屏幕震动由 JokerPage 负责。
// ⚠️ 消解与实体化均为原版 dissolve.fs 的 WebGL 移植（含投影 shadow 模式）。
// ✨ 开场牌投影改为 DissolveCard 普通模式 + brightness(0)（修复 dissolve=0
//    时投影不可见）；S/S2 开场卡的漂浮层与底层同 dissolve 值一并进退场。
// ============================================================

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// 与 JokerCard direct 切卡完全一致的飞出参数
const FLY_ANGLE = -Math.PI / 9;
const FLY_DISTANCE = 1000;
const FLY_ROTATE_DEG = 18;
// ⚠️ 开场牌最终大小须与主面板小丑一致：
// JokerPage 的主内容容器整体 scale(1.15)（FOREGROUND_SCALE），
// 而 PackOpeningSequence 渲染在该容器外（scale=1），
// 故开场牌须补乘 1.15，否则比 D 组小丑小 15%。
const OPENING_CARD_SCALE = 1.15;
// ============================================================
// ✨ 补充包出现闪光（参照其他内部 UI 元素出现闪光：
//    持续时长/衰减方式与右侧三行说明、雷达占位标签一致）
// ============================================================
const BOOSTER_REVEAL_FLASH_DURATION_FRAMES = 10; // 持续帧数（1→0 线性衰减）
const BOOSTER_REVEAL_FLASH_BRIGHTNESS_BOOST = 0.45; // 亮度提升
const BOOSTER_REVEAL_FLASH_GLOW_RADIUS = 30;        // 白色辉光半径（px）
const BOOSTER_REVEAL_FLASH_GLOW_ALPHA = 0.9;        // 白色辉光最大不透明度
// ============================================================
// ============================================================
// 🟪 粒子调参面板（原版 particles.lua 移植，数值可按需调整）
// ============================================================
// 蓄力期 childParts1：填充整卡、缓慢涌现（fill + slow）
const BUILDUP_PARTICLE_CONFIG = {
  intervalFrames: 1,
  lifespanFrames: 16,
  maxSizePx: 40,
  speedPx: 60,
};
const BUILDUP_PARTICLE_FADE_DURATION_FRAMES = 15; // 原版 fade(0.3*explode_time)
// 爆开瞬间 childParts2：脉冲 20 个、高速冲出（pulse_max=20 + fast）
const BURST_PARTICLE_CONFIG = {
  intervalFrames: 0.18,
  lifespanFrames: 30,
  maxSizePx: 40,
  speedPx: 900,
  pulseMax: 20,
};
const BURST_PARTICLE_TAIL_FRAMES = 8; // 爆开方块延续到开场牌出现后几帧，避免截断
// 开场牌实体化 start_materialize：白方块环绕 + 中途停止生成
const MATERIALIZE_PARTICLE_CONFIG = {
  intervalFrames: 1,
  lifespanFrames: 25,
  maxSizePx: 30,
  speedPx: 80,
};
const MATERIALIZE_SPAWN_STOP_FRAMES = 15; // 原版 0.5*dissolve_time 后 max=0
const MATERIALIZE_PARTICLE_TAIL_FRAMES = 10;
// ============================================================

interface PackOpeningSequenceProps {
  boosterId: string;
  openingId: string;
  cornerX: number;
  cornerY: number;
  cornerStartFrame: number;
  packStartFrame: number;
  flyDuration: number;
  dissolveDuration: number;
  /** 蓄力帧数（抖动渐强 + 方块涌现 + dissolve→0.3） */
  buildupFrames: number;
  openingPopDuration: number;
  holdDuration: number;
  /** 开场牌实体化帧数（dissolve 1→0） */
  materializeFrames: number;
  returnDuration: number;
  firstJokerFrame: number;
  flyOutDuration: number;
  /** 开场卡名称：屏幕中央停留期间显示在卡图正下方 */
  openingName: string;
  /** 🎴 S 级第二张开场卡 ID：角落等待阶段第一张卡消解淡出、露出该卡 */
  secondOpeningId?: string;
  /** 第二张开场卡出现帧（全局帧） */
  secondSwapFrame?: number;
  /** 第一张卡消解帧数（默认 30） */
  secondSwapDuration?: number;
  /** ✨ S2 霓虹漂浮层辉光颜色（可选，默认 OPENING_FLOAT_NEON_GLOW_COLOR） */
  neonGlowColor?: string;
}

export const PackOpeningSequence: React.FC<PackOpeningSequenceProps> = ({
  boosterId,
  openingId,
  cornerX,
  cornerY,
  cornerStartFrame,
  packStartFrame,
  flyDuration,
  dissolveDuration,
  buildupFrames,
  openingPopDuration,
  holdDuration,
  materializeFrames,
  returnDuration,
  firstJokerFrame,
  flyOutDuration,
  openingName,
  secondOpeningId,
  secondSwapFrame,
  secondSwapDuration,
  neonGlowColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const dissolveFrame = packStartFrame + flyDuration;
  const burstFrame = dissolveFrame + buildupFrames;
  const openingPopFrame = dissolveFrame + dissolveDuration;
  const returnFrame = openingPopFrame + openingPopDuration + holdDuration;
  const returnEndFrame = returnFrame + returnDuration;
  const flyOutEndFrame = firstJokerFrame + flyOutDuration;

  // ===== 🎴 第二张开场卡（S 级专用）：第一张卡消解淡出、露出第二张卡 =====
  const hasSecondCard =
    secondOpeningId !== undefined && secondSwapFrame !== undefined;
  const secondSwapLocal = hasSecondCard
    ? frame - (secondSwapFrame as number)
    : -1;
  const secondActive = hasSecondCard && secondSwapLocal >= 0;
  const secondProgress = secondActive
    ? clamp01(secondSwapLocal / (secondSwapDuration ?? 30))
    : 1;
  const showFirstCardDissolving = secondActive && secondProgress < 1;
  // 角落当前显示的卡：第二卡出现后切换（后续飞出阶段飞出的也是它）
  const cornerCardId = secondActive ? (secondOpeningId as string) : openingId;

  // ===== ✨ 补充包出现闪光（触发点 = 角落出现帧 cornerStartFrame） =====
  const boosterRevealLocal = frame - cornerStartFrame;
  const boosterRevealFlash =
    boosterRevealLocal >= 0 &&
    boosterRevealLocal < BOOSTER_REVEAL_FLASH_DURATION_FRAMES
      ? 1 - boosterRevealLocal / BOOSTER_REVEAL_FLASH_DURATION_FRAMES
      : 0;

  // ===== 🏷️ 屏幕中央停留期间显示名称（回角落前） =====
  const showCenterName = frame >= openingPopFrame && frame < returnFrame;

  // 角落漂浮（与 JokerPage 中原 D 包漂浮完全一致）
  const naturalFloatY = Math.sin(time * 1.2) * 8;
  const naturalFloatRot = Math.sin(time * 0.7) * 1.5;

  const pos = BOOSTER_POS[boosterId] ?? { posX: 0, posY: 0 };
  const openingPos = OPENING_POS[openingId] ?? { posX: 0 };
  const idleMotion = getBoosterIdleMotion(pos, time);
  const openingIdle = getOpeningIdleMotion(openingId, time);

  // ===== 包本体（相位 1：角落漂浮 + 相位 2：飞向屏幕中心）=====
  let packEl: React.ReactNode = null;
  if (frame >= cornerStartFrame && frame < dissolveFrame) {
    let x = cornerX;
    let y = cornerY;
    let rot = 0;
    let scale = 1;

    if (frame < packStartFrame) {
      // 相位 1：角落漂浮
      y += naturalFloatY;
      rot = naturalFloatRot;
    } else {
      // 相位 2：飞向屏幕中心
      const p = clamp01((frame - packStartFrame) / flyDuration);
      const e = easeInOutCubic(p);
      x = cornerX * (1 - e);
      y = cornerY * (1 - e) + naturalFloatY * (1 - p);
      rot = naturalFloatRot * (1 - p) + 10 * e;
      scale = 1 + 0.15 * e;
    }

    packEl = (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
        }}
      >
        <div
          style={{
            transform: "translate(-50%, -50%)",
            // ✨ 出现瞬间的白色闪光（亮度提升 + 白色辉光，1→0 衰减）
            filter:
              boosterRevealFlash > 0
                ? `brightness(${(1 + BOOSTER_REVEAL_FLASH_BRIGHTNESS_BOOST * boosterRevealFlash).toFixed(3)}) drop-shadow(0 0 ${Math.round(BOOSTER_REVEAL_FLASH_GLOW_RADIUS * boosterRevealFlash)}px rgba(255,255,255,${(BOOSTER_REVEAL_FLASH_GLOW_ALPHA * boosterRevealFlash).toFixed(2)}))`
                : undefined,
          }}
        >
          <BoosterCardImage boosterId={boosterId} />
        </div>
      </div>
    );
  }

  // ===== 相位 3+4：蓄力 → 爆开（原版 explode：juice 抖动 + 双段 dissolve + 双段方块）=====
  let dissolveEl: React.ReactNode = null;
  if (
    frame >= dissolveFrame &&
    frame < openingPopFrame + BURST_PARTICLE_TAIL_FRAMES
  ) {
    const local = frame - dissolveFrame;
    let d: number;
    let wrapperRot: number;
    let wrapperScale: number;

    if (local < buildupFrames) {
      // 蓄力：dissolve 0→0.3，原版 juice 抖动渐强，scale 渐增 0.15
      const p = clamp01(local / buildupFrames);
      d = 0.3 * p;
      const juiceT = frame / fps;
      const juiceR =
        0.05 *
        (Math.sin(5 * juiceT) +
          Math.cos(0.33 + 41.15332 * juiceT) +
          Math.cos(67.12 * juiceT)) *
        p;
      wrapperRot = 10 + (juiceR * 180) / Math.PI;
      wrapperScale = 1.15 * (1 + 0.15 * p);
    } else {
      // 爆开：dissolve 0.3→1 极快
      const p = clamp01((local - buildupFrames) / (dissolveDuration - buildupFrames));
      d = 0.3 + 0.7 * p;
      wrapperRot = 10;
      wrapperScale = 1.15;
    }

    const showBuildupParticles =
      frame < burstFrame + BUILDUP_PARTICLE_FADE_DURATION_FRAMES;
    const showBurstParticles = frame >= burstFrame;

    dissolveEl = (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transform: `translate(0px, 0px) rotate(${wrapperRot}deg) scale(${wrapperScale})`,
        }}
      >
        <div style={{ position: "relative", transform: "translate(-50%, -50%)" }}>
          <div style={{ perspective: 600 }}>
            <div
              style={{
                width: BOOSTER_DISPLAY_WIDTH,
                height: BOOSTER_DISPLAY_HEIGHT,
                position: "relative",
                transform: idleMotion.transform,
                transformOrigin: "center center",
              }}
            >
              {/* 🕳️ 投影：同一消解着色器的 shadow 模式，与卡面逐像素同步消失 */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  transform: `translate(${GROUND_SHADOW_CONFIG.offsetX}px, ${GROUND_SHADOW_CONFIG.offsetY}px)`,
                  filter: `blur(${GROUND_SHADOW_CONFIG.blur}px)`,
                }}
              >
                <DissolveCard
                  imageFile={BOOSTER_IMAGE_FILE}
                  imageWidth={BOOSTER_IMAGE_WIDTH}
                  imageHeight={BOOSTER_IMAGE_HEIGHT}
                  cellPosX={pos.posX}
                  cellPosY={pos.posY}
                  cellWidth={BOOSTER_CELL_WIDTH}
                  cellHeight={BOOSTER_CELL_HEIGHT}
                  displayWidth={BOOSTER_DISPLAY_WIDTH}
                  displayHeight={BOOSTER_DISPLAY_HEIGHT}
                  dissolve={d}
                  time={time}
                  mode="shadow"
                />
              </div>

              {/* 🔥 卡面消解 */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  filter: `brightness(${idleMotion.breathe})`,
                }}
              >
                <DissolveCard
                  imageFile={BOOSTER_IMAGE_FILE}
                  imageWidth={BOOSTER_IMAGE_WIDTH}
                  imageHeight={BOOSTER_IMAGE_HEIGHT}
                  cellPosX={pos.posX}
                  cellPosY={pos.posY}
                  cellWidth={BOOSTER_CELL_WIDTH}
                  cellHeight={BOOSTER_CELL_HEIGHT}
                  displayWidth={BOOSTER_DISPLAY_WIDTH}
                  displayHeight={BOOSTER_DISPLAY_HEIGHT}
                  dissolve={d}
                  time={time}
                  mode="normal"
                />
              </div>
            </div>
          </div>

          {/* 🟪 蓄力期白方块：填充整卡涌现，爆开后淡出 */}
          {showBuildupParticles && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 0,
                height: 0,
              }}
            >
              <SquareParticles
                startFrame={dissolveFrame}
                stopFrame={burstFrame}
                {...BUILDUP_PARTICLE_CONFIG}
                fillRect={{ w: BOOSTER_DISPLAY_WIDTH, h: BOOSTER_DISPLAY_HEIGHT }}
                colours={PARTICLE_WHITE}
                fadeStartFrame={burstFrame}
                fadeDurationFrames={BUILDUP_PARTICLE_FADE_DURATION_FRAMES}
                seed={7101}
              />
            </div>
          )}

          {/* 🟪 爆开瞬间白方块脉冲 */}
          {showBurstParticles && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 0,
                height: 0,
              }}
            >
              <SquareParticles
                startFrame={burstFrame}
                {...BURST_PARTICLE_CONFIG}
                colours={PARTICLE_WHITE}
                seed={7102}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  // ===== 相位 5-9：开场牌（实体化 → 停留 → 回角落 → 等待 → 飞出）=====
  let openingEl: React.ReactNode = null;
  if (frame >= openingPopFrame && frame < flyOutEndFrame) {
    let x = 0;
    let y = 0;
    let rot = 0;
    let scale = 1;
    let materializing = false;
    let materializeProgress = 0;

    if (frame < returnFrame) {
      // 弹出（带回弹）+ 实体化
      const p = clamp01((frame - openingPopFrame) / openingPopDuration);
      const e = Easing.bezier(0.34, 1.56, 0.64, 1)(p);
      scale = 0.3 + 0.7 * e;
      rot = (1 - e) * 8;
      const matLocal = frame - openingPopFrame;
      if (matLocal < materializeFrames) {
        materializing = true;
        materializeProgress = clamp01(matLocal / materializeFrames);
      }
    } else if (frame < returnEndFrame) {
      // 飞回右上角
      const p = clamp01((frame - returnFrame) / returnDuration);
      const e = easeInOutCubic(p);
      x = cornerX * e;
      y = cornerY * e;
      rot = -6 * Math.sin(p * Math.PI);
    } else if (frame < firstJokerFrame) {
      // 角落等待（自然漂浮）
      x = cornerX;
      y = cornerY + naturalFloatY;
      rot = naturalFloatRot;
    } else {
      // 首卡切换，按 direct 参数飞出
      const p = clamp01((frame - firstJokerFrame) / flyOutDuration);
      x = cornerX + Math.cos(FLY_ANGLE) * FLY_DISTANCE * p;
      y = cornerY + Math.sin(FLY_ANGLE) * FLY_DISTANCE * p;
      rot = FLY_ROTATE_DEG * p;
    }

    const showMaterializeParticles =
      frame >= openingPopFrame &&
      frame < openingPopFrame + materializeFrames + MATERIALIZE_PARTICLE_TAIL_FRAMES;

    openingEl = (
      // 🎯 外层只做位移：卡心精确落在 translate(x,y)。
      //    旋转/缩放移到内层居中 div（以卡心为轴），避免 transform-origin
      //    默认取盒子中心导致卡心偏移 -7.5% 卡宽——那是 37713→37714
      //    与 SCenter 精确居中的接管卡对不齐的最后根源。
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transform: `translate(${x}px, ${y}px)`,
        }}
      >
        <div
          style={{
            position: "relative",
            transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale * OPENING_CARD_SCALE})`,
          }}
        >
          {/* 🎯 实体化与常驻统一为同一个 OpeningCanvas：
              37713（实体化最后一帧 dissolve=1/materializeFrames）
              与 37714（常驻 dissolve=0）渲染同一棵树、同一渲染器，
              唯一变化是 dissolve 连续归零；SCenter 在 37714 挂载的
              也是同一个 OpeningCanvas（dissolve=0）→ 三态完全一致 */}
          <OpeningCanvas
            openingId={cornerCardId}
            dissolve={materializing ? 1 - materializeProgress : 0}
            popScale={1}
            neonGlowColor={neonGlowColor}
          />

          {/* 🎴 S 级第二张卡换卡：第一张卡消解淡出，露出底下的第二张卡 */}
          {showFirstCardDissolving &&
            (() => {
              const dissolveProps = {
                imageFile: OPENING_IMAGE_FILE,
                imageWidth: OPENING_IMAGE_WIDTH,
                imageHeight: OPENING_IMAGE_HEIGHT,
                cellPosY: 0,
                cellWidth: OPENING_CELL_WIDTH,
                cellHeight: OPENING_CELL_HEIGHT,
                displayWidth: OPENING_DISPLAY_WIDTH,
                displayHeight: OPENING_DISPLAY_HEIGHT,
                dissolve: secondProgress,
                time,
              };
              return (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: OPENING_DISPLAY_WIDTH,
                    height: OPENING_DISPLAY_HEIGHT,
                  }}
                >
                  <div style={{ perspective: 600 }}>
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        transform: openingIdle.transform,
                        transformOrigin: "center center",
                      }}
                    >
                      {/* 🕳️ 投影（🐛 修复：普通模式 + brightness(0)，与 OpeningCanvas 同款） */}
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
                        <DissolveCard
                          {...dissolveProps}
                          cellPosX={openingPos.posX}
                          mode="normal"
                        />
                      </div>
                      {/* 卡面 */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                        }}
                      >
                        <DissolveCard
                          {...dissolveProps}
                          cellPosX={openingPos.posX}
                          mode="normal"
                        />
                      </div>
                      {/* ✨ 漂浮层（与底层同 dissolve 值一并消解） */}
                      <OpeningFloatLayers
                        openingId={openingId}
                        time={time}
                        neonGlowColor={neonGlowColor}
                        dissolve={secondProgress}
                        renderCell={(posX, key) => (
                          <DissolveCard
                            key={key}
                            {...dissolveProps}
                            cellPosX={posX}
                            mode="normal"
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              );
            })()}

          {/* 🏷️ 中央停留期间：名称显示在卡图正下方
              （与 SCenter 卡1名字的 34/+18 一致，交接帧不跳） */}
          {showCenterName && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 18px)",
                left: "50%",
                transform: "translateX(-50%)",
                textAlign: "center",
                color: "#fff",
                fontFamily: "'PixelFont', sans-serif",
                pointerEvents: "none",
              }}
            >
              <span
                style={{
                  fontSize: 34,
                  fontWeight: "bold",
                  textShadow: "2px 6px 0px #000",
                  lineHeight: 1.2,
                }}
              >
                <JokerNameText name={openingName} />
              </span>
            </div>
          )}

          {/* 🟪 实体化白方块（原版 start_materialize 的 particles） */}
          {showMaterializeParticles && (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 0,
                height: 0,
              }}
            >
              <SquareParticles
                startFrame={openingPopFrame}
                stopFrame={openingPopFrame + MATERIALIZE_SPAWN_STOP_FRAMES}
                {...MATERIALIZE_PARTICLE_CONFIG}
                fillRect={{ w: OPENING_DISPLAY_WIDTH, h: OPENING_DISPLAY_HEIGHT }}
                colours={PARTICLE_WHITE}
                seed={7103}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: 0,
        height: 0,
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      {packEl}
      {dissolveEl}
      {openingEl}
    </div>
  );
};