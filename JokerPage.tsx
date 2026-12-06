import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  staticFile,
  Audio,
  Sequence,
  Easing,
} from "remotion";
import { Background } from "./Background";
import { RadarChart } from "./RadarChart";
import { JokerCard, JokerCardImage } from "./JokerCard";
import { PackOpeningSequence } from "./PackOpeningSequence";
import { BossInfo } from "./BossInfo";
import { OpeningCardInfo, OpeningCardBossPanel } from "./OpeningCardInfo";
import { jokerRadarMap } from "./jokerRadarData";
import {
  groups,
  groupStartFrames,
  groupJokerStartFrames,
  groupLiftStartFrames,
  groupUsesLift,
  jokerSwitchFrames,
  groupLastJokerEndFrames,
  PACK_OPEN_TIMING,
  isPackIntroGroup,
  GROUP_TRANSITION_DURATION,
  BACKGROUND_TRANSITION_DURATION,
  TA0_FRAME,
} from "./groupConfig";
import { SSequence } from "./SSequence";
import { S_TAKEOVER_FRAME } from "./sTimelineConfig";
import { SSequence } from "./SSequence";
import { S_TAKEOVER_FRAME } from "./sTimelineConfig";

// ============================================================
// 🃏 自动切换设置
// 每张卡的循环拍数与飞出方式由 groupConfig.ts 按组配置：
//   'lift'   = 0拍出现 → liftOffset 拍抬起 → beatsPerJoker 拍飞出轮换
//   'direct' = 0拍出现 → beatsPerJoker 拍直接飞出轮换（旧版效果）
// ============================================================
const SWITCH_ANIMATION_DURATION = 15;
const FLY_ANGLE = -Math.PI / 9;
const FLY_DISTANCE = 1000;
const AUDIO_DURATION_SECONDS = 1;
const SWITCH_SFX_VOLUME = 0.5;               // 切换（飞出）音效响度

// ============================================================
// 🎴 【抬起动画设置】（仅 'lift' 模式组触发）
// ============================================================
const LIFT_PIXELS = 20;                       // 抬起高度（px）
const LIFT_ANIMATION_DURATION_FRAMES = 9;     // 抬起动画时长（帧），速度翻倍：18 → 9
const LIFT_SFX_VOLUME_FACTOR = 0.7;           // 抬起音效 = 切换音效 × 0.7
const LIFT_SFX_VOLUME = SWITCH_SFX_VOLUME * LIFT_SFX_VOLUME_FACTOR; // 0.35
// ============================================================

// ============================================================
// 🔊 【开场音效调节面板】（整体响度已 ×0.8）
// ============================================================
const INTRO_AUDIO_CONFIG = {
  whoosh1: {
    src: "whoosh1.ogg",
    volume: 0.16,
    playbackRate: 0.7,
  },
  introPad1: {
    src: "introPad1.ogg",
    volume: 0.48,
    playbackRate: 0.704,
  },
  splashBuildup: {
    src: "splash_buildup.ogg",
    volume: 0.56,
    playbackRate: 1,
    loop: true,
  },
  flashWhoosh: {
    src: "whoosh1.ogg",
    volume: 0.48,
    playbackRate: 1,
  },
  fadeOutDurationSeconds: 0.1,
};

// ============================================================
// ⏱️ 【开场动画时间轴调节面板】
// 注意：bgmStart 已改为 TA0_FRAME / 60（与 groupConfig.TA0_FRAME 一致），
// 请勿再单独修改此值。组时间轴不再使用 introOffset 平移。
// ============================================================
export const INTRO_TIMING_CONFIG = {
  cardPopStart: 0.2,
  cardPopDuration: 0.6,
  splashBuildupStart: 1.8,
  flashStart: 6.8,
  flashExpandDuration: 0.4,
  flashHoldDuration: 0.2,
  flashFadeDuration: 1.5,
  bgmStart: TA0_FRAME / 60,
};

// ============================================================
// 🎵 BGM 过渡设置（仿原版 sound_manager.lua）
// ============================================================
const BGM_TRANSITION_TAU_SECONDS = 1 / 3;

// ============================================================
// 💬 JIMBO 说话文字配置
// ============================================================
type JimboLine = {
  text: string;
  color: string;
  isTitle?: boolean;
  voiceSegments?: number;
  lineGapFrames?: number;
};

const TITLE_LINE: JimboLine = {
  text: "小丑牌金注强度雷达图",
  color: "#db3d3d",
  isTitle: true,
};

const BODY_LINES: JimboLine[] = [
  {
    text: "评价基于1.01f版本，四出二弃白板牌组",
    color: "#ff9d00",
    voiceSegments: 8,
    lineGapFrames: 240,
  },
  {
    text: "只适用于金注，不考虑无尽模式强度",
    color: "#ff9d00",
    voiceSegments: 7,
    lineGapFrames: 240,
  },
  {
    text: "不考虑个别牌组的奇效强度和获取条件",
    color: "#3399ff",
    voiceSegments: 13,
    lineGapFrames: 240,
  },
  {
    text: "不使用SL偷看随机数等违背设计初衷的游玩方法",
    color: "#3399ff",
    voiceSegments: 9,
    lineGapFrames: 240,
  },
  {
    text: "多小丑组合强度只给核心卡，如选票照片只给选票",
    color: "#3399ff",
    voiceSegments: 9,
    lineGapFrames: 240,
  },
  {
    text: "金注连胜80%以上对局都在打对子，偶尔打高牌，一般只在拿到关键卡或蠕动局才会主动打其他牌型。因此评分以小牌型为主",
    color: "#ebebeb",
    voiceSegments: 18,
    lineGapFrames: 240,
  },
];

const JIMBO_LINES: JimboLine[] = [TITLE_LINE, ...BODY_LINES];
const JIMBO_VOICE_VOLUME = 0.2;
const TEXT_START_DELAY_FRAMES = -15;
const VOICE_SEGMENTS_PER_LINE = 5;
const VOICE_SEGMENT_INTERVAL_FRAMES = 7;
const TEXT_JUICE_DURATION_FRAMES = 24;
const VOICE_AUDIO_DURATION_FRAMES = 33;
const TITLE_LIGHT_TEXT_SHADOW = "2px 2px 4px rgba(0,0,0,0.5)";
const TITLE_FONT_SIZE = 64;
const BODY_FONT_SIZE = 36;

// ============================================================
// ✨ 新效果参数（可调）
// ============================================================
const LINE_POP_SHAKE_DURATION_FRAMES = 24;
const LINE_POP_SHAKE_AMPLITUDE = 14;
const LINE_POP_SHAKE_DAMPING = 0.18;
const LINE_POP_SHAKE_FREQ_X = 1.6;
const LINE_POP_SHAKE_FREQ_Y = 2.0;
const LINE_POP_SHAKE_PHASE_Y = 0.7;

const LINE_POP_AUDIO_VOLUME = 0.5;
const LINE_POP_AUDIO_DURATION_FRAMES = 30;

const LINE_POP_FLASH_DURATION_FRAMES = 60;

const TITLE_LIGHT_PER_CHAR_DURATION = 12;
const TITLE_LIGHT_LIT_COLOR = "#ffcfbd";
const TITLE_LIGHT_LIT_GLOW = [
  "0 0 0px #ffb6a6",
  "0 0 0px #ffb6a6",
  "0 0 65px #ffb6a6",
  "0 0 110px #ffb6a6",
].join(", ");
const TITLE_LIGHT_BASE_GLOW = "2px 8px 0px rgba(0,0,0,0.8)";

const TEXT_FLOAT_AMPLITUDE = 1;
const TEXT_FLOAT_FREQ = 2;
const TEXT_FLOAT_PHASE_STEP = 180;

// ============================================================
// 雷达图占位信息延迟（帧）
// ============================================================
const RADAR_PLACEHOLDER_DELAY_FRAMES = 20;
const RADAR_PLACEHOLDER_REVEAL_INTERVAL_FRAMES = 5;
const RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES = 72;
const RADAR_AVG_REVEAL_DELAY_FRAMES = 60;
// ============================================================
// 右侧 UI 容器三行说明文字弹出设置
// ============================================================
const EXTRA_LINES_REVEAL_DELAY_FRAMES = 237;
const EXTRA_LINES_REVEAL_INTERVAL_FRAMES = 17;
const EXTRA_LINES_FLASH_DURATION_FRAMES = 72;
const EXTRA_LINES_TOP_OFFSET = 400;

const EXTRA_LINES: string[] = [
  "小牌型筹码、计分倍率、前置倍乘小丑额外+1分",
  "成长性小丑额外+1分",
  "后置倍乘小丑额外+2分",
];

// ============================================================
// 🎰 "来赌吧！"弹出与金宝说话设置
// ============================================================
const GAMBLE_TEXT_REVEAL_DELAY_FRAMES = 240;
const GAMBLE_VOICE_DELAY_FRAMES = 40;
const GAMBLE_VOICE_COUNT = 4;

// ============================================================
// 📦 【补充包卡牌弹出设置】（D 组出场动画 · 第一部分）
// "来赌吧！"出现 105 帧后，开场 JIMBO 卡按 direct 切卡同款参数飞出，
// 露出"补充包卡牌D"在原位置继续漂浮。
// ============================================================
const BOOSTER_SWAP_DELAY_FRAMES = 105;
const BOOSTER_FLY_DURATION_FRAMES = SWITCH_ANIMATION_DURATION;
const BOOSTER_SWAP_SFX_VOLUME = SWITCH_SFX_VOLUME;
const BOOSTER_ID = "D";

// ============================================================
// 📦 【补充包打开动画设置】（D 组出场动画 · 第二部分）
// 相位顺序：
//   包飞向屏幕中心 → UI 下坠 → 蓄力(抖动渐强 + 白方块涌现, dissolve→0.3)
//   → 爆开(白方块脉冲 + dissolve→1, explosion_release1) → 开场牌实体化(dissolve 1→0 + 白方块)
//   → 中央停留 → UI 回归 + 开场牌回右上角 → 角落等待 → 下一节拍切换为 D 组第一张小丑
// ⚠️ 包本体与开场牌的渲染（含粒子/溶解/实体化）集中在 PackOpeningSequence 组件内；
//    JokerPage 只负责 UI 下坠/回归、音效与触发帧注册。
// ============================================================
// ⚠️ 各组开包帧数已统一到 groupConfig.PACK_OPEN_TIMING（每组独立可调）。
// 此处 D 组常量直接取配置值，保证与 PackOpeningSequence 传参一致。
const D_PACK = PACK_OPEN_TIMING.D;
const PACK_FLY_DURATION_FRAMES = D_PACK.flyDurationFrames;             // 包飞向屏幕中心
const PACK_BUILDUP_FRAMES = D_PACK.buildupFrames;                      // 蓄力（抖动 + 白方块 + dissolve→0.3）
const PACK_DISSOLVE_DURATION_FRAMES = D_PACK.dissolveDurationFrames;   // 消解总时长（= 蓄力60 + 爆开25）
const OPENING_CARD_POP_DURATION_FRAMES = D_PACK.openingPopDurationFrames; // 开场牌弹出
const OPENING_CARD_HOLD_DURATION_FRAMES = D_PACK.holdDurationFrames;    // 开场牌中央停留
const PACK_MATERIALIZE_FRAMES = D_PACK.materializeFrames;              // 开场牌实体化（dissolve 1→0 + 白方块）
const UI_RETURN_DURATION_FRAMES = D_PACK.returnDurationFrames;         // UI 回归 + 开场牌回角落
const CORNER_WAIT_MIN_FRAMES = D_PACK.cornerWaitFrames;                // 角落等待最短时长（自动对齐节拍）
const UI_DROP_DURATION_FRAMES = 12;              // UI 下坠时长（与包飞行并行）
const UI_DROP_DISTANCE = 1400;                   // UI 下坠距离（px）
const PACK_BUILDUP_VOLUME = 0.5;                 // explosion_buildup1.ogg 响度（蓄力开始）
const PACK_EXPLOSION_VOLUME = 0.6;               // explosion_release1.ogg 响度（爆开瞬间）
const PACK_FLY_WHOOSH_VOLUME = 0.3;              // 包飞行 whoosh 响度
const OPENING_POP_SFX_VOLUME = 0.4;              // 开场牌弹出 cardFan2 响度
const MATERIALIZE_WHOOSH_VOLUME = 0.3;           // 开场牌实体化 whoosh1 响度
const MATERIALIZE_CRUMPLE_VOLUME = 0.5;          // 开场牌实体化 crumple 响度
// 💥 爆开全屏震动
const EXPLOSION_SHAKE_DURATION_FRAMES = 30;
const EXPLOSION_SHAKE_AMPLITUDE = 26;
// ============================================================

