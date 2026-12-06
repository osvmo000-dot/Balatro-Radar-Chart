import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Background } from "./Background";
import { RadarChart } from "./RadarChart";
import { BossInfo } from "./BossInfo";
import { JokerCard, JokerCardImage } from "./JokerCard";
import { OpeningCardInfo, OpeningCardBossPanel } from "./OpeningCardInfo";
import { S_EXTRA_OPENING_ID } from "./OpeningCard";
import { PackOpeningSequence } from "./PackOpeningSequence";
import { SCenterCardSequence } from "./SCenterPackOpening";
import { SVideoEntrance, SRotationVideo } from "./SVideoEntrance";
import { jokerRadarMap } from "./jokerRadarData";
import { groups, PACK_OPEN_TIMING, TA0_FRAME } from "./groupConfig";
import type { GroupColors } from "./groupConfig";
import {
  S_TAKEOVER_FRAME,
  S_PACK_START_FRAME,
  S_DISSOLVE_FRAME,
  S_BURST_FRAME,
  S_OPENING_POP_FRAME,
  S_MATERIALIZED_FRAME,
  S_TA0_FRAME,
  S_FIRST_OPENING_NAME,
  S_SECOND_OPENING_NAME,
  S_SECOND_OPENING_SCORE_RANGE,
  S_SECOND_SWAP_FRAME,
  S_SECOND_CARD_DISSOLVE_FRAMES,
  S_CARD_GAP_FRAMES,
  S_SECOND_APPEAR_FRAME,
  S_SECOND_MATERIALIZE_FRAMES,
  S_CARD2_DISSOLVE_START_FRAME,
  S_CARD2_DISSOLVE_FRAMES,
  S_BG_SEGMENTS,
  S_FREEZE_START_FRAME,
  S_FREEZE_FULL_FRAME,
  S_UNFREEZE_END_FRAME,
  S_MP4_FADE_TO_BLACK_START_FRAME,
  S_MP4_FADE_TO_BLACK_FRAMES,
  S_MP4_APPEAR_FRAME,
  S_MP4_FLASH_FADE_IN_FRAMES,
  S_MP4_FLASH_HOLD_FRAMES,
  S_MP4_FLASH_FADE_OUT_FRAMES,
  S_MP4_SQUARES_EARLY_FRAMES,
  S_MP4_EXIT_CUT_FRAME,
  S_MP4_EXIT_FADE_FRAMES,
  S_ROT_VIDEO_FLASH_IN_FRAMES,
  S_ROT_VIDEO_FLASH_HOLD_FRAMES,
  S_ROT_VIDEO_FADE_OUT_FRAMES,
  S_ROTATION_SLOTS,
  S_EXTINCTION_GROS_ID,
  S_EXTINCTION_CAVENDISH_ID,
  S_EXTINCTION_TEXT,
  S_EXTINCTION_TEXT_SHOW_FRAMES,
  S_EXTINCTION_TEXT_FONT_SIZE,
  S_EXTINCTION_TEXT_FADE_IN_FRAMES,
  S_EXTINCTION_TEXT_FADE_OUT_FRAMES,
  S_EXTINCTION_TEXT_WAVE_SCALE,
  S_EXTINCTION_TEXT_WAVE_HOLD_FRAMES,
  S_EXTINCTION_TEXT_WAVE_START_LOCAL_FRAME,
  S_EXTINCTION_TEXT_SHAKE_FRAMES,
  S_EXTINCTION_TEXT_SHAKE_AMPLITUDE,
  S_EXTINCTION_TILT_RAD,
  S_EXTINCTION_JUICE_SCALE_ADD,
  S_EXTINCTION_JUICE_ROT_ADD,
  S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME,
  S_EXTINCTION_JUICE_DECAY_LOCAL_FRAME,
  S_EXTINCTION_SQUASH_FRAMES,
  S_EXTINCTION_REMOVE_DELAY_FRAMES,
  S_EXTINCTION_FLY_FRAMES,
  S_EXTINCTION_FLY_X,
  S_EXTINCTION_FLY_Y,
  S_EXTINCTION_FLY_FADE_START_LOCAL,
  S_EXTINCTION_SFX_FILE,
  S_EXTINCTION_SFX_VOLUME,
  S_CREDITS_CLEAR1_FRAME,
  S_CREDITS_CLEAR_FADE_FRAMES,
  S_CREDITS_BLUE_START_FRAME,
  S_CREDITS_YELLOW_START_FRAME,
  S_CREDITS_YELLOW_END_FRAME,
  S_CAVENDISH_DESTRUCT_FRAME,
  S_CREDITS_BGM_LINES,
  S_CREDITS_CREW_LINES,
  S_CREDITS_BLUE_COLOR,
  S_CREDITS_YELLOW_COLOR,
  S_CREDITS_FONT_SIZE,
} from "./sTimelineConfig";

// 🧵 背景旋转钟分段：0 帧起补一段"基础段"（0→首段 用 F 组转速），
// 保证换段前后旋转相位连续——只改增加量，不转圈较位（仅 S 入场动画生效）。
// Background 未传 segments 时走原乘法路径，其他区域不受任何影响。
// 末尾追加一段：S1.MP4 切入瞬间起旋转钟缓回 S 组转速（视频覆盖全屏，切换不可见），
// 开场结尾的加速序列只属于 s1.mp4 之前，不延续到轮换期。
// 🧵 尾段时长：缓回 S 组转速的帧数。尾段结束后 segments 交回 undefined
//    （见组件内 useSegmentsPath），恢复轮换切卡的"瞬间加速"惯性脉冲。
const S_SEGMENTS_TRAIL_DURATION_FRAMES = 60;

const S_BG_CLOCK_SEGMENTS = [
  {
    startFrame: 0,
    durationFrames: S_BG_SEGMENTS[0]?.startFrame ?? 0,
    spin: groups[4].colors.spin,
    spinSpeed: groups[4].colors.spinSpeed,
  },
  ...S_BG_SEGMENTS.map((s) => ({
    startFrame: s.startFrame,
    durationFrames: s.durationFrames,
    spin: s.spin,
    spinSpeed: s.spinSpeed,
  })),
  {
    startFrame: S_MP4_APPEAR_FRAME,
    durationFrames: S_SEGMENTS_TRAIL_DURATION_FRAMES,
    spin: groups[5].colors.spin,
    spinSpeed: groups[5].colors.spinSpeed,
  },
];

// ============================================================
// 与 JokerPage 同款参数（独立副本，S 演出自成一体，互不影响）
// ============================================================
const FOREGROUND_SCALE = 1.15;
const SWITCH_ANIMATION_DURATION = 15;
const FLY_ANGLE = -Math.PI / 9;
const FLY_DISTANCE = 1000;
// 🎴 轮换卡块：lift 模式（与 JokerPage 同款参数）
//    16 拍卡块：0 出现 / 4、12 拍雷达折线+总分+卡图+卡名 闪光震动 / 8 拍抬起 / 16 拍飞出。
//    抬起、飞出帧与 4/12 拍一样触发（RadarChart 的 scorePulseFrames + JokerCard 的 pulse 参数）。
const LIFT_PIXELS = 26;
const LIFT_ANIMATION_DURATION_FRAMES = 9;
const LIFT_SFX_VOLUME = 0.35;
const SWITCH_SFX_VOLUME = 0.5;
const ROT_VIDEO_WHOOSH_VOLUME = 0.3;
// 📦 S 开包阶段 UI 下坠（与 C/B/A/F 开包一致）
const UI_DROP_DISTANCE = 1400;
const UI_DROP_DURATION_FRAMES = 12;
const CORNER_X = 655;
const CORNER_Y = -280;
const BGM_TRANSITION_TAU_SECONDS = 1 / 3;
// 🎵 S BGM 独立淡入：3 秒完成（与 F 淡出 τ 完全解耦）
const S_BGM_FADE_IN_SECONDS = 5;

// ✨ 切换效果（对齐 JokerPage）：震动 / 辉光 / 大框闪光
const LINE_POP_SHAKE_DURATION_FRAMES = 24;
const LINE_POP_SHAKE_AMPLITUDE = 14;
const LINE_POP_SHAKE_DAMPING = 0.18;
const LINE_POP_SHAKE_FREQ_X = 1.6;
const LINE_POP_SHAKE_FREQ_Y = 2.0;
const LINE_POP_SHAKE_PHASE_Y = 0.7;
const EXPLOSION_SHAKE_DURATION_FRAMES = 30;
const EXPLOSION_SHAKE_AMPLITUDE = 26;
const BIG_UI_FLASH_DURATION_FRAMES = 12;
const BIG_UI_FLASH_MAX_BLUR = 80;
const BIG_UI_FLASH_COLOR = "rgba(255,255,240,0.85)";
const BASE_BOX_SHADOW = "0px 11px 2px rgba(0,0,0,0.65)";
const RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES = 72;

