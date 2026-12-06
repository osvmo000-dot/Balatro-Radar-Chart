import React from "react";
import {
  Easing,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SquareParticles, PARTICLE_WHITE } from "./SquareParticles";

// ============================================================
// 🎥 S1.MP4 入场：渐暗黑屏 → 白方块提前涌现 → 白闪三段曲线 → 播放
//    退场：取消白闪退场，改为视频最后 15 帧透明度 1→0 淡出
// 🔁 SRotationVideo：轮换小丑视频（槽1起），白闪淡入 + 末尾透明度淡出
// 🎥 fullEntrance 轮换槽（如 S2.MP4）：复用本组件（file 参数指定素材），
//    渐暗黑屏+白方块+三段白闪与 S1 完全同款
//
// ⚠️ 视频源必须是全帧内、恒 60fps（ffmpeg -g 1 -bf 0 重编码），
//    否则渲染端逐帧 seek 会闪回前帧（预览看不出来，成品必现）。
// ============================================================
const MP4_PARTICLE_CONFIG = {
  intervalFrames: 1,
  lifespanFrames: 50,
  maxSizePx: 45,
  speedPx: 90,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// 白闪三段曲线：淡入 → 保持 → 淡出（想纯线性把 Easing.inOut 换成 p）
const flashOpacity = (
  local: number,
  fadeInFrames: number,
  holdFrames: number,
  fadeOutFrames: number
): number => {
  const total = fadeInFrames + holdFrames + fadeOutFrames;
  if (local < 0 || local >= total) return 0;
  if (local < fadeInFrames) {
    return Easing.inOut(Easing.cubic)(
      clamp01(local / Math.max(1, fadeInFrames))
    );
  }
  if (local < fadeInFrames + holdFrames) return 1;
  const p = clamp01(
    (local - fadeInFrames - holdFrames) / Math.max(1, fadeOutFrames)
  );
  return 1 - Easing.inOut(Easing.cubic)(p);
};

interface SVideoEntranceProps {
  /** 视频文件名（public 下，如 S1_fixed.mp4 / S2.MP4） */
  file: string;
  /** 1 秒渐暗黑屏开始帧（视频出现前 60 帧） */
  fadeStartFrame: number;
  /** 渐暗时长（帧） */
  fadeFrames: number;
  /** 视频切入帧（= 白闪保持段起点，此帧满白） */
  appearFrame: number;
  /** 白闪淡入帧数 */
  flashFadeInFrames: number;
  /** 白闪保持帧数 */
  flashHoldFrames: number;
  /** 白闪淡出帧数 */
  flashFadeOutFrames: number;
  /** 白方块提前涌现帧数 */
  squaresEarlyFrames: number;
  /** 视频切出帧 */
  exitCutFrame: number;
  /** 退场淡出帧数：视频透明度 1→0 */
  exitFadeFrames: number;
  /** 组件退场帧 */
  endFrame: number;
  /** 白方块种子（不同槽用不同值，避免粒子布局重复） */
  particleSeed?: number;
}

export const SVideoEntrance: React.FC<SVideoEntranceProps> = ({
  file,
  fadeStartFrame,
  fadeFrames,
  appearFrame,
  flashFadeInFrames,
  flashHoldFrames,
  flashFadeOutFrames,
  squaresEarlyFrames,
  exitCutFrame,
  exitFadeFrames,
  endFrame,
  particleSeed,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const flashTotal = flashFadeInFrames + flashHoldFrames + flashFadeOutFrames;
  const appearFlashStart = appearFrame - flashFadeInFrames;
  const appearSquaresStart = appearFrame - squaresEarlyFrames;
  const squaresWindow = squaresEarlyFrames + MP4_PARTICLE_CONFIG.lifespanFrames;

  // ⚠️ 早退用 fadeStartFrame（组件真正的挂载帧），
  //    不用 appearSquaresStart：否则渐暗黑屏前 25 帧不渲染，第 25 帧黑屏
  //    突然以 42% 亮度砸下来，形成 1 帧亮度跳变（渲染成品必现）。
  if (frame < fadeStartFrame || frame >= endFrame) return null;

  const fadeP = clamp01((frame - fadeStartFrame) / Math.max(1, fadeFrames));
  const appearFlashLocal = frame - appearFlashStart;
  const appearSquaresLocal = frame - appearSquaresStart;

  const inFade = frame < appearFrame;
  const showVideo = frame >= appearFrame && frame < exitCutFrame;
  const inAppearFlash = appearFlashLocal >= 0 && appearFlashLocal < flashTotal;
  const showAppearSquares =
    appearSquaresLocal >= 0 && appearSquaresLocal < squaresWindow;

  // 🎬 退场：最后 exitFadeFrames 帧视频透明度 1→0（线性）
  const videoOpacity = clamp01(
    (exitCutFrame - frame) / Math.max(1, exitFadeFrames)
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 40,
        backgroundColor: "transparent", // ⚠️ 黑色只由渐暗层提供
        pointerEvents: "none",
      }}
    >
      {/* 🎥 视频：白闪保持段起点切入（满白盖住）；最后 exitFadeFrames 帧透明度淡出。
          OffthreadVideo 专为逐帧渲染设计（Video 组件逐帧 seek 会闪帧）。 */}
      {showVideo && (
        <Sequence from={appearFrame} durationInFrames={exitCutFrame - appearFrame}>
          <OffthreadVideo
            src={staticFile(file)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: videoOpacity,
            }}
          />
        </Sequence>
      )}

      {/* 🌑 1 秒渐暗黑屏（黑色只由这里提供） */}
      {inFade && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "#000",
            opacity: Easing.in(Easing.cubic)(fadeP),
          }}
        />
      )}

      {/* ⚪ 白闪三段曲线（入场） */}
      {inAppearFlash && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "#fff",
            opacity: flashOpacity(
              appearFlashLocal,
              flashFadeInFrames,
              flashHoldFrames,
              flashFadeOutFrames
            ),
          }}
        />
      )}

      {/* 🟪 白方块提前涌现（入场） */}
      {showAppearSquares && (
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
            startFrame={appearSquaresStart}
            stopFrame={appearFrame}
            {...MP4_PARTICLE_CONFIG}
            fillRect={{ w: width, h: height }}
            colours={PARTICLE_WHITE}
            seed={particleSeed ?? 7201}
          />
        </div>
      )}
    </div>
  );
};