const RADAR_PLACEHOLDER_STATS: { label: string; value: number; note: string }[] = [
  { label: "数值", value: NaN, note: "评价核心标准，三倍加权" },
  { label: "泛用", value: NaN, note: "适用对局、时期的多少" },
  { label: "稳定", value: NaN, note: "是否会被针对或易鬼抽" },
  { label: "过渡", value: NaN, note: "对于前期得分、发育的作用" },
  { label: "损益", value: NaN, note: "负面代价的严重程度" },
  { label: "启动", value: NaN, note: "启动是否需要前置条件" },
];

// ============================================================
// 🌪️ 【D 组之前 · 开场动画独立背景漩涡参数面板】
// 与各小丑组的 colors 参数完全解耦，可独立修改。
// 默认取原版 splash 背景配色（淡黄亮色 + #374244 深青灰）。
// 切换到 D 组配色的时机与速度完全对齐 BGM：
//   切换点 = packStartFrame（与 bgmSwitch0 同一帧，包飞向屏幕中心）
//   过渡速度 = BGM_TRANSITION_TAU_SECONDS 指数衰减（时间常数 1/3 秒）
// ============================================================
const INTRO_BACKGROUND_COLORS = {
  c1: [0.85, 0.25, 0.25] as [number, number, number],       //
  c2: [0.25, 0.45, 0.85] as [number, number, number], //
  c3: [0.20, 0.25, 0.65] as [number, number, number], //
  spin: 0.1,                                            // 漩涡强度（0~1）
  spinSpeed: 1.0,                                        // 漩涡转速倍率
};
// ============================================================

// ============================================================
// 🎴 开场卡信息（补充包打开后、进入本组小丑前的专用 UI）
// ============================================================
const OPENING_RADAR_STATS: { label: string; value: number; note: string }[] = [
  { label: "数值", value: NaN, note: "??????" },
  { label: "泛用", value: NaN, note: "??????" },
  { label: "稳定", value: NaN, note: "??????" },
  { label: "过渡", value: NaN, note: "??????" },
  { label: "损益", value: NaN, note: "??????" },
  { label: "启动", value: NaN, note: "??????" },
];

// "来赌吧！"放大目标倍率（仅开场占位阶段，不影响后续总分）
const SCORE_POP_SCALE_BOOST_TARGET = 1.2;
// ============================================================

// ============================================================
// 新增大 UI 框容器闪光参数
// ============================================================
const BIG_UI_FLASH_DURATION_FRAMES = 12;
const BIG_UI_FLASH_MAX_BLUR = 80;
const BIG_UI_FLASH_COLOR = "rgba(255,255,240,0.85)";

// ============================================================
// 组件：浮动文字（逐字符上下浮动）
// ============================================================
interface FloatingTextProps {
  text: string;
  frame: number;
  fps: number;
  amplitude?: number;
  frequency?: number;
  phaseStep?: number;
  baseGlow?: string;
  flashIntensity?: number;
}