const PACK_FLY_WHOOSH_VOLUME = 0.3;
const PACK_BUILDUP_VOLUME = 0.5;
const PACK_EXPLOSION_VOLUME = 0.6;
const OPENING_POP_SFX_VOLUME = 0.4;
const MATERIALIZE_WHOOSH_VOLUME = 0.3;
const MATERIALIZE_CRUMPLE_VOLUME = 0.5;
// 🎥 S1.MP4 入场 whoosh
const MP4_APPEAR_WHOOSH_VOLUME = 0.5;

// 🎴 卡牌脉冲（图片 + 名称）闪光参数：时长/光晕/亮度
const CARD_PULSE_FLASH_FRAMES = 7;    // 闪光持续帧数（与雷达折线闪光同长）
const CARD_PULSE_FLASH_BLUR = 18;     // 光晕扩散半径 px
const CARD_PULSE_FLASH_ALPHA = 0.7;   // 亮度峰值（0~1）

// 💬 谢幕致谢文字浮动参数（对齐 JokerPage body 行 FloatingText）
const CREDITS_TEXT_FLOAT_AMPLITUDE = 1;
const CREDITS_TEXT_FLOAT_FREQ = 2;
const CREDITS_TEXT_FLOAT_PHASE_STEP = 180;

// 🌽 灭绝插曲：挤扁缓动（pinch.x）
const EXTINCTION_SQUASH_EASING = Easing.in(Easing.cubic);

const OPENING_RADAR_STATS: { label: string; value: number; note: string }[] = [
  { label: "数值", value: NaN, note: "??????" },
  { label: "泛用", value: NaN, note: "??????" },
  { label: "稳定", value: NaN, note: "??????" },
  { label: "过渡", value: NaN, note: "??????" },
  { label: "损益", value: NaN, note: "??????" },
  { label: "启动", value: NaN, note: "??????" },
];