// ============================================================
// 🔁 轮换小丑视频（槽 1 起）：白闪淡入(可调) + 满白下切入 + 末尾透明度淡出
// 不搞渐暗黑屏/方块：轮换期背景已是 S 组配色，视频直接压住 UI
// ⚠️ S2/S3 素材同样必须用 ffmpeg -g 1 -bf 0 重编码后再用
// ============================================================
interface SRotationVideoProps {
  /** 视频出现帧（= 上一卡块飞出帧） */
  startFrame: number;
  /** 视频实际帧数 */
  frames: number;
  file: string;
  /** 白闪淡入帧数（视频出现前） */
  flashInFrames: number;
  /** 满白保持帧数 */
  holdFrames: number;
  /** 视频末尾透明度 1→0 帧数 */
  fadeOutFrames: number;
}

export const SRotationVideo: React.FC<SRotationVideoProps> = ({
  startFrame,
  frames,
  file,
  flashInFrames,
  holdFrames,
  fadeOutFrames,
}) => {
  const frame = useCurrentFrame();
  const flashStart = startFrame - flashInFrames;
  if (frame < flashStart || frame >= startFrame + frames) return null;

  const flashLocal = frame - flashStart;
  const videoOpacity = clamp01(
    (startFrame + frames - frame) / Math.max(1, fadeOutFrames)
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 45,
        pointerEvents: "none",
      }}
    >
      <Sequence from={startFrame} durationInFrames={frames}>
        <OffthreadVideo
          src={staticFile(file)}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: videoOpacity,
          }}
        />
      </Sequence>

      {/* ⚪ 白闪：淡入 → 满白保持（视频在满白下切入） */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#fff",
          opacity: flashOpacity(flashLocal, flashInFrames, holdFrames, 0),
        }}
      />
    </div>
  );
};