const FloatingText: React.FC<FloatingTextProps> = ({
  text,
  frame,
  fps,
  amplitude = TEXT_FLOAT_AMPLITUDE,
  frequency = TEXT_FLOAT_FREQ,
  phaseStep = TEXT_FLOAT_PHASE_STEP,
  baseGlow = "3px 3px 0px rgba(0,0,0,0.8)",
  flashIntensity = 0,
}) => {
  const time = frame / fps;
  const chars = Array.from(text);
  return (
    <span style={{ display: "inline-block" }}>
      {chars.map((char, index) => {
        const offsetY =
          amplitude * Math.sin(frequency * time + phaseStep * index);
        const shadow =
          flashIntensity > 0
            ? `${baseGlow}, 0 0 ${20 * flashIntensity}px rgba(255,255,255,${flashIntensity})`
            : baseGlow;
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              transform: `translateY(${offsetY}px)`,
              whiteSpace: "pre-wrap",
              textShadow: shadow,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
};

// ============================================================
// 组件：标题点亮文字（从左向右依次点亮，仅一个字符点亮）
// ============================================================
interface TitleLightUpTextProps {
  text: string;
  frame: number;
  fps: number;
  startFrame: number;
  perCharDuration?: number;
  normalColor: string;
  litColor?: string;
  litGlow?: string;
  baseGlow?: string;
  flashIntensity?: number;
  amplitude?: number;
  frequency?: number;
  phaseStep?: number;
}

const TITLE_LIGHT_DELAY_FRAMES = 100;

const TitleLightUpText: React.FC<TitleLightUpTextProps> = ({
  text,
  frame,
  fps,
  startFrame,
  perCharDuration = TITLE_LIGHT_PER_CHAR_DURATION,
  normalColor,
  litColor = TITLE_LIGHT_LIT_COLOR,
  litGlow = TITLE_LIGHT_LIT_GLOW,
  baseGlow = TITLE_LIGHT_BASE_GLOW,
  flashIntensity = 0,
  amplitude = TEXT_FLOAT_AMPLITUDE,
  frequency = TEXT_FLOAT_FREQ,
  phaseStep = TEXT_FLOAT_PHASE_STEP,
}) => {
  const time = frame / fps;
  const pulse = 0.7 + 0.3 * Math.sin(time * 3);
  const dynamicLitGlow = `0 0 ${6 * pulse}px #fff, 0 0 ${18 * pulse}px #ff8a8a, 0 0 ${45 * pulse}px #ff3333, 0 0 ${90 * pulse}px #cc0000`;
  const chars = Array.from(text);
  const elapsed = frame - startFrame;
  let litIndex = -1;
  if (elapsed >= 0) {
    const idx = Math.floor(elapsed / perCharDuration);
    if (idx >= 0 && idx < chars.length) {
      litIndex = idx;
    }
  }

  return (
    <span style={{ display: "inline-block" }}>
      {chars.map((char, index) => {
        const offsetY =
          amplitude * Math.sin(frequency * time + phaseStep * index);
        const isLit = index === litIndex;
        let shadow = baseGlow;
        if (isLit) {
          shadow = `${litGlow}, ${baseGlow}`;
        } else if (flashIntensity > 0) {
          shadow = `${baseGlow}, 0 0 ${20 * flashIntensity}px rgba(255,255,255,${flashIntensity})`;
        }
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              transform: `translateY(${offsetY}px)`,
              whiteSpace: "pre-wrap",
              color: isLit ? litColor : normalColor,
              textShadow: shadow,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
};

// 确定性伪随机（避免 Remotion 渲染不一致）
const getPseudoRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// 工具函数
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpColor = (
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): [number, number, number] => [
  lerp(c1[0], c2[0], t),
  lerp(c1[1], c2[1], t),
  lerp(c1[2], c2[2], t),
];
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const JokerPage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;

  // ============================================================
  // 🌀 S 级独立演出接管：S 卡包弹出帧（= F 组末卡结束帧）起，
  // 由 SSequence 全权渲染；接管前 JokerPage 一行逻辑不变。
  // ============================================================
  if (frame >= S_TAKEOVER_FRAME) {
    return <SSequence />;
  }

  // ============================================================
  // 🎬 【UI 大框弹出动画设置】（第 880 帧开始）
  // ============================================================
  const UI_POP_START_FRAME = 880;
  const UI_POP_DURATION_FRAMES = 13;
  const UI_POP_SHAKE_DURATION_FRAMES = 30;
  const UI_POP_SHAKE_AMPLITUDE = 40;
  const UI_POP_SHAKE_FREQ = 1.4;
  const UI_POP_SHAKE_DAMPING = 0.16;

  const popProgress = interpolate(
    frame,
    [UI_POP_START_FRAME, UI_POP_START_FRAME + UI_POP_DURATION_FRAMES],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const popTranslateY = (1 - popProgress) * 500;

  const shakeStartFrame = UI_POP_START_FRAME + UI_POP_DURATION_FRAMES;
  let shakeOffsetY = 0;
  let shakeOffsetX = 0;
  const shakeLocal = frame - shakeStartFrame;
  if (shakeLocal >= 0 && shakeLocal < UI_POP_SHAKE_DURATION_FRAMES) {
    const decay = Math.exp(-UI_POP_SHAKE_DAMPING * shakeLocal);
    shakeOffsetY = UI_POP_SHAKE_AMPLITUDE * Math.sin(shakeLocal * UI_POP_SHAKE_FREQ) * decay;
    shakeOffsetX = UI_POP_SHAKE_AMPLITUDE * 0.1 * Math.sin(shakeLocal * UI_POP_SHAKE_FREQ * 1.3 + 0.5) * decay;
  }

  const uiPopTransform = `translate(${shakeOffsetX}px, ${popTranslateY + shakeOffsetY}px)`;

  // ============================================================
  // 🃏 【开场小丑卡片移动动画】（震动结束后移动至右侧卡片区域）
  // ============================================================
  const UI_POP_SHAKE_END_FRAME = shakeStartFrame + UI_POP_SHAKE_DURATION_FRAMES - 40;
  const MOVE_TO_CARD_DURATION = 20;
  const moveStartFrame = UI_POP_SHAKE_END_FRAME;
  const moveEndFrame = moveStartFrame + MOVE_TO_CARD_DURATION;

  const TARGET_CARD_OFFSET_X = 655;
  const TARGET_CARD_OFFSET_Y = -280;

  const moveProgress = interpolate(
    frame,
    [moveStartFrame, moveEndFrame],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const currentOffsetX = moveProgress * TARGET_CARD_OFFSET_X;
  const currentOffsetY = moveProgress * TARGET_CARD_OFFSET_Y;

  const floatSettled = interpolate(
    frame,
    [moveStartFrame, moveEndFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // ============================================================
  // 💬 计算每行文字的开始帧
  // ============================================================
  const lineStartFrames: number[] = [];
  for (let i = 0; i < JIMBO_LINES.length; i++) {
    if (i === 0) {
      lineStartFrames[i] = moveEndFrame + TEXT_START_DELAY_FRAMES;
    } else {
      const gap = JIMBO_LINES[i].lineGapFrames ?? 0;
      lineStartFrames[i] = lineStartFrames[i - 1] + gap;
    }
  }

  // 标题弹出帧
  const titlePopFrame = lineStartFrames[0];

  // 雷达图弹出帧：最后一行文字开始后 480 帧
  const lastLineIndex = JIMBO_LINES.length - 1;
  const radarPopFrame = lineStartFrames[lastLineIndex] + 480;

  // 雷达图占位信息填充帧
  const radarFillFrame = radarPopFrame + RADAR_PLACEHOLDER_DELAY_FRAMES;

  // 红色虚线平均值弹出帧（雷达图弹出后 240 帧）
  const avgRevealFrame = radarPopFrame + RADAR_AVG_REVEAL_DELAY_FRAMES;

  // 右侧 UI 容器三行说明文字弹出帧（依次间隔 35 帧）
  const extraLinesFirstRevealFrame =
    radarPopFrame + EXTRA_LINES_REVEAL_DELAY_FRAMES;
  const extraLinesRevealFrames = EXTRA_LINES.map(
    (_, i) =>
      extraLinesFirstRevealFrame + i * EXTRA_LINES_REVEAL_INTERVAL_FRAMES
  );

  // "来赌吧！"弹出帧（三行文字弹出开始后 240 帧）
  const gambleTextPopFrame =
    extraLinesFirstRevealFrame + GAMBLE_TEXT_REVEAL_DELAY_FRAMES;

  // ===== 📦 补充包切换帧：JIMBO 飞出 → 补充包 D 露出 =====
  const boosterSwapFrame = gambleTextPopFrame + BOOSTER_SWAP_DELAY_FRAMES;
  const boosterFlyEndFrame = boosterSwapFrame + BOOSTER_FLY_DURATION_FRAMES;

  // ===== 📦 补充包打开动画帧推导 =====
  // 固定相位总时长（包飞向中心 → 开场牌回到角落）
  const PACK_OPEN_FIXED_DURATION =
    PACK_FLY_DURATION_FRAMES +
    PACK_DISSOLVE_DURATION_FRAMES +
    OPENING_CARD_POP_DURATION_FRAMES +
    OPENING_CARD_HOLD_DURATION_FRAMES +
    UI_RETURN_DURATION_FRAMES; // 214
  // D 组首卡 = 下一节拍（由 groupConfig 锚定）
  const firstJokerFrame = groupStartFrames[0];
  // 从首卡帧倒推，保证最后一拍精确落在节拍上
  const packStartFrame =
    firstJokerFrame - PACK_OPEN_FIXED_DURATION - CORNER_WAIT_MIN_FRAMES;
  const dissolveFrame = packStartFrame + PACK_FLY_DURATION_FRAMES;
  const burstFrame = dissolveFrame + PACK_BUILDUP_FRAMES;
  const openingPopFrame = dissolveFrame + PACK_DISSOLVE_DURATION_FRAMES;
  const returnFrame =
    openingPopFrame + OPENING_CARD_POP_DURATION_FRAMES + OPENING_CARD_HOLD_DURATION_FRAMES;
  const flyOutEndFrame = firstJokerFrame + SWITCH_ANIMATION_DURATION;

  // 开场牌实体化 crumple 音效序号（确定性：固定种子，避免渲染不一致）
  const getCrumpleIndex = (level: string): number => {
    const seed = level === "D" ? 4242 : 4242 + level.charCodeAt(0);
    return 1 + Math.floor(getPseudoRandom(seed) * 5);
  };

  // ============================================================
  // 📦 各组开包时间轴（D 由首卡帧倒推；C/B/A/F 由上一组末卡节拍正推）
  //    · swapFrame       上一组末卡飞出 / 补充包出现（正常节奏节拍）
  //    · packStartFrame  包飞向屏幕中心（BGM/背景色切换点，与开场切 D 相同）
  //    · returnFrame     开场牌回角落 + UI 回归（40px 强震动）
  //    · firstJokerFrame 本组首张小丑（groupConfig 已按开包时长吸附节拍）
  // ============================================================
  const packFrameData: (null | {
    level: (typeof groups)[number]["level"];
    swapFrame: number;
    packStartFrame: number;
    dissolveFrame: number;
    burstFrame: number;
    openingPopFrame: number;
    returnFrame: number;
    firstJokerFrame: number;
    flyOutEndFrame: number;
  })[] = groups.map((g, gi) => {
    if (gi === 0) {
      return {
        level: g.level,
        swapFrame: boosterSwapFrame,
        packStartFrame,
        dissolveFrame,
        burstFrame,
        openingPopFrame,
        returnFrame,
        firstJokerFrame,
        flyOutEndFrame,
      };
    }
    if (!isPackIntroGroup(g.level)) return null;
    const t = PACK_OPEN_TIMING[g.level];
    const swapFrame = groupLastJokerEndFrames[gi - 1];
    const packStart = swapFrame + t.cornerFloatFrames;
    const dissolve = packStart + t.flyDurationFrames;
    const burst = dissolve + t.buildupFrames;
    const openingPop = dissolve + t.dissolveDurationFrames;
    const returnF =
      openingPop + t.openingPopDurationFrames + t.holdDurationFrames;
    const firstJoker = groupJokerStartFrames[gi][0];
    return {
      level: g.level,
      swapFrame,
      packStartFrame: packStart,
      dissolveFrame: dissolve,
      burstFrame: burst,
      openingPopFrame: openingPop,
      returnFrame: returnF,
      firstJokerFrame: firstJoker,
      flyOutEndFrame: firstJoker + SWITCH_ANIMATION_DURATION,
    };
  });

  type PackFrame = NonNullable<(typeof packFrameData)[number]>;

  // 当前处于哪个组的开包时间窗（swap → 首卡飞出结束）；-1 = 无
  const activePackIndex = packFrameData.findIndex(
    (f) => f !== null && frame >= f.swapFrame && frame < f.flyOutEndFrame
  );

  // ============================================================
  // 🎴 开场卡信息：名称与分数区间（由 groupConfig 推导，其他组别同法复用）
  // ============================================================
  const openingCardBase = groups[0].label.replace(/[组级]$/, "");
  const openingCardName = `${openingCardBase}级`;
  const openingScoreRange = /分$/.test(groups[0].scoreRange)
    ? groups[0].scoreRange
    : `${groups[0].scoreRange}分`;
  // ============================================================

  // ============================================================
  // 📦 补充包打开动画：UI 容器下坠 / 回归
  // ============================================================
  let uiDropY = 0;
  for (const f of packFrameData) {
    if (!f) continue;
    const returnDuration = PACK_OPEN_TIMING[f.level].returnDurationFrames;
    if (frame >= f.packStartFrame && frame < f.returnFrame) {
      const dropProgress = interpolate(
        frame,
        [f.packStartFrame, f.packStartFrame + UI_DROP_DURATION_FRAMES],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.in(Easing.cubic),
        }
      );
      uiDropY = Math.max(uiDropY, dropProgress * UI_DROP_DISTANCE);
    } else if (
      frame >= f.returnFrame &&
      frame < f.returnFrame + returnDuration
    ) {
      const returnProgress = interpolate(
        frame,
        [f.returnFrame, f.returnFrame + returnDuration],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        }
      );
      uiDropY = Math.max(uiDropY, (1 - returnProgress) * UI_DROP_DISTANCE);
    }
  }

  // ============================================================
  // 💬 JIMBO 说话：音效播放列表构建（语音独立，不受文字清理影响）
  // ============================================================
  const voicePlaybacks: { triggerFrame: number; src: string; playbackRate: number }[] = [];
  let previousVoiceNumber = 0;

  JIMBO_LINES.forEach((line, lineIdx) => {
    if (line.isTitle) return;
    const lineStartFrame = lineStartFrames[lineIdx];
    const segments = line.voiceSegments ?? VOICE_SEGMENTS_PER_LINE;

    const GROUP_SIZE = 5;
    const GROUP_PAUSE_FRAMES = 20;
    for (let seg = 0; seg < segments; seg++) {
      const extraPause = Math.floor(seg / GROUP_SIZE) * GROUP_PAUSE_FRAMES;
      const triggerFrame =
        lineStartFrame + seg * VOICE_SEGMENT_INTERVAL_FRAMES + extraPause + 30;

      const voiceSeed = 100 + lineIdx * 37 + seg * 53;
      let voiceNumber = Math.floor(getPseudoRandom(voiceSeed) * 11) + 1;
      if (voiceNumber === previousVoiceNumber) {
        voiceNumber = (voiceNumber % 11) + 1;
      }
      previousVoiceNumber = voiceNumber;

      const playbackRate = 1.0 + getPseudoRandom(200 + lineIdx * 7 + seg * 17) * 0.2;

      voicePlaybacks.push({
        triggerFrame,
        src: `voice${voiceNumber}.ogg`,
        playbackRate,
      });
    }
  });

  // ===== 🎰 "来赌吧！"金宝说话（4 次，间隔与此前相同：7 帧） =====
  for (let seg = 0; seg < GAMBLE_VOICE_COUNT; seg++) {
    const triggerFrame =
      gambleTextPopFrame +
      GAMBLE_VOICE_DELAY_FRAMES +
      seg * VOICE_SEGMENT_INTERVAL_FRAMES;

    const voiceSeed = 900 + seg * 53;
    let voiceNumber = Math.floor(getPseudoRandom(voiceSeed) * 11) + 1;
    if (voiceNumber === previousVoiceNumber) {
      voiceNumber = (voiceNumber % 11) + 1;
    }
    previousVoiceNumber = voiceNumber;

    const playbackRate = 1.0 + getPseudoRandom(1000 + seg * 17) * 0.2;

    voicePlaybacks.push({
      triggerFrame,
      src: `voice${voiceNumber}.ogg`,
      playbackRate,
    });
  }

  // ============================================================
  // 💬 计算当前所有活跃音效叠加的 juice 抖动
  // ============================================================
  let totalJuiceRotRad = 0;
  let totalJuiceScaleAmt = 0;

  for (let segIdx = 0; segIdx < voicePlaybacks.length; segIdx++) {
    const triggerFrame = voicePlaybacks[segIdx].triggerFrame;
    const local = frame - triggerFrame;
    if (local >= 0 && local < TEXT_JUICE_DURATION_FRAMES) {
      const decay = Math.exp(-0.16 * local);
      const rotSign = getPseudoRandom(500 + segIdx * 13) > 0.5 ? 1 : -1;
      const rotAmt = rotSign * 0.16 * decay * (0.7 + getPseudoRandom(600 + segIdx * 17) * 0.6);
      const scaleAmt = 0.11 * decay * (0.7 + getPseudoRandom(700 + segIdx * 19) * 0.6);

      totalJuiceRotRad += rotAmt;
      totalJuiceScaleAmt += scaleAmt;
    }
  }

  totalJuiceScaleAmt = Math.max(-0.25, Math.min(0.35, totalJuiceScaleAmt));
  const juiceRotateDeg = totalJuiceRotRad * (180 / Math.PI);
  const juiceScaleExtra = 1 + totalJuiceScaleAmt;

  // ============================================================
  // 从时间面板取参并转换为帧
  // ============================================================
  const S = {
    cardPopStart: Math.round(INTRO_TIMING_CONFIG.cardPopStart * fps),
    cardPopDuration: Math.round(INTRO_TIMING_CONFIG.cardPopDuration * fps),
    splashBuildupStart: Math.round(INTRO_TIMING_CONFIG.splashBuildupStart * fps),
    flashStart: Math.round(INTRO_TIMING_CONFIG.flashStart * fps),
    flashExpandDuration: Math.round(INTRO_TIMING_CONFIG.flashExpandDuration * fps),
    flashHoldDuration: Math.round(INTRO_TIMING_CONFIG.flashHoldDuration * fps),
    flashFadeDuration: Math.round(INTRO_TIMING_CONFIG.flashFadeDuration * fps),
    bgmStart: Math.round(INTRO_TIMING_CONFIG.bgmStart * fps),
    introAudioFadeOutDuration: Math.round(
      INTRO_AUDIO_CONFIG.fadeOutDurationSeconds * fps
    ),
  };

  const flashFullEnd = S.flashStart + S.flashExpandDuration;
  const flashHoldEnd = flashFullEnd + S.flashHoldDuration;
  const flashFadeEnd = flashHoldEnd + S.flashFadeDuration;

  const introAudioFadeOutEnd = S.flashStart + S.introAudioFadeOutDuration;

  // ===== 组时间轴 =====
  // groupConfig 已输出"全局绝对帧"（Ta0 吸附 + 节拍网格 + 每组偏移），
  // 此处不再加任何平移偏移。
  // ===== 确定当前组 =====
  let currentGroupIndex = 0;
  for (let i = groups.length - 1; i >= 0; i--) {
    if (frame >= groupStartFrames[i]) {
      currentGroupIndex = i;
      break;
    }
  }
  const currentGroup = groups[currentGroupIndex];
  const groupLocalFrame = frame - groupStartFrames[currentGroupIndex];

  // 开包组（C/B/A/F）用开包动画取代旧的组过渡动画；S 组仍走标准过渡
  const isTransition =
    currentGroupIndex > 0 &&
    !isPackIntroGroup(currentGroup.level) &&
    groupLocalFrame < GROUP_TRANSITION_DURATION;

  // ===== 背景颜色过渡 =====
  // D 组开始前：使用独立开场背景参数（INTRO_BACKGROUND_COLORS）。
  // 开包组切换用"上一组→本组"指数过渡（与开场切 D 组相同）。
  // 开包组的组切换帧在包飞向中心之前，因此包飞向中心前仍保持上一组配色，
  // 避免提前跳色。
  let bgColors: typeof currentGroup.colors;
  if (frame < packStartFrame) {
    bgColors = { ...INTRO_BACKGROUND_COLORS, accent: groups[0].colors.accent };
  } else {
    let baseGroupIndex = currentGroupIndex;
    for (let gi = 1; gi <= 4; gi++) {
      const f = packFrameData[gi];
      if (f && frame >= groupStartFrames[gi] && frame < f.packStartFrame) {
        baseGroupIndex = gi - 1;
      }
    }
    bgColors = groups[baseGroupIndex].colors;
  }

  // D 组开包：从 INTRO 配色平滑过渡到 D 组配色（切换点 = 包飞向屏幕中心）
  if (frame >= packStartFrame) {
    const tSeconds = (frame - packStartFrame) / fps;
    const introWeight = Math.exp(-tSeconds / BGM_TRANSITION_TAU_SECONDS);
    if (introWeight > 0.0001) {
      bgColors = {
        c1: lerpColor(bgColors.c1, INTRO_BACKGROUND_COLORS.c1, introWeight),
        c2: lerpColor(bgColors.c2, INTRO_BACKGROUND_COLORS.c2, introWeight),
        c3: lerpColor(bgColors.c3, INTRO_BACKGROUND_COLORS.c3, introWeight),
        spin: lerp(bgColors.spin, INTRO_BACKGROUND_COLORS.spin, introWeight),
        spinSpeed: lerp(bgColors.spinSpeed, INTRO_BACKGROUND_COLORS.spinSpeed, introWeight),
        accent: bgColors.accent,
      };
    }
  }

  // C/B/A/F 开包组：包飞向中心时从上一组配色平滑过渡到本组配色
  for (let gi = 1; gi <= 4; gi++) {
    const f = packFrameData[gi];
    if (!f) continue;
    if (frame >= f.packStartFrame) {
      const tSeconds = (frame - f.packStartFrame) / fps;
      const prevWeight = Math.exp(-tSeconds / BGM_TRANSITION_TAU_SECONDS);
      if (prevWeight > 0.0001) {
        const prevColors = groups[gi - 1].colors;
        bgColors = {
          c1: lerpColor(bgColors.c1, prevColors.c1, prevWeight),
          c2: lerpColor(bgColors.c2, prevColors.c2, prevWeight),
          c3: lerpColor(bgColors.c3, prevColors.c3, prevWeight),
          spin: lerp(bgColors.spin, prevColors.spin, prevWeight),
          spinSpeed: lerp(bgColors.spinSpeed, prevColors.spinSpeed, prevWeight),
          accent: bgColors.accent,
        };
      }
    }
  }

  // S 组：背景切换与 BGM 同步推迟到 S BGM 起点（S_TA0_FRAME），
  // 之前保持 F 组配色（接管后由 SSequence 在 S_TA0 帧做指数渐变）。
  if (currentGroupIndex === 5) {
    bgColors = groups[4].colors;
  }

  // 组切换线性过渡（仅 S 组等无开包动画的组使用；开包组由上面的指数过渡接管）
  // 🐛 F→S 不走这里的提前渐变：S 组背景由 SSequence 接管后自行控制
  //    （原逻辑在 F 末卡阶段就提前把背景渐变成 S 配色 → "先切背景、再弹 S 包"）
  const nextGroupIndex = currentGroupIndex + 1;
  if (
    nextGroupIndex < groups.length &&
    !packFrameData[nextGroupIndex] &&
    groups[nextGroupIndex].level !== "S"
  ) {
    const nextStart = groupStartFrames[nextGroupIndex];
    const fadeStart = nextStart - BACKGROUND_TRANSITION_DURATION;
    if (frame >= fadeStart) {
      const tRaw = Math.min(
        1,
        (frame - fadeStart) / BACKGROUND_TRANSITION_DURATION
      );
      const t = easeInOutCubic(tRaw);
      const nextColors = groups[nextGroupIndex].colors;
      bgColors = {
        c1: lerpColor(currentGroup.colors.c1, nextColors.c1, t),
        c2: lerpColor(currentGroup.colors.c2, nextColors.c2, t),
        c3: lerpColor(currentGroup.colors.c3, nextColors.c3, t),
        spin: lerp(currentGroup.colors.spin, nextColors.spin, t),
        spinSpeed: lerp(currentGroup.colors.spinSpeed, nextColors.spinSpeed, t),
        accent: t < 0.5 ? currentGroup.colors.accent : nextColors.accent,
      };
    }
  }

  // ===== 当前展示的小丑 =====
  const groupStarts = groupJokerStartFrames[currentGroupIndex];
  let currentJokerIndex = -1;

  if (frame < groupStartFrames[0]) {
    currentJokerIndex = 0;
  } else if (!isTransition) {
    for (let i = 0; i < groupStarts.length; i++) {
      if (frame >= groupStarts[i]) {
        currentJokerIndex = i;
      }
    }
    // 组首卡出现前的开包阶段：用首卡数据占位（面板实际内容由阶段判断接管）
    if (currentJokerIndex === -1) currentJokerIndex = 0;
  }

  const prevJokerIndex = currentJokerIndex > 0 ? currentJokerIndex - 1 : -1;
  const oldJoker =
    prevJokerIndex >= 0 ? currentGroup.jokers[prevJokerIndex] : null;
  const exampleJoker =
    currentJokerIndex >= 0 ? currentGroup.jokers[currentJokerIndex] : null;

  // ===== 切换动画 =====
  const isSwitching =
    currentJokerIndex > 0 &&
    frame - groupStarts[currentJokerIndex] < SWITCH_ANIMATION_DURATION;
  const switchProgress = isSwitching
    ? (frame - groupStarts[currentJokerIndex]) / SWITCH_ANIMATION_DURATION
    : 0;

  const flyTranslateX = Math.cos(FLY_ANGLE) * FLY_DISTANCE * switchProgress;
  const flyTranslateY = Math.sin(FLY_ANGLE) * FLY_DISTANCE * switchProgress;
  const flyRotate = 18 * switchProgress;
  const flyingTransform = `translate(${flyTranslateX}px, ${flyTranslateY}px) rotate(${flyRotate}deg)`;

  // ===== 🎴 抬起动画（仅 'lift' 模式组触发；'direct' 组 liftPixels 恒为 0） =====
  const currentLiftStart =
    currentJokerIndex >= 0
      ? groupLiftStartFrames[currentGroupIndex]?.[currentJokerIndex]
      : null;
  const liftPixels =
    currentLiftStart != null && !isTransition
      ? interpolate(
          frame,
          [currentLiftStart, currentLiftStart + LIFT_ANIMATION_DURATION_FRAMES],
          [0, LIFT_PIXELS],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }
        )
      : 0;

  // 旧卡飞出：lift 模式组继承抬起高度；direct 模式组从原位飞出
  const oldLiftPixels = groupUsesLift[currentGroupIndex] ? LIFT_PIXELS : 0;

  // ===== 雷达数据 =====
  const radarData = exampleJoker ? jokerRadarMap[exampleJoker.id] : undefined;
  const finalStats = radarData?.stats ?? exampleJoker?.stats ?? [];
  const finalBosses = radarData?.bosses ?? exampleJoker?.bosses ?? [];
  const finalScore = radarData?.score ?? exampleJoker?.score ?? 0;
  const finalExtraScore = radarData?.extraScore ?? 0;

  // ===== 布局适应 =====
  const getDescriptionTotalLength = (desc: any[]): number => {
    let total = 0;
    desc.forEach((seg) => {
      if (seg?.text) total += seg.text.length;
    });
    return total;
  };
  const descLen = exampleJoker
    ? getDescriptionTotalLength(exampleJoker.description)
    : 0;
  const cardFlex =
    descLen > 80 ? 1.4 : descLen > 40 ? 1.34 : descLen > 34 ? 1.3 : 1.2;
  const bossFlex = Math.max(0.5, 2 - cardFlex);

  const FOREGROUND_SCALE = 1.15;
  const RIGHT_CONTENT_BRIGHTNESS = 1;

  // ===== 整体漂浮 =====
  const overallFloatX = 0.24 * Math.sin(0.36 * time + 0.5);
  const overallFloatY = 0.2 * Math.sin(0.54 * time + 1.2);
  const overallFloatR = 0.0 * Math.sin(0.66 * time + 2.0);
  const floatPixelX = overallFloatX * 30;
  const floatPixelY = overallFloatY * 30;
  const floatRotation = overallFloatR;

  // ===== 触发帧去重工具 =====
  const uniqueSortedFrames = (arr: number[]) =>
    Array.from(
      new Set(arr.filter((f) => Number.isFinite(f) && f > 0 && f < durationInFrames))
    ).sort((a, b) => a - b);

  // ===== 震动触发帧（小丑切换 + 补充包切换 + D 组首卡切换） =====
  const shakeTriggerFrames = uniqueSortedFrames([
    boosterSwapFrame,
    firstJokerFrame,
    ...jokerSwitchFrames,
    // C/B/A/F：补充包出现（末卡飞出）+ 首张小丑切换
    ...packFrameData.flatMap((f) =>
      f && f.level !== "D" ? [f.swapFrame, f.firstJokerFrame] : []
    ),
  ]);
  const allShakeTriggerFrames = uniqueSortedFrames([
    ...shakeTriggerFrames,
    ...lineStartFrames,
    radarPopFrame,
    avgRevealFrame,
    gambleTextPopFrame,
    // returnFrame 不再走 14px 的 LINE_POP_SHAKE：
    // 单独使用与 880 帧 UI 弹出完全一致的 UI_POP_SHAKE 强震动（见下方 clamp 之后）
  ]);

  let shakeX = 0;
  let shakeY = 0;
  for (const triggerFrame of allShakeTriggerFrames) {
    const localFrame = frame - triggerFrame;
    if (localFrame >= 0 && localFrame < LINE_POP_SHAKE_DURATION_FRAMES) {
      const t = localFrame;
      const decay = Math.exp(-LINE_POP_SHAKE_DAMPING * t);
      shakeX += LINE_POP_SHAKE_AMPLITUDE * Math.sin(t * LINE_POP_SHAKE_FREQ_X) * decay;
      shakeY += LINE_POP_SHAKE_AMPLITUDE * Math.sin(t * LINE_POP_SHAKE_FREQ_Y + LINE_POP_SHAKE_PHASE_Y) * decay;
    }
  }
   shakeX = Math.max(-LINE_POP_SHAKE_AMPLITUDE * 1.5, Math.min(LINE_POP_SHAKE_AMPLITUDE * 1.5, shakeX));
  shakeY = Math.max(-LINE_POP_SHAKE_AMPLITUDE * 1.5, Math.min(LINE_POP_SHAKE_AMPLITUDE * 1.5, shakeY));

  // ===== 📦 开包后 UI 回归强震动：与 880 帧 UI 弹出（"小丑牌金强度雷达图"出现前）完全对齐 =====
  // 对齐基准 UI_POP_SHAKE：振幅 40px、持续 30 帧、阻尼 0.16、频率 1.4、X 分量 10%。
  // ⚠️ 必须放在上面 clamp 之后叠加：
  //    clamp 上限按 LINE_POP_SHAKE(14px)×1.5 = ±21px 计算，
  //    若放在 clamp 前会被截断——这正是之前"弹出效果弱很多"的主要原因。
  for (const f of packFrameData) {
    if (!f) continue;
    const uiReturnShakeLocal = frame - f.returnFrame;
    if (
      uiReturnShakeLocal >= 0 &&
      uiReturnShakeLocal < UI_POP_SHAKE_DURATION_FRAMES
    ) {
      const decay = Math.exp(-UI_POP_SHAKE_DAMPING * uiReturnShakeLocal);
      shakeY +=
        UI_POP_SHAKE_AMPLITUDE *
        Math.sin(uiReturnShakeLocal * UI_POP_SHAKE_FREQ) *
        decay;
      shakeX +=
        UI_POP_SHAKE_AMPLITUDE *
        0.1 *
        Math.sin(uiReturnShakeLocal * UI_POP_SHAKE_FREQ * 1.3 + 0.5) *
        decay;
    }
  }

  const finalTransform = `translate(${floatPixelX + shakeX}px, ${floatPixelY + shakeY}px) rotate(${floatRotation}rad) scale(${FOREGROUND_SCALE})`;
  // ===== 💥 爆开全屏震动（连背景一起震，触发点 = burstFrame） =====
  let explosionShakeX = 0;
  let explosionShakeY = 0;
  for (const f of packFrameData) {
    if (!f) continue;
    const explosionLocal = frame - f.burstFrame;
    if (explosionLocal >= 0 && explosionLocal < EXPLOSION_SHAKE_DURATION_FRAMES) {
      const decay = Math.exp(-0.2 * explosionLocal);
      explosionShakeX += EXPLOSION_SHAKE_AMPLITUDE * Math.sin(explosionLocal * 1.7) * decay;
      explosionShakeY += EXPLOSION_SHAKE_AMPLITUDE * Math.sin(explosionLocal * 2.1 + 0.8) * decay;
    }
  }

  // ===== 渐暗 =====
  const dimDurationFrames = 1.5 * fps;
  const dimMinBrightness = 0.85;
  let dimBrightness = 1.0;
  if (exampleJoker) {
    const allSwitchFramesForDim = uniqueSortedFrames([
      boosterSwapFrame,
      firstJokerFrame,
      ...jokerSwitchFrames,
      ...packFrameData.flatMap((f) =>
        f && f.level !== "D" ? [f.swapFrame, f.firstJokerFrame] : []
      ),
    ]);
    const nextSwitchFrame = allSwitchFramesForDim.find((f) => f > frame);
    if (nextSwitchFrame !== undefined) {
      const framesUntilNextSwitch = nextSwitchFrame - frame;
      if (framesUntilNextSwitch <= dimDurationFrames) {
        const progress = 1 - framesUntilNextSwitch / dimDurationFrames;
        dimBrightness = 1.0 - (1.0 - dimMinBrightness) * progress;
      }
    }
  }

  // ===== 辉光（原有，基于切换触发帧） =====
  const glowDuration = 3;
  let glowIntensity = 0;
  for (const tf of shakeTriggerFrames) {
    const local = frame - tf;
    if (local >= 0 && local < glowDuration) {
      glowIntensity = Math.sin((local / glowDuration) * Math.PI);
      break;
    }
  }
  const glowDropShadow =
    glowIntensity > 0
      ? `drop-shadow(0 0 ${20 * glowIntensity}px rgba(255,255,240,${0.9 * glowIntensity}))`
      : undefined;

  // ===== 大 UI 框容器闪光 =====
  // UI 回归（开场卡回角落）复用雷达图弹出参数 → returnFrame 加入容器闪光触发帧
  const bigUiFlashFrames = uniqueSortedFrames([
    ...shakeTriggerFrames,
    titlePopFrame,
    radarPopFrame,
    avgRevealFrame,
    gambleTextPopFrame,
    returnFrame,
    // C/B/A/F：UI 回归时的容器闪光
    ...packFrameData.flatMap((f) =>
      f && f.level !== "D" ? [f.returnFrame] : []
    ),
  ]);
  let bigUiFlashIntensity = 0;
  for (const tf of bigUiFlashFrames) {
    const local = frame - tf;
    if (local >= 0 && local < BIG_UI_FLASH_DURATION_FRAMES) {
      const progress = local / BIG_UI_FLASH_DURATION_FRAMES;
      bigUiFlashIntensity = Math.max(bigUiFlashIntensity, Math.sin(progress * Math.PI));
    }
  }
  const baseBoxShadow = "0px 11px 2px rgba(0,0,0,0.65)";
  const bigUiBoxShadow = bigUiFlashIntensity > 0
    ? `${baseBoxShadow}, 0 0 ${BIG_UI_FLASH_MAX_BLUR * bigUiFlashIntensity}px ${BIG_UI_FLASH_COLOR}`
    : baseBoxShadow;

  // ===== 霓虹颜色 =====
  const darkR = 0.6 + 0.2 * Math.sin(time * 1.5);
  const darkB = 0.6 + 0.2 * (1 - Math.sin(time * 1.5));
  const darkG = Math.min(darkB, darkR);
  const darkNeonColor = `rgb(${Math.round(darkR * 255)},${Math.round(darkG * 255)},${Math.round(darkB * 255)})`;
  const neonR = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5 + 0))) * 255);
  const neonG = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5 + 6))) * 255);
  const neonB = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5 + 3))) * 255);
  const neonColor = `rgb(${neonR},${neonG},${neonB})`;

  // ===== 组切换 UI 动画 =====
  const uiY = isTransition
    ? interpolate(
        groupLocalFrame,
        [0, GROUP_TRANSITION_DURATION / 2, GROUP_TRANSITION_DURATION],
        [0, 600, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  const uiOpacity = isTransition
    ? interpolate(
        groupLocalFrame,
        [
          0,
          GROUP_TRANSITION_DURATION * 0.2,
          GROUP_TRANSITION_DURATION * 0.7,
          GROUP_TRANSITION_DURATION,
        ],
        [1, 0, 0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 1;

  const groupTitleScale = isTransition
    ? interpolate(
        groupLocalFrame,
        [
          0,
          GROUP_TRANSITION_DURATION * 0.4,
          GROUP_TRANSITION_DURATION * 0.6,
          GROUP_TRANSITION_DURATION,
        ],
        [0.6, 1.1, 1, 0.8],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 1;

  const groupTitleOpacity = isTransition
    ? interpolate(
        groupLocalFrame,
        [
          0,
          GROUP_TRANSITION_DURATION * 0.3,
          GROUP_TRANSITION_DURATION * 0.45,
          GROUP_TRANSITION_DURATION * 0.55,
          GROUP_TRANSITION_DURATION,
        ],
        [0, 1, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      )
    : 0;

  // ===== 切换音效序列（含 D 组首卡切换帧，去重） =====
  const audioDurationFrames = Math.ceil(AUDIO_DURATION_SECONDS * fps);
  const switchAudioSequences = uniqueSortedFrames([
    firstJokerFrame,
    ...jokerSwitchFrames,
    ...packFrameData.flatMap((f) =>
      f && f.level !== "D" ? [f.firstJokerFrame] : []
    ),
  ]).map((f) => (
    <Sequence key={`switch-${f}`} from={f} durationInFrames={audioDurationFrames}>
      <Audio src={staticFile("cardFan2.ogg")} volume={SWITCH_SFX_VOLUME} />
    </Sequence>
  ));

  // ===== 📦 补充包切换音效（与 direct 切卡一致；所有开包组共用） =====
  const packSwapAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`pack-swap-${f.level}`}
        from={f.swapFrame}
        durationInFrames={audioDurationFrames}
      >
        <Audio src={staticFile("cardFan2.ogg")} volume={BOOSTER_SWAP_SFX_VOLUME} />
      </Sequence>
    ));

  // ===== 📦 补充包打开动画音效（原版 explode / start_materialize 接线，每组一套） =====
  const packFlyWhooshSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`pack-fly-whoosh-${f.level}`}
        from={f.packStartFrame}
        durationInFrames={Math.round(0.7 * fps)}
      >
        <Audio src={staticFile("whoosh1.ogg")} volume={PACK_FLY_WHOOSH_VOLUME} />
      </Sequence>
    ));

  // 蓄力开始：原版 play_sound('explosion_buildup1')
  const packBuildupAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`pack-buildup-${f.level}`}
        from={f.dissolveFrame}
        durationInFrames={Math.round(2.5 * fps)}
      >
        <Audio src={staticFile("explosion_buildup1.ogg")} volume={PACK_BUILDUP_VOLUME} />
      </Sequence>
    ));

  // 爆开瞬间：原版 play_sound('explosion_release1')
  const packReleaseAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`pack-release-${f.level}`}
        from={f.burstFrame}
        durationInFrames={Math.round(1.5 * fps)}
      >
        <Audio src={staticFile("explosion_release1.ogg")} volume={PACK_EXPLOSION_VOLUME} />
      </Sequence>
    ));

  const openingPopAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`opening-pop-${f.level}`}
        from={f.openingPopFrame}
        durationInFrames={audioDurationFrames}
      >
        <Audio src={staticFile("cardFan2.ogg")} volume={OPENING_POP_SFX_VOLUME} />
      </Sequence>
    ));

  // 开场牌实体化：原版 whoosh1 + crumple（确定性选一个）
  const materializeWhooshAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`materialize-whoosh-${f.level}`}
        from={f.openingPopFrame}
        durationInFrames={Math.round(0.5 * fps)}
      >
        <Audio
          src={staticFile("whoosh1.ogg")}
          volume={MATERIALIZE_WHOOSH_VOLUME}
          playbackRate={0.65}
        />
      </Sequence>
    ));

  const materializeCrumpleAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`materialize-crumple-${f.level}`}
        from={f.openingPopFrame}
        durationInFrames={Math.round(0.5 * fps)}
      >
        <Audio
          src={staticFile(`crumple${getCrumpleIndex(f.level)}.ogg`)}
          volume={MATERIALIZE_CRUMPLE_VOLUME}
          playbackRate={1.3}
        />
      </Sequence>
    ));

  // UI 回归音效：与 880 帧 UI 弹出流程的落定音效同款（cardFan2）。
  // 音量提升到 0.7 以匹配 40px 强震动；原 0.5 配合 14px 弱震动，听感明显偏弱。
  const UI_RETURN_SFX_VOLUME = 0.7;
  const packUiReturnAudioSequences = packFrameData
    .filter((f): f is PackFrame => f !== null)
    .map((f) => (
      <Sequence
        key={`ui-return-${f.level}`}
        from={f.returnFrame}
        durationInFrames={LINE_POP_AUDIO_DURATION_FRAMES}
      >
        <Audio src={staticFile("cardFan2.ogg")} volume={UI_RETURN_SFX_VOLUME} />
      </Sequence>
    ));

  // ===== 🎴 抬起音效序列（仅 'lift' 模式组的抬起帧播放，响度 = 切换音效 × 0.7） =====
  const liftAudioSequences = groupLiftStartFrames
    .flatMap((frames) => frames)
    .filter((f): f is number => f !== null && f > 0 && f < durationInFrames)
    .map((f) => (
      <Sequence key={`lift-${f}`} from={f} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile("cardFan2.ogg")} volume={LIFT_SFX_VOLUME} />
      </Sequence>
    ));

  // ===== 每行弹出音效序列（复用切换音效） =====
  const linePopAudioSequences = lineStartFrames.map((f) => (
    <Sequence
      key={`line-pop-${f}`}
      from={f}
      durationInFrames={LINE_POP_AUDIO_DURATION_FRAMES}
    >
      <Audio src={staticFile("cardFan2.ogg")} volume={LINE_POP_AUDIO_VOLUME} />
    </Sequence>
  ));

  // ===== 雷达图弹出音效序列 =====
  const radarPopAudioSequence = (
    <Sequence
      key={`radar-pop-${radarPopFrame}`}
      from={radarPopFrame}
      durationInFrames={LINE_POP_AUDIO_DURATION_FRAMES}
    >
      <Audio src={staticFile("cardFan2.ogg")} volume={LINE_POP_AUDIO_VOLUME} />
    </Sequence>
  );

  // ===== 红色虚线平均值弹出音效序列 =====
  const avgRevealAudioSequence = (
    <Sequence
      key={`avg-reveal-${avgRevealFrame}`}
      from={avgRevealFrame}
      durationInFrames={LINE_POP_AUDIO_DURATION_FRAMES}
    >
      <Audio src={staticFile("cardFan2.ogg")} volume={LINE_POP_AUDIO_VOLUME} />
    </Sequence>
  );

  // ===== 右侧三行说明文字弹出音效序列（与占位雷达模块弹出一致） =====
  const extraLinesAudioSequences = extraLinesRevealFrames.map((f) => (
    <Sequence
      key={`extra-line-sfx-${f}`}
      from={f}
      durationInFrames={audioDurationFrames}
    >
      <Audio src={staticFile("cardFan2.ogg")} volume={0.4} />
    </Sequence>
  ));

  // ===== 开场音效统一淡出函数 =====
  const getIntroAudioVolume = (globalFrame: number, baseVolume: number) => {
    if (globalFrame < S.flashStart) return baseVolume;
    const fadeProgress = (globalFrame - S.flashStart) / S.introAudioFadeOutDuration;
    if (fadeProgress >= 1) return 0;
    const eased = 1 - Math.pow(1 - fadeProgress, 2);
    return baseVolume * (1 - eased);
  };

  const splashBuildupEndFrame = introAudioFadeOutEnd + Math.round(1 * fps);
  const popAudioEndFrame = introAudioFadeOutEnd;

  // =============================================================
  // 🔊 BGM 平滑过渡实现
  // =============================================================
  type BgmEvent = {
    frame: number;
    fromVolume: number;
    toVolume: number;
  };

  const bgmEvents: Record<string, BgmEvent[]> = {};

  // S 组专属 BGM 优先于变奏 BGM
  const getGroupBgm = (g: { bgmVariation?: string; bgmSpecial?: string }): string | undefined =>
    g.bgmSpecial ?? g.bgmVariation;

  // 🎵 BGM 切换点：D 组在"包飞向屏幕中心"时切换（已确认）
  const bgmSwitch0 = packStartFrame;

  const originalBgmFile = groups[0].bgmOriginal;
  if (originalBgmFile) {
    bgmEvents[originalBgmFile] = [
      {
        frame: bgmSwitch0,
        fromVolume: 1,
        toVolume: 0,
      },
    ];
  }

  const firstVariationFile = getGroupBgm(groups[0]);
  if (firstVariationFile) {
    bgmEvents[firstVariationFile] = [
      {
        frame: bgmSwitch0,
        fromVolume: 0,
        toVolume: 1,
      },
    ];
  }

  for (let gi = 1; gi < groups.length; gi++) {
    const prevGroup = groups[gi - 1];
    const currGroup = groups[gi];
    // 开包组：包飞向屏幕中心时切 BGM（与开场切 D 组一致）；S 组沿用组切换帧
    const packF = packFrameData[gi];
    const switchFrame = packF ? packF.packStartFrame : groupStartFrames[gi];

    const prevFile = getGroupBgm(prevGroup);
    if (prevFile) {
      bgmEvents[prevFile] = bgmEvents[prevFile] ?? [];
      bgmEvents[prevFile].push({
        frame: switchFrame,
        fromVolume: 1,
        toVolume: 0,
      });
    }

    const currFile = getGroupBgm(currGroup);
    if (currFile) {
      bgmEvents[currFile] = bgmEvents[currFile] ?? [];
      bgmEvents[currFile].push({
        frame: switchFrame,
        fromVolume: 0,
        toVolume: 1,
      });
    }
  }

  Object.values(bgmEvents).forEach((events) => {
    events.sort((a, b) => a.frame - b.frame);
  });

  const getSmoothBgmVolume = (file: string, currentFrame: number): number => {
    const events = bgmEvents[file] ?? [];

    let lastEvent: BgmEvent | null = null;
    for (const ev of events) {
      if (ev.frame <= currentFrame) {
        lastEvent = ev;
      } else {
        break;
      }
    }

    if (lastEvent) {
      const tSeconds = (currentFrame - lastEvent.frame) / fps;
      const volume =
        lastEvent.toVolume +
        (lastEvent.fromVolume - lastEvent.toVolume) *
          Math.exp(-tSeconds / BGM_TRANSITION_TAU_SECONDS);
      return volume;
    } else {
      if (file === originalBgmFile) {
        return currentFrame >= S.bgmStart &&
          currentFrame < bgmSwitch0
          ? 1
          : 0;
      } else {
        return 0;
      }
    }
  };

  // ===== 🎵 BGM 响度增强 =====
  const BGM_BOOST_PEAK = 1.5;
  const BGM_BOOST_DURATION_SECONDS = 1;
  const bgmBoostStartFrame = flashFadeEnd;
  const bgmBoostEndFrame = bgmBoostStartFrame + Math.round(BGM_BOOST_DURATION_SECONDS * fps);
  const bgmBoostFactor = interpolate(
    frame,
    [bgmBoostStartFrame, bgmBoostEndFrame],
    [BGM_BOOST_PEAK, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const bgmAudioElements: React.ReactNode[] = [];

  if (originalBgmFile) {
    bgmAudioElements.push(
      <Audio
        key={`bgm-original-${originalBgmFile}`}
        src={staticFile(originalBgmFile)}
        loop
        volume={getSmoothBgmVolume(originalBgmFile, frame) * bgmBoostFactor}
      />
    );
  }

  const variationFiles = groups
    .map((g) => getGroupBgm(g))
    .filter((file): file is string => typeof file === "string" && file.length > 0);

  const uniqueVariationFiles = Array.from(new Set(variationFiles));

  uniqueVariationFiles.forEach((file) => {
    bgmAudioElements.push(
      <Audio
        key={`bgm-var-${file}`}
        src={staticFile(file)}
        loop
        volume={getSmoothBgmVolume(file, frame) * bgmBoostFactor}
      />
    );
  });

  // ===== 开场小丑卡片动画 =====
  const splashJoker = groups
    .flatMap((g) => g.jokers)
    .find((j) => j.id === "j_joker");

  const cardPopProgress = interpolate(
    frame,
    [S.cardPopStart, S.cardPopStart + S.cardPopDuration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    }
  );

  const cardPopTranslateY = interpolate(cardPopProgress, [0, 1], [600, 0]);
  const cardPopScale = interpolate(cardPopProgress, [0, 1], [0.5, 1]);

  const timeSinceCardLand = Math.max(
    0,
    frame - (S.cardPopStart + S.cardPopDuration)
  );
  const landingSwing =
    Math.sin(timeSinceCardLand * 0.8) * Math.exp(-timeSinceCardLand * 0.06) * 8;
  const naturalFloatY = Math.sin(time * 1.2) * 8;
  const naturalFloatRot = Math.sin(time * 0.7) * 1.5;

  const currentNaturalFloatY = naturalFloatY * floatSettled;
  const currentNaturalFloatRot = naturalFloatRot * floatSettled;
  const currentLandingSwing = landingSwing * floatSettled;

  const mainContentStart = groupStartFrames[0];
  // JIMBO 显示到飞出动画结束，之后露出下方补充包卡牌 D
  const showSplashJoker = frame < boosterFlyEndFrame;

  // ===== 📦 补充包飞出动画（与 direct 切卡完全同款参数） =====
  const boosterFlyProgress = interpolate(
    frame,
    [boosterSwapFrame, boosterFlyEndFrame],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const boosterFlyX = Math.cos(FLY_ANGLE) * FLY_DISTANCE * boosterFlyProgress;
  const boosterFlyY = Math.sin(FLY_ANGLE) * FLY_DISTANCE * boosterFlyProgress;
  const boosterFlyRotate = 18 * boosterFlyProgress;
  const boosterFlyTransform = `translate(${boosterFlyX}px, ${boosterFlyY}px) rotate(${boosterFlyRotate}deg)`;

  // ===== 💬 文字显示条件：从标题弹出到雷达图弹出前 =====
  const showIntroText =
    frame >= lineStartFrames[0] &&
    frame < radarPopFrame;

  // ===== 雷达图显示条件：从雷达图弹出帧开始 =====
  const showRadar = frame >= radarPopFrame;

  // ===== 🎴 C/B/A/F 开包信息阶段：补充包出现 → 本组首卡出现前 =====
  // 与 D 组开场卡信息阶段一致，但名称/介绍栏不显示文本（其余信息照常）。
  const showPackOpeningInfo =
    activePackIndex > 0 &&
    frame < packFrameData[activePackIndex]!.firstJokerFrame;

  // C/B/A/F：开场卡已弹回右上角（UI 回归后）。
  // 此时与 D 组一致显示本组名称与分数区间；开包动画期间名称/介绍栏保持空白。
  const packOpeningInCorner =
    showPackOpeningInfo &&
    frame >= packFrameData[activePackIndex]!.returnFrame;

  // 当前开包阶段的名称/分数区间（D 用固定值；开包组用本组 label/scoreRange）
  const packOpeningName =
    showPackOpeningInfo && activePackIndex > 0
      ? groups[activePackIndex].label
      : openingCardName;
  const packOpeningScoreRange =
    showPackOpeningInfo && activePackIndex > 0
      ? groups[activePackIndex].scoreRange
      : openingScoreRange;

  // ===== 主内容（右侧面板）显示条件 =====
  // ⚠️ 首张小丑必须严格等到本组首卡帧才出现：
  // 开包阶段只显示开场卡信息，开场卡飞出时才切出首张小丑——与组内切换一致。
  const showContent =
    frame >= groupJokerStartFrames[currentGroupIndex][0] &&
    !showPackOpeningInfo;

  // ===== 雷达图占位阶段（仅开场雷达弹出后，主内容开始前） =====
  const isIntroRadarPhase = showRadar && !showContent;

  // ===== 🎴 开场卡信息阶段（D）：开场卡回角落、UI 回归后 → D 组首卡出现前 =====
  const showOpeningCardInfo =
    isIntroRadarPhase && frame >= returnFrame && !showPackOpeningInfo;

  // 开场卡信息阶段（D 或 C/B/A/F 开包组）
  const isOpeningCardPhase = showOpeningCardInfo || showPackOpeningInfo;

  // 当前开场卡等级（D 用固定 ID；开包组用本组等级）
  const openingCardLevel =
    showPackOpeningInfo && activePackIndex > 0
      ? groups[activePackIndex].level
      : BOOSTER_ID;

  // ===== 雷达图占位数据（仅开场雷达弹出后，主内容开始前） =====
  const showRadarPlaceholderStats =
    isIntroRadarPhase && frame >= radarFillFrame;
  const revealedPlaceholderCount = showRadarPlaceholderStats
    ? Math.min(
        RADAR_PLACEHOLDER_STATS.length,
        Math.floor(
          (frame - radarFillFrame) /
            RADAR_PLACEHOLDER_REVEAL_INTERVAL_FRAMES
        ) + 1
      )
    : 0;

  const placeholderStatsVisible = RADAR_PLACEHOLDER_STATS.slice(
    0,
    revealedPlaceholderCount
  );
  const placeholderLabelRevealFrames: Record<string, number> = {};
  placeholderStatsVisible.forEach((stat, idx) => {
    placeholderLabelRevealFrames[stat.label] =
      radarFillFrame + idx * RADAR_PLACEHOLDER_REVEAL_INTERVAL_FRAMES;
  });
  const darkOverlayVisible = frame < flashFullEnd;

  // ===== "来赌吧！"放大动画（仅开场占位阶段）=====
  // 起始帧与全 UI 容器闪光触发帧一致（boosterSwapFrame），
  // 时长 = 容器闪光周期一半（闪光亮度最大帧），完成后保持 1.5 倍。
  const scorePopScaleBoostStartFrame = boosterSwapFrame;
  const scorePopScaleBoostDurationFrames = Math.round(
    BIG_UI_FLASH_DURATION_FRAMES / 2
  );

  // ===== 白色闪光 =====
  let flashScale = 0;
  let flashOpacity = 0;

  if (frame < S.flashStart) {
    flashScale = 0;
    flashOpacity = 0;
  } else if (frame < flashFullEnd) {
    const progress = (frame - S.flashStart) / S.flashExpandDuration;
    flashScale = interpolate(progress, [0, 1], [0, 1], {
      easing: Easing.in(Easing.cubic),
    });
    flashOpacity = 1;
  } else if (frame < flashHoldEnd) {
    flashScale = 1;
    flashOpacity = 1;
  } else if (frame < flashFadeEnd) {
    const progress = (frame - flashHoldEnd) / S.flashFadeDuration;
    flashScale = 1;
    flashOpacity = interpolate(progress, [0, 1], [1, 0], {
      easing: Easing.out(Easing.cubic),
    });
  } else {
    flashScale = 0;
    flashOpacity = 0;
  }

  const showContainers = frame >= UI_POP_START_FRAME;

  // ===== 构建背景扰动帧数组：小丑切换 + 补充包切换 + 包打开各相位 + 标题弹出 + 雷达图弹出 + 平均值弹出 + 来赌吧弹出 =====
  const bgSwitchFrames = uniqueSortedFrames([
    ...shakeTriggerFrames,
    titlePopFrame,
    radarPopFrame,
    avgRevealFrame,
    gambleTextPopFrame,
    packStartFrame,
    dissolveFrame,
    burstFrame,
    returnFrame,
    // C/B/A/F 开包各相位（swap 已在 shakeTriggerFrames 中）
    ...packFrameData.flatMap((f) =>
      f && f.level !== "D"
        ? [f.packStartFrame, f.dissolveFrame, f.burstFrame, f.returnFrame]
        : []
    ),
  ]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        filter: `brightness(${dimBrightness})`,
      }}
    >
      {/* 💥 爆开全屏震动包装层（连背景一起震） */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: `translate(${explosionShakeX}px, ${explosionShakeY}px)`,
        }}
      >
        <Background switchFrames={bgSwitchFrames} colors={bgColors} />

        <Sequence
          from={S.bgmStart}
          durationInFrames={durationInFrames - S.bgmStart}
          style={{
            translate: "185.5px 0px"
          }}
        >
          {bgmAudioElements}
        </Sequence>

        {/* ===== 开场音效 ===== */}
        <Sequence
          from={S.cardPopStart}
          durationInFrames={popAudioEndFrame - S.cardPopStart}
        >
          <Audio
            src={staticFile(INTRO_AUDIO_CONFIG.whoosh1.src)}
            volume={(audioFrame: number) => {
              const globalFrame = S.cardPopStart + audioFrame;
              return getIntroAudioVolume(globalFrame, INTRO_AUDIO_CONFIG.whoosh1.volume);
            }}
            playbackRate={INTRO_AUDIO_CONFIG.whoosh1.playbackRate}
          />
          <Audio
            src={staticFile(INTRO_AUDIO_CONFIG.introPad1.src)}
            volume={(audioFrame: number) => {
              const globalFrame = S.cardPopStart + audioFrame;
              return getIntroAudioVolume(globalFrame, INTRO_AUDIO_CONFIG.introPad1.volume);
            }}
            playbackRate={INTRO_AUDIO_CONFIG.introPad1.playbackRate}
          />
        </Sequence>

        <Sequence
          from={S.splashBuildupStart}
          durationInFrames={splashBuildupEndFrame - S.splashBuildupStart}
        >
          <Audio
            src={staticFile(INTRO_AUDIO_CONFIG.splashBuildup.src)}
            loop={INTRO_AUDIO_CONFIG.splashBuildup.loop}
            volume={(audioFrame: number) => {
              const globalFrame = S.splashBuildupStart + audioFrame;
              return getIntroAudioVolume(globalFrame, INTRO_AUDIO_CONFIG.splashBuildup.volume);
            }}
            playbackRate={INTRO_AUDIO_CONFIG.splashBuildup.playbackRate}
          />
        </Sequence>

        <Sequence from={S.flashStart} durationInFrames={Math.ceil(2 * fps)}>
          <Audio
            src={staticFile(INTRO_AUDIO_CONFIG.flashWhoosh.src)}
            volume={INTRO_AUDIO_CONFIG.flashWhoosh.volume}
            playbackRate={INTRO_AUDIO_CONFIG.flashWhoosh.playbackRate}
          />
        </Sequence>

              {switchAudioSequences}
        {packSwapAudioSequences}
        {packFlyWhooshSequences}
        {packBuildupAudioSequences}
        {packReleaseAudioSequences}
        {openingPopAudioSequences}
        {materializeWhooshAudioSequences}
        {materializeCrumpleAudioSequences}
        {packUiReturnAudioSequences}
        {liftAudioSequences}
        {linePopAudioSequences}
        {radarPopAudioSequence}
        {avgRevealAudioSequence}
        {extraLinesAudioSequences}

        {/* 💬 JIMBO 说话语音音效 */}
        {voicePlaybacks.map((vp) => (
          <Sequence
            key={vp.triggerFrame}
            from={vp.triggerFrame}
            durationInFrames={VOICE_AUDIO_DURATION_FRAMES}
          >
            <Audio src={staticFile(vp.src)} volume={JIMBO_VOICE_VOLUME} playbackRate={vp.playbackRate} />
          </Sequence>
        ))}

        {/* ===== 主内容容器 ===== */}
        {showContainers && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              transform: finalTransform,
              pointerEvents: "none",
            }}
          >
            {exampleJoker && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  transform: `translateY(${uiY}px)`,
                  opacity: uiOpacity,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: `translate(-50%, -50%) ${uiPopTransform} translateY(${uiDropY}px)`,
                    width: 1600,
                    height: 900,
                    backgroundColor: "rgba(10,10,20,0.5)",
                    borderRadius: 20,
                    border: `8px solid ${darkNeonColor}`,
                    boxShadow: bigUiBoxShadow,
                    display: "flex",
                    alignItems: "center",
                    padding: "30px",
                    boxSizing: "border-box",
                    zIndex: 5,
                  }}
                >
                  {/* 颗粒纹理 */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      pointerEvents: "none",
                      zIndex: 2,
                      opacity: 0.07,
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0' y='0' width='4' height='4' fill='%23000'/%3E%3Crect x='4' y='4' width='4' height='4' fill='%23fff'/%3E%3C/svg%3E")`,
                      backgroundSize: "8px 8px",
                      mixBlendMode: "overlay",
                    }}
                  />
                  {/* 左侧雷达图区域 */}
                  <div
                      style={{
                      flex: 3,
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      minWidth: 0,
                      // ⚠️ 4 > 右侧小容器(3)："来赌吧！"/"？？"等总分位文字浮在右侧 UI 上层
                      zIndex: 4,
                      filter: glowDropShadow,
                      position: "relative",
                    }}
                  >
                    {isOpeningCardPhase ? (
                      /* 🎴 开场卡信息阶段：六属性 "?/5"、介绍"？？？？？？"、
                         总分位置显示"？？"、不显示"全小丑平均值"文字 */
                      <RadarChart
                        stats={OPENING_RADAR_STATS}
                        size={800}
                        color={neonColor}
                        score={null}
                        showLabels={true}
                        showAvgPolygon={true}
                        showDataPolygon={false}
                        avgRevealFrame={avgRevealFrame}
                        avgFlashDurationFrames={RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES}
                        avgLabelText={null}
                        scoreColor={neonColor}
                        scorePlaceholderText="??"
                      />
                    ) : showContent ? (
                      <RadarChart
                        stats={finalStats}
                        size={800}
                        color={neonColor}
                        score={finalScore}
                        extraScore={finalExtraScore}
                        scoreColor={neonColor}
                      />
                    ) : showRadar ? (
                      <RadarChart
                        stats={placeholderStatsVisible}
                        size={800}
                        color={neonColor}
                        score={null}
                        showLabels={placeholderStatsVisible.length > 0}
                        showAvgPolygon={true}
                        showDataPolygon={false}
                        labelRevealFrames={placeholderLabelRevealFrames}
                        labelRevealFlashDurationFrames={RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES}
                        avgRevealFrame={avgRevealFrame}
                        avgFlashDurationFrames={RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES}
                        avgLabelText="全小丑平均值"
                        scoreColor={neonColor}
                        scorePopText="来赌吧！"
                        scorePopFrame={gambleTextPopFrame}
                        scorePopScaleBoostStartFrame={scorePopScaleBoostStartFrame}
                        scorePopScaleBoostDurationFrames={scorePopScaleBoostDurationFrames}
                        scorePopScaleBoostTarget={SCORE_POP_SCALE_BOOST_TARGET}
                      />
                    ) : null}
                    {/* 每个雷达占位信息出现时播放一次 cardFan2 */}
                    {placeholderStatsVisible.map((stat, idx) => {
                      const revealFrame =
                        radarFillFrame + idx * RADAR_PLACEHOLDER_REVEAL_INTERVAL_FRAMES;
                      return (
                        <Sequence
                          key={`radar-reveal-sfx-${idx}`}
                          from={revealFrame}
                          durationInFrames={audioDurationFrames}
                        >
                          <Audio src={staticFile("cardFan2.ogg")} volume={0.4} />
                        </Sequence>
                      );
                    })}
                    {/* 💬 JIMBO 说话文字层 */}
                    {showIntroText && (
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          width: "90%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "12px",
                          pointerEvents: "none",
                          zIndex: 4,
                        }}
                      >
                        {JIMBO_LINES.map((line, idx) => {
                          const lineTrigger = lineStartFrames[idx];
                          if (frame < lineTrigger) return null;

                          const lineOpacity = interpolate(
                            frame,
                            [lineTrigger, lineTrigger + 10],
                            [0, 1],
                            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                          );

                          const isTitle = line.isTitle === true;
                          const fontSize = isTitle ? TITLE_FONT_SIZE : BODY_FONT_SIZE;

                          let flashIntensity = 0;
                          const flashLocal = frame - lineTrigger;
                          if (flashLocal >= 0 && flashLocal < LINE_POP_FLASH_DURATION_FRAMES) {
                            flashIntensity = interpolate(
                              flashLocal,
                              [0, LINE_POP_FLASH_DURATION_FRAMES],
                              [1, 0],
                              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                            );
                          }

                          return (
                            <div
                              key={idx}
                              style={{
                                color: line.color,
                                fontSize,
                                fontFamily: "'PixelFont', sans-serif",
                                opacity: lineOpacity,
                                textAlign: "center",
                                letterSpacing: isTitle ? "2px" : "1px",
                                fontWeight: isTitle ? "bold" : "normal",
                                marginBottom: isTitle ? 40 : 0,
                              }}
                            >
                              {isTitle ? (
                                <TitleLightUpText
                                  text={line.text}
                                  frame={frame}
                                  fps={fps}
                                  startFrame={lineTrigger + TITLE_LIGHT_DELAY_FRAMES}
                                  perCharDuration={TITLE_LIGHT_PER_CHAR_DURATION}
                                  normalColor={line.color}
                                  litColor={TITLE_LIGHT_LIT_COLOR}
                                  litGlow={TITLE_LIGHT_LIT_GLOW}
                                  baseGlow={TITLE_LIGHT_BASE_GLOW}
                                  flashIntensity={flashIntensity}
                                  amplitude={TEXT_FLOAT_AMPLITUDE}
                                  frequency={TEXT_FLOAT_FREQ}
                                  phaseStep={TEXT_FLOAT_PHASE_STEP}
                                />
                              ) : (
                                <FloatingText
                                  text={line.text}
                                  frame={frame}
                                  fps={fps}
                                  amplitude={TEXT_FLOAT_AMPLITUDE}
                                  frequency={TEXT_FLOAT_FREQ}
                                  phaseStep={TEXT_FLOAT_PHASE_STEP}
                                  baseGlow="3px 3px 0px rgba(0,0,0,0.8)"
                                  flashIntensity={flashIntensity}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  {/* 右侧面板容器 */}
                  <div
                    style={{
                      flex: 1,
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      minWidth: 0,
                      zIndex: 3,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        maxWidth: 400,
                        height: "100%",
                        backgroundColor: "rgba(15,15,25,0.5)",
                        borderRadius: 16,
                        border: "4px solid rgba(255,255,255,0.3)",
                        boxShadow: "0px 6px 0px rgba(0,0,0,0.6)",
                        padding: 20,
                        display: "flex",
                        flexDirection: "column",
                        boxSizing: "border-box",
                      }}
                    >
                                           {isOpeningCardPhase ? (
                        <>
                          {/* 🎴 开场卡信息：卡图占位 + 名称 + 分数区间徽章
                              （D 组显示名称/分数；C/B/A/F 开包阶段不显示文本） */}
                          <div
                            style={{
                              flex: cardFlex,
                              minHeight: 0,
                              filter: `brightness(${RIGHT_CONTENT_BRIGHTNESS})`,
                              position: "relative",
                            }}
                          >
                             <OpeningCardInfo
                              openingId={openingCardLevel}
                              name={
                                showOpeningCardInfo || packOpeningInCorner
                                  ? packOpeningName
                                  : ""
                              }
                              scoreRange={
                                showOpeningCardInfo || packOpeningInCorner
                                  ? packOpeningScoreRange
                                  : ""
                              }
                              showName={
                                showOpeningCardInfo || packOpeningInCorner
                              }
                              showDesc={
                                showOpeningCardInfo || packOpeningInCorner
                              }
                              /* 角落漂浮的开场卡就是卡图：面板不再渲染第二张，避免重叠 */
                              showCardImage={false}
                            />
                            {/* 上一组末卡按正常节奏飞出（C/B/A/F 补充包出现帧） */}
                            {activePackIndex > 0 &&
                              (() => {
                                const f = packFrameData[activePackIndex]!;
                                const local = frame - f.swapFrame;
                                if (
                                  local >= 0 &&
                                  local < SWITCH_ANIMATION_DURATION
                                ) {
                                  const p = local / SWITCH_ANIMATION_DURATION;
                                  const prevGroupJokers =
                                    groups[activePackIndex - 1].jokers;
                                  const prevLastJoker =
                                    prevGroupJokers[prevGroupJokers.length - 1];
                                  const prevFlyTransform = `translate(${Math.cos(FLY_ANGLE) * FLY_DISTANCE * p}px, ${Math.sin(FLY_ANGLE) * FLY_DISTANCE * p}px) rotate(${18 * p}deg)`;
                                  return (
                                    <div
                                      style={{
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                        transform: prevFlyTransform,
                                        pointerEvents: "none",
                                        zIndex: 50,
                                      }}
                                    >
                                      <JokerCardImage
                                        joker={prevLastJoker}
                                        liftPixels={
                                          groupUsesLift[activePackIndex - 1]
                                            ? LIFT_PIXELS
                                            : 0
                                        }
                                      />
                                    </div>
                                  );
                                }
                                return null;
                              })()}
                          </div>
                          <div
                            style={{
                              width: "100%",
                              height: 4,
                              backgroundColor: "rgba(255,255,255,0.3)",
                              margin: "12px 0",
                              filter: glowDropShadow,
                            }}
                          />
                          {/* 🈳 价格/稀有度空栏 + 克/死/弱→无（照抄 BossInfo 行样式） */}
                          <div
                            style={{
                              flex: bossFlex,
                              minHeight: 0,
                              filter: `brightness(${RIGHT_CONTENT_BRIGHTNESS})`,
                            }}
                          >
                            <OpeningCardBossPanel />
                          </div>
                        </>
                      ) : showContent ? (
                        <>
                          <div
                            style={{
                              flex: cardFlex,
                              minHeight: 0,
                              filter: `brightness(${RIGHT_CONTENT_BRIGHTNESS})`,
                              position: "relative",
                            }}
                          >
                            <JokerCard joker={exampleJoker} liftPixels={liftPixels} />
                            {isSwitching && oldJoker && (
                              <div
                                style={{
                                  position: "absolute",
                                  top: 0,
                                  left: 0,
                                  width: "100%",
                                  height: "100%",
                                  transform: flyingTransform,
                                  pointerEvents: "none",
                                  zIndex: 50,
                                }}
                              >
                                <JokerCardImage joker={oldJoker} liftPixels={oldLiftPixels} />
                              </div>
                            )}
                          </div>
                          <div
                            style={{
                              width: "100%",
                              height: 4,
                              backgroundColor: "rgba(255,255,255,0.3)",
                              margin: "12px 0",
                              filter: glowDropShadow,
                            }}
                          />
                          <div
                            style={{
                              flex: bossFlex,
                              minHeight: 0,
                              filter: `brightness(${RIGHT_CONTENT_BRIGHTNESS}) ${glowDropShadow ?? ""}`.trim(),
                            }}
                          >
                            <BossInfo
                              price={exampleJoker.price}
                              bosses={finalBosses}
                              rarity={exampleJoker.rarity}
                            />
                          </div>
                        </>
                      ) : (
                        isIntroRadarPhase &&
                        !showOpeningCardInfo &&
                        frame >= extraLinesFirstRevealFrame && (
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 14,
                              marginTop: EXTRA_LINES_TOP_OFFSET,
                            }}
                          >
                            {EXTRA_LINES.map((text, idx) => {
                              const lineTrigger = extraLinesRevealFrames[idx];
                              if (frame < lineTrigger) return null;

                              const lineOpacity = interpolate(
                                frame,
                                [lineTrigger, lineTrigger + 10],
                                [0, 1],
                                {
                                  extrapolateLeft: "clamp",
                                  extrapolateRight: "clamp",
                                }
                              );

                              let flashIntensity = 0;
                              const flashLocal = frame - lineTrigger;
                              if (
                                flashLocal >= 0 &&
                                flashLocal < EXTRA_LINES_FLASH_DURATION_FRAMES
                              ) {
                                flashIntensity = interpolate(
                                  flashLocal,
                                  [0, EXTRA_LINES_FLASH_DURATION_FRAMES],
                                  [1, 0],
                                  {
                                    extrapolateLeft: "clamp",
                                    extrapolateRight: "clamp",
                                  }
                                );
                              }

                              return (
                                <div
                                  key={idx}
                                  style={{
                                    opacity: lineOpacity,
                                    color: "#d4d4d4",
                                    fontSize: 23,
                                    fontFamily: "'PixelFont', sans-serif",
                                    textAlign: "center",
                                    pointerEvents: "none",
                                  }}
                                >
                                  <FloatingText
                                    text={text}
                                    frame={frame}
                                    fps={fps}
                                    amplitude={0.6}
                                    baseGlow="2px 2px 0px rgba(0,0,0,0.8)"
                                    flashIntensity={flashIntensity}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isTransition && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: `translate(-50%, -50%) scale(${groupTitleScale})`,
                  opacity: groupTitleOpacity,
                  backgroundColor: "rgba(0,0,0,0.8)",
                  borderRadius: 20,
                  border: `8px solid ${darkNeonColor}`,
                  padding: "40px 80px",
                  boxShadow: "0 0 80px rgba(0,0,0,0.8)",
                  zIndex: 20,
                  fontFamily: "'PixelFont', sans-serif",
                  color: "#fff",
                  textAlign: "center",
                  pointerEvents: "none",
                }}
              >
                <div style={{ fontSize: 80, fontWeight: "bold", color: neonColor }}>
                  {currentGroup.label}
                </div>
                <div style={{ fontSize: 36, marginTop: 10, opacity: 0.9 }}>
                  {currentGroup.scoreRange}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 深灰幕布 */}
        {darkOverlayVisible && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "#1a1a1a",
              zIndex: 10,
              pointerEvents: "none",
            }}
          />
        )}

           {/* ===== 📦 补充包打开动画（D 组 + C/B/A/F 组，按各组时间轴渲染） ===== */}
        {packFrameData.map((f, gi) => {
          if (!f) return null;
          if (frame < f.swapFrame || frame >= f.flyOutEndFrame) return null;
          const timing = PACK_OPEN_TIMING[f.level];
          return (
            <PackOpeningSequence
              key={`pack-open-${f.level}`}
              boosterId={f.level}
              openingId={f.level}
              openingName={groups[gi].label}
              cornerX={currentOffsetX}
              cornerY={currentOffsetY}
              cornerStartFrame={f.swapFrame}
              packStartFrame={f.packStartFrame}
              flyDuration={timing.flyDurationFrames}
              dissolveDuration={timing.dissolveDurationFrames}
              buildupFrames={timing.buildupFrames}
              openingPopDuration={timing.openingPopDurationFrames}
              holdDuration={timing.holdDurationFrames}
              materializeFrames={timing.materializeFrames}
              returnDuration={timing.returnDurationFrames}
              firstJokerFrame={f.firstJokerFrame}
              flyOutDuration={SWITCH_ANIMATION_DURATION}
            />
          );
        })}

        {/* 开场小丑卡 JIMBO（移动动画 + juice 抖动 + 补充包切换时飞出） */}
        {splashJoker && showSplashJoker && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) translate(${currentOffsetX}px, ${currentOffsetY}px) translateY(${cardPopTranslateY + currentNaturalFloatY + currentLandingSwing}px) rotate(${currentNaturalFloatRot + landingSwing + juiceRotateDeg}deg) scale(${cardPopScale * FOREGROUND_SCALE * juiceScaleExtra}) ${boosterFlyTransform}`,
              zIndex: 11,
              pointerEvents: "none",
            }}
          >
            <JokerCardImage joker={splashJoker} />
          </div>
        )}

        {/* 白色闪光 */}
        {flashOpacity > 0 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "400vw",
              height: "400vw",
              transform: `translate(-50%, -50%) scale(${flashScale})`,
              backgroundColor: "#fff",
              opacity: flashOpacity,
              borderRadius: "50%",
              zIndex: 12,
              pointerEvents: "none",
            }}
          />
        )}
      </div>
    </AbsoluteFill>
  );
};