// 🌽 灭绝后雷达占位：属性值填 "?/5"（与开场 "??????" 同一显示位），
//    简介留空、价格/稀有度留空；cavendish 弹出后重新填充真实数据。
const EXTINCTION_RADAR_STATS: { label: string; value: number; note: string }[] = [
  { label: "数值", value: NaN, note: " " },
  { label: "泛用", value: NaN, note: " " },
  { label: "稳定", value: NaN, note: " " },
  { label: "过渡", value: NaN, note: " " },
  { label: "损益", value: NaN, note: "  " },
  { label: "启动", value: NaN, note: " " },
];

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpColor = (
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const getPseudoRandom = (seed: number): number => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const uniqueSortedFrames = (arr: number[]) =>
  Array.from(new Set(arr.filter((f) => Number.isFinite(f)))).sort((a, b) => a - b);
const getCrumpleIndex = (seed: number) => 1 + Math.floor(getPseudoRandom(seed) * 5);

export const SSequence: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const time = frame / fps;

  const F_GROUP = groups[4];
  const S_GROUP = groups[5];
  const lastFJoker = F_GROUP.jokers[F_GROUP.jokers.length - 1];
  const pt = PACK_OPEN_TIMING.S;

  // ===== 🔁 轮换：当前卡块/当前小丑（卡块起点吸附 S BGM 节拍，见 sTimelineConfig ⑨）=====
  const rotationSlots = S_ROTATION_SLOTS;
  const firstCardStartFrame = rotationSlots[0].cardStartFrame;
  const jokerById = (id: string) => S_GROUP.jokers.find((j) => j.id === id);

  // 🌽 灭绝插曲素材：j_gros_michel（优先取全组数据；找不到就克隆 cavendish 兜底，
  //    卡图按 id 切 gros michel 素材，名称兜底 "Gros Michel"）
  const cavendishJoker = S_GROUP.jokers.find((j) => j.id === "j_cavendish");
  const grosMichelJoker =
    groups
      .flatMap((g) => g.jokers)
      .find((j) => j.id === S_EXTINCTION_GROS_ID) ??
    {
      ...(cavendishJoker ?? S_GROUP.jokers[0]),
      id: S_EXTINCTION_GROS_ID,
      name: "Gros Michel",
    };

  // 🎥 有视频的槽：页面从 videoStartFrame 起就在视频下层切到该槽小丑。
  //    videoStartFrame 要么显式指定并把上一槽飞出帧钉到同帧（S2 模式），
  //    要么留空自动 = 上一槽自然飞出帧（S3 模式）——两种情况下页面切换
  //    都发生在满白/视频之下，不会在闪白前漏出下一张。
  //    无视频槽：照旧从卡块起点开始。
  let currentSlotIndex = -1;
  for (let i = rotationSlots.length - 1; i >= 0; i--) {
    const s = rotationSlots[i];
    const pageStart = s.videoFile
      ? Math.min(s.videoStartFrame, s.cardStartFrame)
      : s.cardStartFrame;
    if (frame >= pageStart) {
      currentSlotIndex = i;
      break;
    }
  }
  // 🌽 谢幕接管：cavendish 卡块起点起，轮换冻结在 cavendish（后续槽不再出现，
  //    直到 51656 自毁 + 视频结束）
  const sCavendishIndex = rotationSlots.findIndex(
    (s) => s.jokerId === S_EXTINCTION_CAVENDISH_ID
  );
  if (
    sCavendishIndex >= 0 &&
    frame >= rotationSlots[sCavendishIndex].cardStartFrame
  ) {
    currentSlotIndex = sCavendishIndex;
  }
  // 轮换脉冲/FX 只处理到 cavendish 槽为止（之后由谢幕接管）
  const rotPulseSlots =
    sCavendishIndex >= 0
      ? rotationSlots.slice(0, sCavendishIndex + 1)
      : rotationSlots;

  const currentSlot =
    currentSlotIndex >= 0 ? rotationSlots[currentSlotIndex] : null;
  const currentJoker: (typeof S_GROUP.jokers)[number] =
    (currentSlot ? jokerById(currentSlot.jokerId) : S_GROUP.jokers[0]) ??
    S_GROUP.jokers[0];

  // ===== 🌽 灭绝插曲：当前显示的小丑 + 相位 =====
  //   · "gros"：卡块起点起 → j_gros_michel 顶替显示（简介清空 = 简介栏不显示简介）
  //   · "extinct"：+8 拍起 → 源码自毁 + "已灭绝！"（k_extinct_ex）+ 正常轮换 FX
  //   · "cavendish"：+12 拍起 → j_cavendish 正常弹出、正常显示
  const extinction = currentSlot?.extinction ?? null;
  let extinctionPhase: "gros" | "extinct" | "cavendish" | null = null;
  let displayedJoker = currentJoker;
  if (extinction) {
    if (frame < extinction.cavendishShowStartFrame) {
      if (frame < extinction.squashStartFrame) {
        extinctionPhase = "gros";
        // 顶替阶段：简介栏不显示小丑简介，名称照常显示 "Gros Michel"
        displayedJoker = { ...grosMichelJoker, description: [] };
      } else {
        extinctionPhase = "extinct";
        // 已灭绝：简介 + 名称一起清空（卡图正在自毁中，UI 栏全空）
        displayedJoker = { ...grosMichelJoker, description: [], name: "" };
      }
    } else {
      extinctionPhase = "cavendish";
    }
  }
  // 🌽 灭绝后雷达/面板变空（+8 拍触发起 → cavendish 弹出为止）：
  //    雷达属性 "?/5"、简介留空、价格/稀有度留空；cavendish 出现后重新填充。
  const extinctionPanelEmpty = !!extinction && extinctionPhase === "extinct";

  // ===== 🌽 自毁动画（复用：gros @ 灭绝槽 +8 拍 / cavendish @ 51656 谢幕自毁）=====
  //   play_sound('tarot1')：音效在 sfxList。
  //   self.T.r = -0.2：整卡倾斜；juice_up(0.3, 0.4)：放大 + 旋转 kick；
  //   children.center.pinch.x = true：卡图向中间挤扁（JokerCard 的 squashScaleX）；
  //   states.drag.is = true + delay 0.3s：挤扁完成后飞出，18 帧移除。
  //   只作用于卡图+地面投影（JokerCard 的 extinctionImageTransform/Opacity/squashScaleX），
  //   名称/简介 UI 栏不动。
  const grosDestructLocal =
    extinction && extinctionPhase === "extinct"
      ? frame - extinction.squashStartFrame
      : -1;
  let destructLocal = -1;
  if (grosDestructLocal >= 0) {
    destructLocal = grosDestructLocal;
  } else if (frame >= S_CAVENDISH_DESTRUCT_FRAME) {
    destructLocal = frame - S_CAVENDISH_DESTRUCT_FRAME;
  }

  let squashScaleX = 1;
  let extinctionCardTransform: string | undefined;
  let extinctionCardOpacity = 1;
  if (destructLocal >= 0) {
    // pinch.x：10 帧挤扁（cubic in），阴影随卡一致缩放（见 JokerCard 内层）
    squashScaleX =
      destructLocal >= S_EXTINCTION_SQUASH_FRAMES
        ? 0
        : 1 -
          EXTINCTION_SQUASH_EASING(
            destructLocal / S_EXTINCTION_SQUASH_FRAMES
          );
    // juice + tilt：2 帧涨到峰值（scale +0.3 / rot kick +0.4），10 帧回落到倾斜位 -0.2
    const juiceEnv =
      destructLocal <= S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME
        ? destructLocal / Math.max(1, S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME)
        : Math.max(
            0,
            1 -
              (destructLocal - S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME) /
                Math.max(
                  1,
                  S_EXTINCTION_JUICE_DECAY_LOCAL_FRAME -
                    S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME
                )
          );
    const juiceScale = 1 + S_EXTINCTION_JUICE_SCALE_ADD * juiceEnv;
    const rot = S_EXTINCTION_TILT_RAD + S_EXTINCTION_JUICE_ROT_ADD * juiceEnv;
    // drag 飞出：挤扁完成后 8 帧飞离（0.3s = 18 帧时移除）
    let flyX = 0;
    let flyY = 0;
    if (destructLocal > S_EXTINCTION_SQUASH_FRAMES) {
      const flyP = Math.min(
        1,
        (destructLocal - S_EXTINCTION_SQUASH_FRAMES) /
          S_EXTINCTION_FLY_FRAMES
      );
      const flyE = Easing.in(Easing.quad)(flyP);
      flyX = S_EXTINCTION_FLY_X * flyE;
      flyY = S_EXTINCTION_FLY_Y * flyE;
    }
    extinctionCardTransform = `translate(${flyX}px, ${flyY}px) rotate(${rot}rad) scale(${juiceScale})`;
    extinctionCardOpacity = interpolate(
      destructLocal,
      [S_EXTINCTION_FLY_FADE_START_LOCAL, S_EXTINCTION_REMOVE_DELAY_FRAMES],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
  }

  // ===== 🌽 "已灭绝！"（文案按源码 k_extinct_ex；动画按需求） =====
  //   2 帧渐显出场 + 仅文字 UI 容器震动（其余不震）→
  //   从前往后每个字轮流放大 1.3 倍、维持 1 帧后恢复原大小 →
  //   25 帧窗口末尾 2 帧渐隐退场。
  // "已灭绝！"文案在两种自毁时都在卡图原位置显示：
  //   · gros 自毁（灭绝槽 +8 拍）
  //   · cavendish 谢幕自毁（51656）
  const cavDestructTextLocal =
    frame >= S_CAVENDISH_DESTRUCT_FRAME
      ? frame - S_CAVENDISH_DESTRUCT_FRAME
      : -1;
  const destructTextLocal =
    extinction &&
    grosDestructLocal >= 0 &&
    grosDestructLocal < S_EXTINCTION_TEXT_SHOW_FRAMES
      ? grosDestructLocal
      : cavDestructTextLocal >= 0 &&
          cavDestructTextLocal < S_EXTINCTION_TEXT_SHOW_FRAMES
        ? cavDestructTextLocal
        : -1;
  const extinctionTextActive = destructTextLocal >= 0;
  let extinctionTextOpacity = 1;
  let extinctionTextShakeX = 0;
  let extinctionTextShakeY = 0;
  if (extinctionTextActive) {
    extinctionTextOpacity = interpolate(
      destructTextLocal,
      [
        0,
        S_EXTINCTION_TEXT_FADE_IN_FRAMES,
        S_EXTINCTION_TEXT_SHOW_FRAMES - S_EXTINCTION_TEXT_FADE_OUT_FRAMES,
        S_EXTINCTION_TEXT_SHOW_FRAMES,
      ],
      [0, 1, 1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    if (destructTextLocal < S_EXTINCTION_TEXT_SHAKE_FRAMES) {
      const decay = Math.exp(-0.4 * destructTextLocal);
      extinctionTextShakeX =
        S_EXTINCTION_TEXT_SHAKE_AMPLITUDE *
        Math.sin(destructTextLocal * 2.1) *
        decay;
      extinctionTextShakeY =
        S_EXTINCTION_TEXT_SHAKE_AMPLITUDE *
        Math.sin(destructTextLocal * 2.7 + 0.8) *
        decay;
    }
  }

  // ✨ 特殊称号（渲染在 RadarChart 内部：雷达左边沿、与总分文字沿中线对称，
  //    样式/漂浮与总分文字完全一致，字号与属性数值"5/5"一致；
  //    清屏时随雷达容器一并去除）
  const SPECIAL_JOKER_TAGS: Record<string, string> = {
    j_blueprint: "最佳小丑",
    j_riff_raff: "最佳过渡",
    j_burnt: "最佳筹码",
    j_mail: "最佳经济",
    j_trousers: "最佳倍率",
    j_hanging_chad: "最佳触发",
    j_cavendish: "最佳倍乘",
  };
  // ✨ 称号下层涌现小方块颜色（以"最佳XX"为发散中心；gold 组白色，blueprint 红/黄/蓝）
  const SPECIAL_JOKER_SPARKLE_COLORS: Record<string, string[]> = {
    j_blueprint: ["#FF5555", "#FFE14D", "#4DA6FF"],
    j_riff_raff: ["#ffffff"],
    j_burnt: ["#ffffff"],
    j_mail: ["#ffffff"],
    j_trousers: ["#ffffff"],
    j_hanging_chad: ["#ffffff"],
    j_cavendish: ["#ffffff"],
  };
  const extinctionChars = Array.from(S_EXTINCTION_TEXT);
  // 逐字波浪索引：渐显完成后从第一个字开始（整数帧 → 每字维持 hold 帧）
  const extinctionWaveIndex = extinctionTextActive
    ? destructTextLocal - S_EXTINCTION_TEXT_WAVE_START_LOCAL_FRAME
    : -1;

  // 🎴 lift：卡块 +8 拍抬起 20px（9 帧，clamp 保持到 +16 拍飞出）
  //    🌽 灭绝插曲槽抑制抬起：+8 拍 = gros 自毁，不再叠加 lift。
  let liftPixels = 0;
  if (currentSlot && !currentSlot.extinction) {
    liftPixels = interpolate(
      frame,
      [currentSlot.liftFrame, currentSlot.liftFrame + LIFT_ANIMATION_DURATION_FRAMES],
      [0, LIFT_PIXELS],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      }
    );
  }
  let flyingJoker: (typeof S_GROUP.jokers)[number] | null = null;
  let flyingProgress = 0;
  for (const s of rotPulseSlots) {
    if (s.extinction) continue; // 灭绝槽无正常飞出（+16 拍交给谢幕清屏）
    if (frame >= s.flyFrame && frame < s.flyFrame + SWITCH_ANIMATION_DURATION) {
      flyingJoker = jokerById(s.jokerId) ?? null;
      flyingProgress = (frame - s.flyFrame) / SWITCH_ANIMATION_DURATION;
      break;
    }
  }
  const flyingTransform = `translate(${Math.cos(FLY_ANGLE) * FLY_DISTANCE * flyingProgress}px, ${Math.sin(FLY_ANGLE) * FLY_DISTANCE * flyingProgress}px) rotate(${18 * flyingProgress}deg)`;

  // ===== ✨ 轮换切换效果触发帧（对齐 JokerPage 的 shakeTriggerFrames/bigUiFlashFrames）=====
  // 触发点 = 卡块起点（新卡出现，对齐 firstJokerFrame/jokerSwitchFrames）+ 飞出帧（切换）。
  // ⚠️ 飞出帧被下一槽视频覆盖时整体抑制（震动/闪光/辉光/背景扰动/音效全部不进视频期，
  //    防止干扰上层 MP4）；无视频时飞出帧 = 下一卡块起点（同帧去重），正常播放。
  const rotCoveredFlyFrames = new Set<number>();
  const rotSwitchFxFramesRaw: number[] = [];
  for (let i = 0; i < rotationSlots.length; i++) {
    const s = rotationSlots[i];
    const next = rotationSlots[i + 1];
    // ⚠️ 有视频的槽不推 cardStart 切换 FX：页面从 videoStartFrame 起就已
    //    在视频下层显示该槽小丑，视频淡出只是"掀开"，没有可见切卡动作。
    //    卡块起点只承担节拍功能（4/12 拍脉冲、8 拍抬起、16 拍飞出）。
    //    （槽 0 S1.MP4 同理；40543 帧"多余 UI 容器震动"就是这类触发）
    if (i > 0 && !s.videoFile) rotSwitchFxFramesRaw.push(s.cardStartFrame);
    if (s.extinction) {
      // 🌽 灭绝槽：+8 自毁 = 正常轮换 FX（UI 框震动+元素闪光+cardFan2）；
      //    +12 cavendish 弹出 = 正常出现 FX；+16 飞出取消（交给谢幕清屏）。
      //    轮换在此冻结，后续槽不再产生任何轮换 FX。
      rotSwitchFxFramesRaw.push(s.extinction.squashStartFrame);
      rotSwitchFxFramesRaw.push(s.extinction.cavendishShowStartFrame);
      break;
    }
    const coveredByVideo =
      !!next?.videoFile &&
      s.flyFrame >= next.videoStartFrame &&
      s.flyFrame < next.videoEndFrame;
    if (coveredByVideo) {
      rotCoveredFlyFrames.add(s.flyFrame);
    } else {
      rotSwitchFxFramesRaw.push(s.flyFrame);
    }
  }
  // 🌽 谢幕自毁（51656）：cavendish 自毁帧也走一遍正常轮换 FX
  //    （UI 框震动 + UI 元素闪光 + cardFan2 音效 + 背景扰动）
  rotSwitchFxFramesRaw.push(S_CAVENDISH_DESTRUCT_FRAME);
  const rotSwitchFxFrames = uniqueSortedFrames(rotSwitchFxFramesRaw);

  // 🎴 脉冲事件帧：第 4/12 拍 + 第 8 拍抬起 + 第 16 拍飞出。
  //    同时触发三处：
  //    · 雷达得分霓虹折线 + 总分数字（RadarChart 内实现）
  //    · 卡牌图片 + 名称（JokerCard 内实现，简介不参与）
  //    （飞出帧若被下一槽视频覆盖，脉冲在视频下层自然不可见，无害）
  //    🌽 灭绝插曲：+8 自毁（原抬起帧）与 +12 cavendish 弹出帧的脉冲抑制
  //    （自毁/弹出都有各自的完整 FX）；+8 抬起脉冲取消；+16 拍保留为
  //    最后一处节拍脉冲（cavendish 卡块最后一振；无飞出、无切换 FX）。
  //    ⚠️ 此后除自毁（51656）与清屏（屏幕震动）事件外不再有任何节拍震动。
  const rotPulseFrames = uniqueSortedFrames(
    rotPulseSlots.flatMap((s) => [
      ...(s.pulseFrames ?? []).filter(
        (f) =>
          !(
            s.extinction &&
            (f === s.extinction.squashStartFrame ||
              f === s.extinction.cavendishShowStartFrame)
          )
      ),
      ...(s.extinction ? [s.flyFrame] : [s.liftFrame, s.flyFrame]),
    ])
  );

  // ===== 🎨 背景：单段变化引擎（凝滞由 Background 的冻结时钟处理）=====
  // 0–14s 保持 F 配色（0→7s 缓凝、7→14s 恢复，见下方 Background freeze 参数）；
  // 到每段 startFrame 起从"上一状态"缓动到本段目标，段间空隙 = 上一段保持。
  const sortedSegs = [...S_BG_SEGMENTS].sort((a, b) => a.startFrame - b.startFrame);
  let bg: GroupColors = { ...F_GROUP.colors };
  let prevTarget: GroupColors = { ...F_GROUP.colors };
  for (const seg of sortedSegs) {
    if (frame < seg.startFrame) break;
    const p = clamp01((frame - seg.startFrame) / Math.max(1, seg.durationFrames));
    // 🎯 linear：拍内匀速爬坡，爬完就停在新的档位；下一拍直接上更高档
    const e = p;
    bg = {
      c1: lerpColor(prevTarget.c1, seg.c1, e),
      c2: lerpColor(prevTarget.c2, seg.c2, e),
      c3: lerpColor(prevTarget.c3, seg.c3, e),
      spin: lerp(prevTarget.spin, seg.spin, e),
      spinSpeed: lerp(prevTarget.spinSpeed, seg.spinSpeed, e),
      accent: prevTarget.accent,
    };
    prevTarget = { ...bg, accent: prevTarget.accent };
  }
  // 🎨 S1.MP4 切入瞬间背景直接切 S 组配色（满白 + 视频覆盖全屏，切换不可见）：
  //    开场结尾的加速漩涡序列只属于 s1.mp4 之前，轮换期恒为 S 组参数。
  //    ⚠️ 不干预 S_MP4_APPEAR_FRAME 之前的任何背景变化。
  if (frame >= S_MP4_APPEAR_FRAME) {
    bg = { ...S_GROUP.colors };
  }

  // 🔧 背景扰动帧：开场各相位 + 轮换切换帧（对齐 JokerPage bgSwitchFrames）
  const bgSwitchFrames = uniqueSortedFrames([
    S_TAKEOVER_FRAME,
    S_PACK_START_FRAME,
    S_DISSOLVE_FRAME,
    S_BURST_FRAME,
    S_OPENING_POP_FRAME,
    S_MP4_APPEAR_FRAME,
    ...rotSwitchFxFrames,
  ]);

  // 🧵 分段路径只在入场期生效：尾段（S_MP4_APPEAR_FRAME 起 60 帧缓回 S 组转速）结束后，
  //    把 segments 交回 undefined → Background 走回"原乘法路径"，
  //    轮换切卡的"瞬间加速"惯性脉冲恢复（卡块起点 + 飞出帧触发）。
  //    ⚠️ S 级开场序列保持无加速：开场期由分段引擎接管，switchFrames 不触发脉冲（现状不变）。
  //    交回后只保留"交回之后"的轮换切换帧，防止入场期老帧在交回瞬间被补一笔脉冲。
  const SEGMENTS_END_FRAME = S_MP4_APPEAR_FRAME + S_SEGMENTS_TRAIL_DURATION_FRAMES;
  const useSegmentsPath = frame < SEGMENTS_END_FRAME;
  const bgSwitchFramesRot = rotSwitchFxFrames.filter((f) => f >= SEGMENTS_END_FRAME);

  // ===== UI 下坠：S 开包阶段正常下坠（与 C/B/A/F 开包一致，12 帧 1400px）；
  //     S1.MP4 播放时在视频下层恢复 UI（12 帧，视频盖住不可见）；
  //     轮换视频与后续卡块期间 UI 不再表演（视频 zIndex 40/45 直接盖住） =====
  let uiDropY = 0;
  if (frame >= S_PACK_START_FRAME) {
    if (frame < S_PACK_START_FRAME + UI_DROP_DURATION_FRAMES) {
      const p = clamp01((frame - S_PACK_START_FRAME) / UI_DROP_DURATION_FRAMES);
      uiDropY = Easing.in(Easing.cubic)(p) * UI_DROP_DISTANCE;
    } else if (frame < S_MP4_APPEAR_FRAME) {
      uiDropY = UI_DROP_DISTANCE;
    } else if (frame < S_MP4_APPEAR_FRAME + UI_DROP_DURATION_FRAMES) {
      const p = clamp01((frame - S_MP4_APPEAR_FRAME) / UI_DROP_DURATION_FRAMES);
      uiDropY = (1 - Easing.out(Easing.cubic)(p)) * UI_DROP_DISTANCE;
    }
  }

  // ===== 震动（小震：开场相位 + 轮换切换，clamp ±21px）=====
  let shakeX = 0;
  let shakeY = 0;
  for (const tf of [S_TAKEOVER_FRAME, S_SECOND_APPEAR_FRAME, ...rotSwitchFxFrames]) {
    const local = frame - tf;
    if (local >= 0 && local < LINE_POP_SHAKE_DURATION_FRAMES) {
      const decay = Math.exp(-LINE_POP_SHAKE_DAMPING * local);
      shakeX += LINE_POP_SHAKE_AMPLITUDE * Math.sin(local * LINE_POP_SHAKE_FREQ_X) * decay;
      shakeY +=
        LINE_POP_SHAKE_AMPLITUDE *
        Math.sin(local * LINE_POP_SHAKE_FREQ_Y + LINE_POP_SHAKE_PHASE_Y) *
        decay;
    }
  }
  shakeX = Math.max(-21, Math.min(21, shakeX));
  shakeY = Math.max(-21, Math.min(21, shakeY));

  // ===== 🎴 卡牌脉冲（4/12 拍 + 抬起 + 飞出）：图片 + 名称 震动 + 白光闪光 =====
  //     简介内容不参与（由 JokerCard 内部选择性应用，见 JokerCard.tsx 的 pulse 参数）。
  //     与雷达折线/总分脉冲共用 rotPulseFrames，震动参数与容器震动一致。
  let cardPulseLocal = -1;
  let cardPulseAmp = 0;
  for (const tf of rotPulseFrames) {
    const local = frame - tf;
    if (local >= 0 && local < LINE_POP_SHAKE_DURATION_FRAMES) {
      cardPulseLocal = local;
      cardPulseAmp = Math.exp(-LINE_POP_SHAKE_DAMPING * local);
      break;
    }
  }
  const cardShakeX =
    cardPulseLocal >= 0
      ? Math.max(
          -21,
          Math.min(
            21,
            LINE_POP_SHAKE_AMPLITUDE *
              Math.sin(cardPulseLocal * LINE_POP_SHAKE_FREQ_X) *
              cardPulseAmp
          )
        )
      : 0;
  const cardShakeY =
    cardPulseLocal >= 0
      ? Math.max(
          -21,
          Math.min(
            21,
            LINE_POP_SHAKE_AMPLITUDE *
              Math.sin(
                cardPulseLocal * LINE_POP_SHAKE_FREQ_Y + LINE_POP_SHAKE_PHASE_Y
              ) *
              cardPulseAmp
          )
        )
      : 0;
  const cardPulseFlash =
    cardPulseLocal >= 0 && cardPulseLocal < CARD_PULSE_FLASH_FRAMES
      ? Math.sin((cardPulseLocal / CARD_PULSE_FLASH_FRAMES) * Math.PI)
      : 0;

  // ===== 爆开全屏震动（+ 🎬 谢幕清屏帧，连背景一起震） =====
  let explosionShakeX = 0;
  let explosionShakeY = 0;
  for (const tf of [S_BURST_FRAME, S_CREDITS_CLEAR1_FRAME]) {
    const local = frame - tf;
    if (local >= 0 && local < EXPLOSION_SHAKE_DURATION_FRAMES) {
      const decay = Math.exp(-0.2 * local);
      explosionShakeX += EXPLOSION_SHAKE_AMPLITUDE * Math.sin(local * 1.7) * decay;
      explosionShakeY += EXPLOSION_SHAKE_AMPLITUDE * Math.sin(local * 2.1 + 0.8) * decay;
    }
  }

  // ===== 漂浮 =====
  const floatPixelX = 0.24 * Math.sin(0.36 * time + 0.5) * 30;
  const floatPixelY = 0.2 * Math.sin(0.54 * time + 1.2) * 30;
  const finalTransform = `translate(${floatPixelX + shakeX}px, ${floatPixelY + shakeY}px) scale(${FOREGROUND_SCALE})`;

  // ===== 辉光（开场相位 + 轮换切换）=====
  let glowIntensity = 0;
  for (const tf of [
    S_TAKEOVER_FRAME,
    S_OPENING_POP_FRAME,
    S_SECOND_APPEAR_FRAME,
    ...rotSwitchFxFrames,
  ]) {
    const local = frame - tf;
    if (local >= 0 && local < 3) {
      glowIntensity = Math.sin((local / 3) * Math.PI);
      break;
    }
  }
  const glowDropShadow =
    glowIntensity > 0
      ? `drop-shadow(0 0 ${20 * glowIntensity}px rgba(255,255,240,${0.9 * glowIntensity}))`
      : undefined;

  // ===== 大 UI 框容器闪光（开场相位 + 轮换切换）=====
  let bigUiFlashIntensity = 0;
  for (const tf of [
    S_TAKEOVER_FRAME,
    S_OPENING_POP_FRAME,
    S_SECOND_APPEAR_FRAME,
    ...rotSwitchFxFrames,
  ]) {
    const local = frame - tf;
    if (local >= 0 && local < BIG_UI_FLASH_DURATION_FRAMES) {
      bigUiFlashIntensity = Math.max(
        bigUiFlashIntensity,
        Math.sin((local / BIG_UI_FLASH_DURATION_FRAMES) * Math.PI)
      );
    }
  }
  const bigUiBoxShadow =
    bigUiFlashIntensity > 0
      ? `${BASE_BOX_SHADOW}, 0 0 ${BIG_UI_FLASH_MAX_BLUR * bigUiFlashIntensity}px ${BIG_UI_FLASH_COLOR}`
      : BASE_BOX_SHADOW;

  // ===== 霓虹 =====
  const darkR = 0.6 + 0.2 * Math.sin(time * 1.5);
  const darkB = 0.6 + 0.2 * (1 - Math.sin(time * 1.5));
  const darkG = Math.min(darkB, darkR);
  const darkNeonColor = `rgb(${Math.round(darkR * 255)},${Math.round(darkG * 255)},${Math.round(darkB * 255)})`;
  const neonR = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5))) * 255);
  const neonG = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5 + 6))) * 255);
  const neonB = Math.round((0.7 + 0.2 * (1 + Math.sin(time * 1.5 + 3))) * 255);
  const neonColor = `rgb(${neonR},${neonG},${neonB})`;
  // ✨ 蓝图卡图泛光调节：只作用于 j_blueprint 的卡图泛光层，其他小丑/称号/文字/小方块全不动。
  //    SATURATION（>1 更艳）：以 RGB 最小通道为基准，拉伸其余通道与它的距离 → 去白、提纯。
  //    BRIGHTNESS（>1 更亮 / <1 更暗）：三通道等比缩放，与饱和度完全独立。
  const BLUEPRINT_GLOW_SATURATION = 3.2;
  const BLUEPRINT_GLOW_BRIGHTNESS = 0.85;

  const saturateBrightenGlow = (rgb: string, s: number, b: number): string => {
    const m = rgb.match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return rgb;
    const [r, g, bl] = [Number(m[0]), Number(m[1]), Number(m[2])];
    const min = Math.min(r, g, bl);
    const boost = (c: number) =>
      Math.max(0, Math.min(255, (min + (c - min) * s) * b));
    return `rgb(${Math.round(boost(r))}, ${Math.round(boost(g))}, ${Math.round(boost(bl))})`;
  };

  const blueprintGlowColor = saturateBrightenGlow(
    neonColor,
    BLUEPRINT_GLOW_SATURATION,
    BLUEPRINT_GLOW_BRIGHTNESS
  );
  // ===== 当前小丑数据（雷达/右侧面板随卡块切换；灭绝插曲期间跟随 displayedJoker）=====
  const radarData = jokerRadarMap[displayedJoker.id];
  const finalStats = radarData?.stats ?? displayedJoker.stats;
  const finalBosses = radarData?.bosses ?? displayedJoker.bosses;
  const finalScore = radarData?.score ?? displayedJoker.score;
  const finalExtraScore = radarData?.extraScore ?? 0;
  // 布局比例沿用槽位本体（cavendish）：灭绝插曲换卡时面板不跳
  const descLen = currentJoker.description.reduce(
    (n: number, s: { text?: string }) => n + (s.text?.length ?? 0),
    0
  );
  const cardFlex = descLen > 80 ? 1.4 : descLen > 40 ? 1.34 : descLen > 34 ? 1.3 : 1.2;
  const bossFlex = Math.max(0.5, 2 - cardFlex);

  // 🎴 页面显示：S1.MP4 播放时视频下层已恢复 UI 并切到第一张小丑内容，
  //    视频 15 帧透明度淡出后直接露出小丑页面（不再是开场卡"???"占位）
  const showRotationPage = frame >= S_MP4_APPEAR_FRAME;

  // ===== F 末卡飞出 =====
  const fFlyLocal = frame - S_TAKEOVER_FRAME;
  const fFlyProgress = clamp01(fFlyLocal / SWITCH_ANIMATION_DURATION);
  const fFlyTransform = `translate(${Math.cos(FLY_ANGLE) * FLY_DISTANCE * fFlyProgress}px, ${Math.sin(FLY_ANGLE) * FLY_DISTANCE * fFlyProgress}px) rotate(${18 * fFlyProgress}deg)`;

  // ===== BGM：S 在 S_TA0 起指数淡入（不变）；
  //     F 延后 1.5 秒才开始指数淡出（37684 切换不再硬） =====
  const OLD_BGM_FADE_OUT_DELAY_FRAMES = Math.round(1.5 * fps);
  const fBgmVolume =
    frame < S_TA0_FRAME + OLD_BGM_FADE_OUT_DELAY_FRAMES
      ? 1
      : Math.exp(
          -(frame - S_TA0_FRAME - OLD_BGM_FADE_OUT_DELAY_FRAMES) /
            fps /
            BGM_TRANSITION_TAU_SECONDS
        );

  // ===== 音效 =====
  const audioDurationFrames = Math.ceil(1 * fps);
  const sfx = (key: string, from: number, src: string, volume: number, dur: number, rate = 1) => (
    <Sequence key={key} from={from} durationInFrames={dur}>
      <Audio src={staticFile(src)} volume={volume} playbackRate={rate} />
    </Sequence>
  );
  const sCrumple = `crumple${getCrumpleIndex(4242 + "S".charCodeAt(0))}.ogg`;
  const extinctionSfxSlot = rotationSlots.find((s) => !!s.extinction);
  const sfxList = [
    sfx("s-swap", S_TAKEOVER_FRAME, "cardFan2.ogg", SWITCH_SFX_VOLUME, audioDurationFrames),
    sfx("s-fly", S_PACK_START_FRAME, "whoosh1.ogg", PACK_FLY_WHOOSH_VOLUME, Math.round(0.7 * fps)),
    sfx("s-buildup", S_DISSOLVE_FRAME, "explosion_buildup1.ogg", PACK_BUILDUP_VOLUME, Math.round(2.5 * fps)),
    sfx("s-release", S_BURST_FRAME, "explosion_release1.ogg", PACK_EXPLOSION_VOLUME, Math.round(1.5 * fps)),
    sfx("s-pop", S_OPENING_POP_FRAME, "cardFan2.ogg", OPENING_POP_SFX_VOLUME, audioDurationFrames),
    sfx("s-mat-whoosh", S_OPENING_POP_FRAME, "whoosh1.ogg", MATERIALIZE_WHOOSH_VOLUME, Math.round(0.5 * fps), 0.65),
    sfx("s-mat-crumple", S_OPENING_POP_FRAME, sCrumple, MATERIALIZE_CRUMPLE_VOLUME, Math.round(0.5 * fps), 1.3),
    sfx("s-mp4-whoosh", S_MP4_APPEAR_FRAME, "whoosh1.ogg", MP4_APPEAR_WHOOSH_VOLUME, Math.round(0.8 * fps)),
    // 🌽 源码 play_sound('tarot1')：gros 自毁（+8 拍）
    ...(extinctionSfxSlot && extinctionSfxSlot.extinction
      ? [
          sfx(
            "s-extinct-tarot1",
            extinctionSfxSlot.extinction.squashStartFrame,
            S_EXTINCTION_SFX_FILE,
            S_EXTINCTION_SFX_VOLUME,
            audioDurationFrames
          ),
        ]
      : []),
    // 🌽 谢幕自毁：cavendish @ 51656 也播 tarot1
    sfx(
      "s-cavendish-destruct-tarot1",
      S_CAVENDISH_DESTRUCT_FRAME,
      S_EXTINCTION_SFX_FILE,
      S_EXTINCTION_SFX_VOLUME,
      audioDurationFrames
    ),
  ];

  // 🔁 轮换音效（对齐 JokerPage）：
  //    · 切换 = cardFan2 @0.5（无视频槽的卡块起点新卡出现 + 未被视频覆盖的飞出帧）
  //    · 抬起 = cardFan2 @0.35（lift 帧，卡块中段；落在视频窗口内则抑制）
  //    · 轮换视频出现 = whoosh1（槽 1 起；S2 完整入场同此）
  //    ⚠️ 被视频覆盖的飞出帧不播音效（视频层独占听觉，防干扰上层 MP4）
  //    🌽 自毁帧（+8 拍）与谢幕自毁帧（51656）也在 rotSwitchFxFrames 里 → cardFan2 照常响。
  const rotSwitchSfx = rotSwitchFxFrames.map((f) =>
    sfx(`s-rot-switch-${f}`, f, "cardFan2.ogg", SWITCH_SFX_VOLUME, audioDurationFrames)
  );
  // ⚠️ 抬起音效若落在任一视频窗口内则抑制：视频期间轮换演出整体让位，
  //    防止切卡声从视频下层漏出来。
  //    🌽 灭绝插曲槽抑制抬起音效（+8 拍 = gros 自毁，不是抬起）。
  const rotLiftSfx = rotPulseSlots
    .filter((s) => {
      const inVideo = rotationSlots.some(
        (v) =>
          !!v.videoFile &&
          s.liftFrame >= v.videoStartFrame &&
          s.liftFrame < v.videoEndFrame
      );
      return !inVideo && !s.extinction;
    })
    .map((s) =>
      sfx(`s-rot-lift-${s.index}`, s.liftFrame, "cardFan2.ogg", LIFT_SFX_VOLUME, audioDurationFrames)
    );
  const rotVideoSfx = rotPulseSlots
    .filter(
      (s): s is (typeof rotationSlots)[number] & { videoFile: string } =>
        !!s.videoFile && s.index > 0
    )
    .map((s) =>
      // 🎥 用 videoAppearFrame：有黑屏保持（S6）时 whoosh 在真正满白切入点响，
      //    而不是在 48176 的全黑帧响。
      sfx(`s-rot-video-${s.index}`, s.videoAppearFrame, "whoosh1.ogg", ROT_VIDEO_WHOOSH_VOLUME, Math.round(0.8 * fps))
    );

  // ===== 🎬 谢幕序列状态 =====
  //   cavendish 持续展示 24 拍（1.5 个卡块），清屏延后到 BGM 简介（蓝字）前 8 拍：
  //   被清理内容（雷达/名称简介/价格稀有度）15 帧渐隐（非秒切），
  //   卡文迪什卡图保持原位——渐隐期间用同位置全透明度
  //   卡图盖在渐隐卡图上方，两层位置一致，画面不闪跳。
  //   清屏后 8 拍 = 左侧蓝字 BGM 致谢，再 16 拍 = 左侧黄字制作致谢；
  //   之后保持清屏状态（不再恢复各容器内容），直到 51656 cavendish 卡图自毁
  //   （自毁在卡图原位置显示"已灭绝！"文案）。
  const clearFadeLocal = frame - S_CREDITS_CLEAR1_FRAME;
  const clearFading =
    clearFadeLocal >= 0 && clearFadeLocal < S_CREDITS_CLEAR_FADE_FRAMES;
  const clearFadeProgress = clamp01(
    clearFadeLocal / S_CREDITS_CLEAR_FADE_FRAMES
  );
  const clearedContentOpacity = clearFading ? 1 - clearFadeProgress : 1;
  const clearScreenMode =
    frame >= S_CREDITS_CLEAR1_FRAME + S_CREDITS_CLEAR_FADE_FRAMES;
  const showBlueCredits =
    frame >= S_CREDITS_BLUE_START_FRAME && frame < S_CREDITS_YELLOW_START_FRAME;
  const showYellowCredits =
    frame >= S_CREDITS_YELLOW_START_FRAME && frame < S_CREDITS_YELLOW_END_FRAME;

  // 💬 谢幕致谢文字（参考 JokerPage 1370/1609 帧 body 行样式：36px 逐字浮动，
  //    只显示文字，不播放 JIMBO 说话动画与语音）
  const renderCreditsText = (lines: string[], color: string) => (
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
        gap: "18px",
        pointerEvents: "none",
        zIndex: 6,
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            color,
            fontSize: S_CREDITS_FONT_SIZE,
            fontFamily: "'PixelFont', sans-serif",
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          {Array.from(line).map((ch, ci) => {
            const offsetY =
              CREDITS_TEXT_FLOAT_AMPLITUDE *
              Math.sin(CREDITS_TEXT_FLOAT_FREQ * time + CREDITS_TEXT_FLOAT_PHASE_STEP * ci);
            return (
              <span
                key={ci}
                style={{
                  display: "inline-block",
                  transform: `translateY(${offsetY}px)`,
                  whiteSpace: "pre",
                  textShadow: "3px 3px 0px rgba(0,0,0,0.8)",
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* 💥 爆开全屏震动层（连背景一起震） */}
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
        <Background
          switchFrames={useSegmentsPath ? bgSwitchFrames : bgSwitchFramesRot}
          colors={bg}
          freezeStartFrame={S_FREEZE_START_FRAME}
          freezeFullFrame={S_FREEZE_FULL_FRAME}
          freezeHoldEndFrame={S_FREEZE_FULL_FRAME /* 与触底同帧 → 保持段长 0，无凝滞 */}
          unfreezeEndFrame={S_UNFREEZE_END_FRAME}
          segments={
            useSegmentsPath
              ? S_BG_CLOCK_SEGMENTS
              : undefined /* 🧵 尾段结束交回乘法路径，恢复轮换切卡瞬间加速 */
          }
          blockDurationFrames={80 /* 🌀 S级：切换后"惯性加速"时长翻倍（原 20 帧 → 40 帧） */}
          vortexCenterReturnFrame={
            S_MP4_APPEAR_FRAME /* 🌀 渐暗黑屏到全黑时移回偏右（视频在黑幕后闪现，跳变不可见） */
          }
        />

        {/* 🎵 F BGM：接管帧起继续播放，S_TA0 帧起延后 1.5s 指数淡出 */}
        <Sequence from={TA0_FRAME} durationInFrames={durationInFrames - TA0_FRAME}>
          <Audio src={staticFile(F_GROUP.bgmVariation ?? "BGM4.mp3")} loop volume={fBgmVolume} />
        </Sequence>
        {/* 🎵 S BGM：S_TA0 帧起从 0:00 播放；视频在 S_BGM_END_FRAME（Sbgm 播完）截止 */}
        <Sequence from={S_TA0_FRAME} durationInFrames={durationInFrames - S_TA0_FRAME}>
<Audio
  src={staticFile("Sbgm.mp3")}
  loop
  volume={(audioFrame: number) =>
    Math.min(1, audioFrame / fps / S_BGM_FADE_IN_SECONDS)
  }
/>
        </Sequence>
        {sfxList}
        {rotSwitchSfx}
        {rotLiftSfx}
        {rotVideoSfx}

        {/* 主内容容器（S 开包阶段正常下坠；S1.MP4 播放时在视频下层恢复；
            轮换视频期间不表演，视频直接盖住） */}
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
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: `translate(-50%, -50%) translateY(${uiDropY}px)`,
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

            {/* 雷达区：灭绝后变空（属性 ?/5），cavendish 出现后重新填充；
                🎬 谢幕清屏时留空，蓝/黄致谢文字按 16 拍块显示在左侧 */}
            <div
              style={{
                flex: 3,
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 0,
                zIndex: 4,
                filter: glowDropShadow,
                position: "relative",
              }}
            >
              {clearScreenMode ? (
                <>
                  {showBlueCredits &&
                    renderCreditsText(S_CREDITS_BGM_LINES, S_CREDITS_BLUE_COLOR)}
                  {showYellowCredits &&
                    renderCreditsText(S_CREDITS_CREW_LINES, S_CREDITS_YELLOW_COLOR)}
                </>
              ) : showRotationPage ? (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: clearFading ? clearedContentOpacity : 1,
                  }}
                >
                  {extinctionPanelEmpty ? (
                    <RadarChart
                      stats={EXTINCTION_RADAR_STATS}
                      size={800}
                      color={neonColor}
                      score={null}
                      showLabels={true}
                      showAvgPolygon={false}
                      showDataPolygon={false}
                      scoreColor={neonColor}
                      scorePlaceholderText="??"
                    />
                  ) : (
                    <RadarChart
                      stats={finalStats}
                      size={800}
                      color={neonColor}
                      score={finalScore}
                      extraScore={finalExtraScore}
                      scoreColor={neonColor}
                      scorePulseFrames={rotPulseFrames}
                      leftTagText={
                        displayedJoker
                          ? SPECIAL_JOKER_TAGS[displayedJoker.id] ?? null
                          : null
                      }
                      leftTagSparkleColors={
                        displayedJoker
                          ? SPECIAL_JOKER_SPARKLE_COLORS[displayedJoker.id]
                          : undefined
                      }
                    />
                  )}
                </div>
              ) : (
                <RadarChart
                  stats={OPENING_RADAR_STATS}
                  size={800}
                  color={neonColor}
                  score={null}
                  showLabels={true}
                  showAvgPolygon={true}
                  showDataPolygon={false}
                  avgRevealFrame={S_TAKEOVER_FRAME}
                  avgFlashDurationFrames={RADAR_PLACEHOLDER_FLASH_DURATION_FRAMES}
                  avgLabelText={null}
                  scoreColor={neonColor}
                  scorePlaceholderText="??"
                />
              )}
            </div>

            {/* 右侧面板（开场卡期间空白占位；S1.MP4 起切第一张小丑，随轮换切换；
                🎬 谢幕清屏时只保留卡文迪什卡图） */}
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
                {clearScreenMode ? (
                  <>
                    {/* 🎬 清屏：只保留卡文迪什卡图（自毁动画参数与 gros 同款）。
                        ⚠️ 布局必须与 JokerCard 内部完全一致：
                        column + alignItems center + justifyContent flex-start
                        = 卡图顶部居中，清屏前后位置不变（旧版 row 布局导致左下偏移）。
                        ✨ 自毁帧（51656）起一并去除金色呼吸描边+白色小方块。 */}
                    <div
                      style={{
                        flex: cardFlex,
                        minHeight: 0,
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          opacity: extinctionCardOpacity,
                          transform: extinctionCardTransform,
                          transformOrigin: "center",
                        }}
                      >
                        <div
                          style={{
                            transform:
                              squashScaleX === 1 ? undefined : `scaleX(${squashScaleX})`,
                            transformOrigin: "center",
                          }}
                        >
                          <JokerCardImage
                            joker={cavendishJoker ?? S_GROUP.jokers[0]}
                            specialEffects={cavDestructTextLocal < 0}
                          />
                        </div>
                      </div>
                      {/* 🌽 cavendish 谢幕自毁：卡图原位置显示"已灭绝！"
                          （动画与 gros 同款：2帧渐显+仅文字容器震动+逐字1.3倍维持1帧+末尾2帧渐隐） */}
                      {extinctionTextActive && (
                        <div
                          style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            bottom: "10%",
                            textAlign: "center",
                            zIndex: 60,
                            pointerEvents: "none",
                            opacity: extinctionTextOpacity,
                            transform: `translate(${extinctionTextShakeX}px, ${extinctionTextShakeY}px)`,
                          }}
                        >
                          <span
                            style={{
                              fontSize: S_EXTINCTION_TEXT_FONT_SIZE,
                              fontWeight: 900,
                              color: "#fcfcfc",
                              textShadow:
                                "0 0 14px rgba(255,60,60,0), 2px 2px 0 rgba(0,0,0,0.85)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              whiteSpace: "pre",
                            }}
                          >
                            {extinctionChars.map((ch, i) => {
                              // 从前往后每个字轮流放大 1.3 倍，维持 1 帧后恢复原大小
                              const inWave =
                                extinctionWaveIndex >= i &&
                                extinctionWaveIndex <
                                  i + S_EXTINCTION_TEXT_WAVE_HOLD_FRAMES;
                              return (
                                <span
                                  key={i}
                                  style={{
                                    display: "inline-block",
                                    transform: inWave
                                      ? `scale(${S_EXTINCTION_TEXT_WAVE_SCALE})`
                                      : undefined,
                                    whiteSpace: "pre",
                                  }}
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </span>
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
                    <div style={{ flex: bossFlex, minHeight: 0 }} />
                  </>
                ) : showRotationPage ? (
                  <>
                    <div
                      style={{
                        flex: cardFlex,
                        minHeight: 0,
                        position: "relative",
                      }}
                    >
                      {/* 🎬 清屏渐隐期间：正常内容（含卡图）整体透明度 1→0，
                          下方叠一层同位置全透明度卡图，卡图视觉位置不变。
                          🎴 卡牌：脉冲只作用于图片 + 名称（JokerCard 内部处理），简介不参与。
                          🌽 灭绝（源码）：倾斜 T.r=-0.2 + juice_up(0.3,0.4) + pinch.x 挤扁
                          + drag 飞出 全部只作用于卡图+地面投影（JokerCard 的
                          extinctionImageTransform/Opacity/squashScaleX）。
                          名称、简介 UI 栏保持不动；18 帧后卡图已渐隐飞出（源码 remove），
                          空位直到 +12 拍 cavendish 弹出。 */}
                      <div
                        style={{
                          width: "100%",
                          height: "100%",
                          opacity: clearFading ? clearedContentOpacity : 1,
                        }}
                      >
                        <JokerCard
                          joker={displayedJoker}
                          liftPixels={liftPixels}
                          pulseShakeX={cardShakeX}
                          pulseShakeY={cardShakeY}
                          pulseFlash={cardPulseFlash}
                          squashScaleX={squashScaleX}
                          extinctionImageTransform={extinctionCardTransform}
                          extinctionImageOpacity={extinctionCardOpacity}
                          specialEffects
                                                   neonGlowColor={
                            displayedJoker.id === "j_blueprint"
                              ? blueprintGlowColor
                              : neonColor
                          }
                        />
                      </div>
                      {/* 🔁 上一张卡飞出（lift 模式继承抬起高度，与 JokerPage 一致） */}
                      {flyingJoker && (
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
                          <JokerCardImage
                            joker={flyingJoker}
                            liftPixels={LIFT_PIXELS}
                            specialEffects
                                                       neonGlowColor={
                              flyingJoker.id === "j_blueprint"
                                ? blueprintGlowColor
                                : neonColor
                            }
                          />
                        </div>
                      )}
                      {/* 🌽 已灭绝！——gros 自毁（文案按源码 k_extinct_ex；动画按需求：
                          2帧渐显+仅文字容器震动+逐字1.3倍维持1帧+末尾2帧渐隐）。
                          （cavendish 自毁的文案在清屏分支里渲染） */}
                      {extinctionTextActive && extinction && (
                        <div
                          style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            bottom: "10%",
                            textAlign: "center",
                            zIndex: 60,
                            pointerEvents: "none",
                            opacity: extinctionTextOpacity,
                            transform: `translate(${extinctionTextShakeX}px, ${extinctionTextShakeY}px)`,
                          }}
                        >
                          <span
                            style={{
                              fontSize: S_EXTINCTION_TEXT_FONT_SIZE,
                              fontWeight: 900,
                              color: "#fcfcfc",
                              textShadow:
                                "0 0 14px rgba(255,60,60,0), 2px 2px 0 rgba(0,0,0,0.85)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              whiteSpace: "pre",
                            }}
                          >
                            {extinctionChars.map((ch, i) => {
                              // 从前往后每个字轮流放大 1.3 倍，维持 1 帧后恢复原大小
                              const inWave =
                                extinctionWaveIndex >= i &&
                                extinctionWaveIndex <
                                  i + S_EXTINCTION_TEXT_WAVE_HOLD_FRAMES;
                              return (
                                <span
                                  key={i}
                                  style={{
                                    display: "inline-block",
                                    transform: inWave
                                      ? `scale(${S_EXTINCTION_TEXT_WAVE_SCALE})`
                                      : undefined,
                                    whiteSpace: "pre",
                                  }}
                                >
                                  {ch}
                                </span>
                              );
                            })}
                          </span>
                        </div>
                      )}
                      {/* 🎬 清屏渐隐：同位置全透明度卡图盖在渐隐内容上层，
                          与清屏完成后的卡图位置完全一致（column 顶部居中） */}
                      {clearFading && (
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            zIndex: 40,
                            pointerEvents: "none",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "flex-start",
                          }}
                        >
                          <JokerCardImage
                            joker={cavendishJoker ?? S_GROUP.jokers[0]}
                            specialEffects
                          />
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
                        opacity: clearFading ? clearedContentOpacity : 1,
                      }}
                    />
                    {/* 🌽 灭绝后价格/稀有度留空；cavendish 出现后重新填充 */}
                    <div
                      style={{
                        flex: bossFlex,
                        minHeight: 0,
                        opacity: clearFading ? clearedContentOpacity : 1,
                      }}
                    >
                      {extinctionPanelEmpty ? null : (
                        <BossInfo
                          price={displayedJoker.price}
                          bosses={finalBosses}
                          rarity={displayedJoker.rarity}
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ flex: cardFlex, minHeight: 0, position: "relative" }}>
                      <OpeningCardInfo
                        openingId="S"
                        name=""
                        scoreRange=""
                        showCardImage={false}
                        showName={false}
                        showDesc={false}
                      />
                      {/* F 末卡飞出（接管帧起 15 帧，direct 参数） */}
                      {fFlyLocal >= 0 && fFlyLocal < SWITCH_ANIMATION_DURATION && (
                        <div
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            transform: fFlyTransform,
                            pointerEvents: "none",
                            zIndex: 50,
                          }}
                        >
                          <JokerCardImage joker={lastFJoker} liftPixels={0} />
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
                    <div style={{ flex: bossFlex, minHeight: 0 }}>
                      <OpeningCardBossPanel />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 📦 正常开包：接管帧 → 唤灵实体化完成（之后交给中央卡序列） */}
        {frame >= S_TAKEOVER_FRAME && frame < S_MATERIALIZED_FRAME && (
          <PackOpeningSequence
            boosterId="S"
            openingId="S"
            openingName={S_FIRST_OPENING_NAME}
            cornerX={CORNER_X}
            cornerY={CORNER_Y}
            cornerStartFrame={S_TAKEOVER_FRAME}
            packStartFrame={S_PACK_START_FRAME}
            flyDuration={pt.flyDurationFrames}
            dissolveDuration={pt.dissolveDurationFrames}
            buildupFrames={pt.buildupFrames}
            openingPopDuration={pt.openingPopDurationFrames}
            holdDuration={pt.holdDurationFrames}
            materializeFrames={pt.materializeFrames}
            returnDuration={pt.returnDurationFrames}
            firstJokerFrame={S_MP4_APPEAR_FRAME /* 已无 hanging_chad 入场，下一个节点是 MP4 */}
            flyOutDuration={SWITCH_ANIMATION_DURATION}
          />
        )}

        {/* 🎴 中央卡序列：唤灵常驻 → 消解 → 半秒空档 → S级实体化常驻 → 39330 起缓慢消解让位 */}
        {/* 外层补 FOREGROUND_SCALE：开场卡与主 UI 同缩放，不再偏小 */}
        {frame >= S_MATERIALIZED_FRAME && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              transform: `scale(${FOREGROUND_SCALE})`,
              transformOrigin: "center",
            }}
          >
            <SCenterCardSequence
              firstOpeningId="S"
              secondOpeningId={S_EXTRA_OPENING_ID}
              firstOpeningName={S_FIRST_OPENING_NAME}
              secondOpeningName={S_SECOND_OPENING_NAME}
              secondScoreRange={S_SECOND_OPENING_SCORE_RANGE}
              materializedFrame={S_MATERIALIZED_FRAME}
              secondSwapFrame={S_SECOND_SWAP_FRAME}
              firstDissolveFrames={S_SECOND_CARD_DISSOLVE_FRAMES}
              gapFrames={S_CARD_GAP_FRAMES}
              secondAppearFrame={S_SECOND_APPEAR_FRAME}
              secondMaterializeFrames={S_SECOND_MATERIALIZE_FRAMES}
              card2DissolveStartFrame={S_CARD2_DISSOLVE_START_FRAME}
              card2DissolveFrames={S_CARD2_DISSOLVE_FRAMES}

            />
          </div>
        )}

        {/* 🎥 开场视频 S1.MP4（渐暗黑屏 → 白方块涌现 → 白闪入场 → 播放 →
            最后 15 帧透明度淡出；下层已是第一张小丑页面，淡出后直接露出） */}
        {frame >= S_MP4_FADE_TO_BLACK_START_FRAME && frame < S_MP4_EXIT_CUT_FRAME && (
          <SVideoEntrance
            file="S1_fixed.mp4"
            fadeStartFrame={S_MP4_FADE_TO_BLACK_START_FRAME}
            fadeFrames={S_MP4_FADE_TO_BLACK_FRAMES}
            appearFrame={S_MP4_APPEAR_FRAME}
            flashFadeInFrames={S_MP4_FLASH_FADE_IN_FRAMES}
            flashHoldFrames={S_MP4_FLASH_HOLD_FRAMES}
            flashFadeOutFrames={S_MP4_FLASH_FADE_OUT_FRAMES}
            squaresEarlyFrames={S_MP4_SQUARES_EARLY_FRAMES}
            exitCutFrame={S_MP4_EXIT_CUT_FRAME}
            exitFadeFrames={S_MP4_EXIT_FADE_FRAMES}
            endFrame={S_MP4_EXIT_CUT_FRAME}
          />
        )}

        {/* 🌑 黑屏保持兜底层（blackHoldBeats > 0 的完整入场槽，如 S6 的 7 拍）：
            渐黑完成后（= videoStartFrame，此帧全黑而非白闪）保持纯黑 N 帧
            （BGM 继续走拍），白闪延迟 N 拍再开始。
            SVideoEntrance 自身若已保持黑屏，此层幂等无害；
            否则兜底盖住下层页面，白闪前不漏卡。 */}
        {rotationSlots
          .filter(
            (s) => !!s.entranceFull && !!s.entrance && s.entrance.blackHoldFrames > 0
          )
          .map((s) => (
            <Sequence
              key={`s-black-hold-${s.index}`}
              from={s.entrance!.blackHoldStartFrame ?? s.videoStartFrame}
              durationInFrames={s.entrance!.blackHoldFrames}
            >
              <AbsoluteFill style={{ backgroundColor: "#000", zIndex: 30 }} />
            </Sequence>
          ))}

        {/* 🔁 轮换小丑视频（S_VIDEO_ENTRIES 槽 1 起；槽 0 由上面 SVideoEntrance 处理）
            🎥 fullEntrance 槽（S2.MP4）= S1 同款完整入场：
               渐暗黑屏 → 白方块 → 三段白闪 → 播放 → 末尾渐隐淡出；
               其余槽 = 轻量白闪入场（SRotationVideo）。 */}
        {rotationSlots
          .filter(
            (s): s is (typeof rotationSlots)[number] & { videoFile: string } =>
              !!s.videoFile && s.index > 0
          )
          .map((s) =>
            s.entranceFull && s.entrance ? (
              <SVideoEntrance
                key={`s-full-video-${s.index}`}
                file={s.videoFile}
                fadeStartFrame={s.entrance.fadeToBlackStartFrame}
                fadeFrames={s.entrance.fadeToBlackFrames}
                appearFrame={s.videoAppearFrame}
                flashFadeInFrames={s.entrance.flashFadeInFrames}
                flashHoldFrames={s.entrance.flashHoldFrames}
                flashFadeOutFrames={s.entrance.flashFadeOutFrames}
                squaresEarlyFrames={s.entrance.squaresEarlyFrames}
                exitCutFrame={s.videoEndFrame}
                exitFadeFrames={s.entrance.exitFadeFrames}
                endFrame={s.videoEndFrame}
                particleSeed={s.entrance.particleSeed}
              />
            ) : (
              <SRotationVideo
                key={`s-rot-video-${s.index}`}
                startFrame={s.videoStartFrame}
                frames={s.videoEndFrame - s.videoStartFrame}
                file={s.videoFile}
                flashInFrames={S_ROT_VIDEO_FLASH_IN_FRAMES}
                holdFrames={S_ROT_VIDEO_FLASH_HOLD_FRAMES}
                fadeOutFrames={S_ROT_VIDEO_FADE_OUT_FRAMES}
              />
            )
          )}
      </div>
    </AbsoluteFill>
  );
};