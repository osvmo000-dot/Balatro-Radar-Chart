// ============================================================
// 🌀 S 级独立演出时间轴（从前往后"块堆积"，渲染端只读常量）
// 开场动画全部用帧填充；轮换节拍吸附 S BGM（SbgmBeats.ts）。
// ⚠️ fps 统一按 60（与 TA0_FRAME=408=6.8s 假设一致）。
// ⚠️ S BGM 零点 = 唤灵实体化瞬间（S_TA0_FRAME=37684）。
// ============================================================
import { PACK_OPEN_TIMING, groupLastJokerEndFrames, groups } from "./groupConfig";
// 🔁 S BGM 节拍网格（已就绪）
// ⚠️ 假设导出与 bgmBeats.ts 相同：beatFrames: number[]（相对 S BGM 起点的帧）。
//    导出名不对就改这一行 import。
import { beatFrames as sBeatFramesRaw } from "./SbgmBeats";

export const S_FPS = 60;
const sec = (s: number) => Math.round(s * S_FPS);

// ① 接管点：S 包弹出 = F 组末卡结束帧
export const S_TAKEOVER_FRAME = groupLastJokerEndFrames[4];

// ② 开包各相位（沿用 PACK_OPEN_TIMING.S 的占位时长）
// S 组无"回角落"相位：开场卡实体化后常驻屏幕中央。
const pt = PACK_OPEN_TIMING.S;
export const S_PACK_START_FRAME = S_TAKEOVER_FRAME + pt.cornerFloatFrames;
export const S_DISSOLVE_FRAME = S_PACK_START_FRAME + pt.flyDurationFrames;
export const S_BURST_FRAME = S_DISSOLVE_FRAME + pt.buildupFrames;
export const S_OPENING_POP_FRAME = S_DISSOLVE_FRAME + pt.dissolveDurationFrames;
export const S_MATERIALIZED_FRAME =
  S_OPENING_POP_FRAME +
  Math.max(pt.openingPopDurationFrames, pt.materializeFrames);

// ③ S BGM 零点 = 唤灵实体化瞬间
export const S_TA0_FRAME = S_OPENING_POP_FRAME;

// （兼容保留：原 F→S 背景色同步渐变已废弃，由缓凝+段模块接管）
export const S_BG_SWITCH_FRAME = S_TA0_FRAME;

// ④ 沿 S BGM 的演出锚点（秒→帧）
export const S_FIRST_OPENING_NAME = " ";
export const S_SECOND_OPENING_NAME = " ";
export const S_SECOND_OPENING_SCORE_RANGE = " ";

export const S_SECOND_SWAP_FRAME = S_TA0_FRAME + sec(7);        // 卡1 开始消解

// 🎴 卡1消解 → 半秒空档 → 卡2实体化（全程屏幕中央，不回角落）
export const S_SECOND_CARD_DISSOLVE_FRAMES = 30;
export const S_CARD_GAP_FRAMES = 15;
export const S_SECOND_APPEAR_FRAME =
  S_SECOND_SWAP_FRAME + S_SECOND_CARD_DISSOLVE_FRAMES + S_CARD_GAP_FRAMES;
export const S_SECOND_MATERIALIZE_FRAMES = 30;

// 🎴 卡2（S级）让位消解窗口（绝对帧指定）：
//    39330 帧开始消解 → 40070 帧完全消解（共 740 帧）。
export const S_CARD2_DISSOLVE_START_FRAME = 39330;
export const S_CARD2_DISSOLVE_END_FRAME = 40070;
export const S_CARD2_DISSOLVE_FRAMES =
  S_CARD2_DISSOLVE_END_FRAME - S_CARD2_DISSOLVE_START_FRAME;

// ⑤ 🎥 开场第一个视频 S1.MP4（独立常量；轮换组用 ⑨ 的另一套）
//    S 时间轴 40s + 28 帧（若指 40.08s：把 +28 改成 +5）。
export const S_MP4_APPEAR_OFFSET_FRAMES = sec(40) + 28;
export const S_MP4_APPEAR_FRAME = S_TA0_FRAME + S_MP4_APPEAR_OFFSET_FRAMES;

// ⚪ 白闪三段曲线（仅入场使用）：淡入纯白 → 保持纯白（视频在保持段起点切入）→ 淡出
export const S_MP4_FLASH_FADE_IN_FRAMES = 15;
export const S_MP4_FLASH_HOLD_FRAMES = 8;
export const S_MP4_FLASH_FADE_OUT_FRAMES = 12;
export const S_MP4_FLASH_TOTAL_FRAMES =
  S_MP4_FLASH_FADE_IN_FRAMES +
  S_MP4_FLASH_HOLD_FRAMES +
  S_MP4_FLASH_FADE_OUT_FRAMES;

// 🟪 白方块提前涌现：视频切入前 35 帧开始生成
export const S_MP4_SQUARES_EARLY_FRAMES = 35;

// 🌑 1 秒渐暗黑屏：视频出现前过渡漩涡动画
export const S_MP4_FADE_TO_BLACK_FRAMES = 60;
export const S_MP4_FADE_TO_BLACK_START_FRAME =
  S_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;

export const S1_MP4_DURATION_FRAMES = 424; // ⚠️ 占位：改成 S1FIX.MP4 实际帧数

// ⚪ 退场：取消白闪退场，改为视频最后 15 帧透明度 1→0 淡出
export const S_MP4_EXIT_FADE_FRAMES = 15;
export const S_MP4_EXIT_CUT_FRAME = S_MP4_APPEAR_FRAME + S1_MP4_DURATION_FRAMES;
export const S_MP4_EXIT_FADE_START_FRAME =
  S_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ============================================================
// ⑤½ 🎥 轮换完整入场 S2.MP4（j_trousers 出场视频，S1 同款完整入场：
//     渐暗黑屏 60 帧 → 白方块提前 35 帧涌现 → 三段白闪 15/8/12 → 播放
//     → 末尾 15 帧透明度 1→0 渐隐退场）
//    ⚠️ 视频播放期间节拍轮换整体后移：j_trousers 卡块起点 =
//       videoEnd + padAfterFrames + padAfterBeats 拍 后吸附最近 S BGM 节拍。
//    ⚠️ 显式 videoStartFrame 会把上一槽（j_constellation）飞出帧钉到本帧：
//       "弹飞切换"在视频下层完成（被遮住），不会在视频结束后补演。
// ============================================================
export const S2_MP4_APPEAR_FRAME = 42527; // ⚠️ 手动指定；会强制成为上一张的飞出帧
export const S2_MP4_DURATION_FRAMES = 245; // ⚠️ S2.MP4 实际帧数（对不上会顶掉下一拍或末尾黑帧）
export const S2_MP4_EXIT_CUT_FRAME = S2_MP4_APPEAR_FRAME + S2_MP4_DURATION_FRAMES;
export const S2_MP4_FADE_TO_BLACK_START_FRAME =
  S2_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;
export const S2_MP4_EXIT_FADE_START_FRAME =
  S2_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ============================================================
// ⑤¾ 🎥 轮换完整入场 S3.MP4（j_mail 出场视频，S2 同款完整入场：
//     渐暗黑屏 60 帧 → 白方块提前 35 帧涌现 → 三段白闪 15/8/12 → 播放
//     → 末尾 15 帧透明度 1→0 渐隐退场）
//    ⚠️ videoStartFrame 留空（见 S_VIDEO_ENTRIES）：生成器自动把视频切入帧
//       接到上一槽自然飞出帧 = 原切换拍 —— 白闪正好卡在切换帧上。
//       渐黑往前倒推 60 帧与上一卡块尾部重叠（脉冲/抬起/飞出照常），
//       不占时间块、不拖拍；页面切换发生在满白/视频之下，不会提前漏卡。
//       想微调落点（如精确 44023）：改上一槽的 padAfterFrames，
//       实际落点打印 S3_MP4_APPEAR_FRAME（下方从生成结果反推）。
// ============================================================
export const S3_MP4_DURATION_FRAMES = 366; // ⚠️ S3.MP4 实际帧数（对不上会顶掉下一拍或末尾黑帧）

// ============================================================
// ⑤⁴ 🎥 轮换完整入场 S4.MP4（j_burnt 出场视频，S3 同款完整入场：
//     渐暗黑屏 60 帧 → 白方块提前 35 帧涌现 → 三段白闪 15/8/12 → 播放
//     → 末尾 15 帧透明度 1→0 渐隐退场）
//    ⚠️ videoStartFrame 留空（见 S_VIDEO_ENTRIES）：自动 = 上一槽（j_mail）
//       自然飞出帧 = 原切换拍（目标 ≈ 45182）——白闪正好卡在切换帧。
//       实际落点打印 S4_MP4_APPEAR_FRAME；偏离目标就调 j_mail 的
//       padAfterBeats（±1 拍 ≈ ±1/8 循环帧长）。
// ============================================================
export const S4_MP4_DURATION_FRAMES = 371; // ⚠️ S4.MP4 实际帧数

// ============================================================
// ⑤⁵ 🎥 轮换完整入场 S5.MP4（j_riff_raff 出场视频，S4 同款完整入场：
//     渐暗黑屏 60 帧 → 白方块提前 35 帧涌现 → 三段白闪 15/8/12 → 播放
//     → 末尾 15 帧透明度 1→0 渐隐退场）
//    ⚠️ videoStartFrame 留空（见 S_VIDEO_ENTRIES）：自动 = 上一槽（j_burnt）
//       自然飞出帧 = 原切换拍（目标 ≈ 46627）——白闪正好卡在切换帧。
//       实际落点打印 S5_MP4_APPEAR_FRAME；偏离目标就调 j_burnt 的
//       padAfterBeats（±1 拍 ≈ ±1/8 循环帧长）。
// ============================================================
export const S5_MP4_DURATION_FRAMES = 309; // ⚠️ S5.MP4 实际帧数

// ============================================================
// ⑤⁶ 🎥 轮换完整入场 S6.MP4（j_blueprint 出场视频，S5 同款完整入场，
//     唯一不同：白闪往后延迟 7 拍）
//    ⚠️ 渐黑与前面几个槽完全一致：48176 - 60 → 48176 完成。
//    48176 帧（原来白闪的位置）= 全黑帧：纯黑保持 7 拍（BGM 继续走拍），
//    白闪淡入延迟到 48176 + 7 拍才开始，视频在满白（+15 帧）切入。
// ============================================================
export const S6_MP4_DURATION_FRAMES = 783; // ⚠️ S6.MP4 实际帧数
export const S6_MP4_BLACK_HOLD_BEATS = 8;  // 🌑 渐黑完成后保持纯黑 7 拍，白闪延迟同拍数

// ============================================================
// ⑤⁷ 🌽 灭绝插曲（j_cavendish 位置的演出改造；S6 之后的第一个无视频槽）
// ------------------------------------------------------------
// 时间轴：卡块起点（0 拍）→ j_gros_michel 顶替 j_cavendish 出现（正常弹出，
//   但简介栏不显示小丑简介）→ +4 拍照常卡牌闪光+震动 →
//   经过一个八拍（+8 拍）触发自毁（源码）：
//   · 自毁帧同时走一遍"正常轮换"FX：UI 框震动 + UI 元素闪光 + cardFan2 音效
//   · play_sound('tarot1')：音效
//   · self.T.r = -0.2：整卡倾斜 -0.2 rad
//   · self:juice_up(0.3, 0.4)：放大 +0.3 + 旋转 kick +0.4（2 帧涨到峰值，10 帧回落）
//   · self.children.center.pinch.x = true：卡图向中间挤扁 10 帧（阴影随卡一致）
//   · self.states.drag.is = true + delay 0.3s：挤扁完成后飞出，18 帧（0.3s）移除
//   · message = localize('k_extinct_ex')：文案按源码 = "已灭绝！"
//     文字动画（源码无定义，按需求）：2 帧渐显出场 + 仅文字 UI 容器震动
//     （其余不震）→ 从前往后每个字轮流放大 1.3 倍、维持 1 帧后恢复原大小
//     → 25 帧窗口末尾 2 帧渐隐退场。
//   → 再下一个四拍（+12 拍）：j_cavendish 正常弹出、正常显示简介（完整切换 FX）
//   → cavendish 弹出后持续展示 24 拍（+12→+36 拍，清屏延后到 BGM 简介前 8 拍），
//     再交给 ⑤⁸ 谢幕清屏。
// 前提：
//   · groups[5].jokers 里必须包含 j_cavendish（在原位），且不要包含
//     j_gros_michel（它的出场由本插曲接管；若也在列表里请从 groupConfig 移除）。
//   · j_gros_michel 的卡牌素材/雷达数据需存在（jokerRadarMap 或 jokers 数据）。
//   · 需要 tarot1.ogg（Balatro 素材）；项目里命名不同就改 S_EXTINCTION_SFX_FILE。
// ============================================================
export const S_EXTINCTION_GROS_ID = "j_gros_michel";
export const S_EXTINCTION_CAVENDISH_ID = "j_cavendish";
export const S_EXTINCTION_GROS_BEAT = 8;          // +8 拍：gros michel 自毁（正常轮换 FX）
export const S_EXTINCTION_CAVENDISH_BEAT = 12;    // +12 拍：cavendish 正常弹出

// 🌽 文案：源码 localize('k_extinct_ex')（Balatro zh_CN = "已灭绝！"）
export const S_EXTINCTION_TEXT = "已灭绝！";
export const S_EXTINCTION_TEXT_FONT_SIZE = 39;    // 39 号文字
export const S_EXTINCTION_TEXT_SHOW_FRAMES = 25;  // 文字总显示帧数（含进出场）

// 🌽 文字动画（源码无文字动画定义，按需求）：
//    2 帧渐显出场 + 仅文字 UI 容器震动（8 帧衰减，其余不震）→
//    从前往后每个字轮流放大 1.3 倍、维持 1 帧后恢复原大小 → 末尾 2 帧渐隐退场。
export const S_EXTINCTION_TEXT_FADE_IN_FRAMES = 2;
export const S_EXTINCTION_TEXT_FADE_OUT_FRAMES = 2;
export const S_EXTINCTION_TEXT_WAVE_SCALE = 1.3;              // 逐字放大 1.3 倍
export const S_EXTINCTION_TEXT_WAVE_HOLD_FRAMES = 1;          // 维持 1 帧后恢复
export const S_EXTINCTION_TEXT_WAVE_START_LOCAL_FRAME =
  S_EXTINCTION_TEXT_FADE_IN_FRAMES;                           // 渐显完成后从第一个字开始
export const S_EXTINCTION_TEXT_SHAKE_FRAMES = 8;              // 文字容器震动帧数
export const S_EXTINCTION_TEXT_SHAKE_AMPLITUDE = 5;           // px（仅文字 UI 容器）

// 🌽 卡牌自毁（源码参数）：
export const S_EXTINCTION_TILT_RAD = -0.2;                    // self.T.r = -0.2
export const S_EXTINCTION_JUICE_SCALE_ADD = 0.3;              // juice_up(0.3, 0.4)
export const S_EXTINCTION_JUICE_ROT_ADD = 0.4;
export const S_EXTINCTION_JUICE_PEAK_LOCAL_FRAME = 2;         // juice 快速涨到峰值
export const S_EXTINCTION_JUICE_DECAY_LOCAL_FRAME = 10;       // 挤扁完成时回落完
export const S_EXTINCTION_SQUASH_FRAMES = 10;                 // pinch.x：挤扁 10 帧
export const S_EXTINCTION_REMOVE_DELAY_FRAMES = 18;           // 源码 delay=0.3s → 18 帧移除
export const S_EXTINCTION_FLY_FRAMES = 8;                     // 挤扁完成后飞出（10→18）
export const S_EXTINCTION_FLY_X = 140;                        // 飞出位移 px
export const S_EXTINCTION_FLY_Y = -160;
export const S_EXTINCTION_FLY_FADE_START_LOCAL = 12;          // 飞出途中开始渐隐
export const S_EXTINCTION_SFX_FILE = "tarot1.ogg";            // 源码 play_sound('tarot1')
export const S_EXTINCTION_SFX_VOLUME = 0.5;

// ⑦ 🧊 缓凝/缓释模块（当前无保持段）：
//    0s 起 F 背景渐缓 → 7s 触底（仅一帧最慢）→ 14s 恢复常速
export const S_FREEZE_START_FRAME = S_TA0_FRAME;
export const S_FREEZE_FULL_FRAME = S_TA0_FRAME + sec(7);
export const S_FREEZE_HOLD_END_FRAME = S_TA0_FRAME + sec(9); // 保留备用
export const S_UNFREEZE_END_FRAME = S_TA0_FRAME + sec(14);

// ⑧ 背景多段变化模块（手动段槽）
// 引擎只做"上一状态 → 本段目标"的单段缓动；段与段之间的空隙 = 上一段保持。
// durationFrames = 切换渐变时长。startFrame 按升序填。
export interface SBgSegment {
  name: string;
  startFrame: number;
  durationFrames: number;
  c1: [number, number, number];
  c2: [number, number, number];
  c3: [number, number, number];
  spin: number;
  spinSpeed: number;
}
export const S_BG_SEGMENTS: SBgSegment[] = [
  { name: "s0", startFrame: S_TA0_FRAME + sec(14), durationFrames: sec(3),
    c1: [0.30, 0.30, 0.30],
    c2: [0.50, 0.50, 0.50],
    c3: [0.10, 0.10, 0.10],
    spin: 0.02,
    spinSpeed: -0.2},
  { name: "s1", startFrame: S_TA0_FRAME + sec(14), durationFrames: sec(3),
    c1: [0.30, 0.30, 0.30],
    c2: [0.50, 0.50, 0.90],
    c3: [0.10, 0.10, 0.10],
    spin: 0.02,
    spinSpeed: 0.2},
  { name: "s2", startFrame: S_TA0_FRAME + sec(17), durationFrames: sec(3),
    c1: [0.90, 0.30, 0.30],
    c2: [0.25, 0.15, 0.90],
    c3: [0.10, 0.10, 0.10],
    spin: 0.02,
    spinSpeed: 0.2},
  { name: "s3", startFrame: S_TA0_FRAME + sec(20), durationFrames: sec(8),
    c1: [0.90, 0.30, 0.30],
    c2: [0.30, 0.30, 0.90],
    c3: [0.10, 0.10, 0.50],
    spin: 0.02,
    spinSpeed: 0.4},
  { name: "s4", startFrame: S_TA0_FRAME + sec(27.5), durationFrames: sec(4),
    c1: [0.90, 0.25, 0.20],
    c2: [0.15, 0.25, 0.90],
    c3: [0.20, 0.25, 0.50],
    spin: 0.02,
    spinSpeed: 0.6},
  { name: "s5", startFrame: S_TA0_FRAME + sec(31), durationFrames: sec(4),
    c1: [0.90, 0.25, 0.20],
    c2: [0.15, 0.25, 0.90],
    c3: [0.20, 0.25, 0.50],
    spin: 0.03,
    spinSpeed: 0.8},
  { name: "s6", startFrame: S_TA0_FRAME + sec(34.3), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.15, 0.25, 0.90],
    c3: [0.20, 0.25, 0.50],
    spin: 0.05,
    spinSpeed: 1.2},
  { name: "s7", startFrame: S_TA0_FRAME + sec(35.2), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.15, 0.25, 0.90],
    c3: [0.20, 0.25, 0.50],
    spin: 0.09,
    spinSpeed: 1.7},
  { name: "s7", startFrame: S_TA0_FRAME + sec(36.2), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.10, 0.10, 0.10],
    spin: 0.15,
    spinSpeed: 2.2},
  { name: "s7", startFrame: S_TA0_FRAME + sec(36.7), durationFrames: sec(1.7),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.30, 0.10, 0.10],
    spin: 0.19,
    spinSpeed: 2.5},
  { name: "s7", startFrame: S_TA0_FRAME + sec(37.7), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.10, 0.10, 0.50],
    spin: 0.42,
    spinSpeed: 3.0},
  { name: "s7", startFrame: S_TA0_FRAME + sec(38.5), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.10, 0.10, 0.50],
    spin: 0.84,
    spinSpeed: 3.5},
  { name: "s7", startFrame: S_TA0_FRAME + sec(39.4), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.30, 0.10, 0.10],
    spin: 1.68,
    spinSpeed: 5.5},
  { name: "s7", startFrame: S_TA0_FRAME + sec(40), durationFrames: sec(1),
    c1: [0.90, 0.25, 0.20],
    c2: [0.30, 0.30, 0.90],
    c3: [0.30, 0.10, 0.10],
    spin: 1.68,
    spinSpeed: 10.5},
];
export const S_BG_SEGMENTS_START_FRAME =
  S_BG_SEGMENTS[0]?.startFrame ?? S_MP4_APPEAR_FRAME;
export const S_BG_SEGMENTS_END_FRAME =
  S_BG_SEGMENTS.length === 0
    ? S_MP4_APPEAR_FRAME
    : Math.max(...S_BG_SEGMENTS.map((s) => s.startFrame + s.durationFrames));

// ============================================================
// ⑨ 🔁 S 组小丑轮换时间轴（视频块 + 卡块，全部吸附 S BGM 节拍）
// ------------------------------------------------------------
// S BGM = 8 拍循环；卡块 = 16 拍（2 循环）：
//   0拍出现 / 4、12拍卡牌闪光+震动 / 8拍抬起 / 16拍飞出（= 下一槽视频出现帧）
//   （本文件只用下面几个常量，与 groupConfig 的 JokerPage 参数互不影响）
// 视频块：videoStartFrame 手填（留空 = 自动接上一卡块飞出帧 = 原切换拍，
//   白闪正好卡在切换帧上；渐黑往前倒推与正常轮换重叠，不占时间块）
//   → 播 videoFrames 帧 → padAfterFrames + padAfterBeats 拍占位帧
//   → 卡块起点吸附最近节拍。视频播放期间轮换整体后移（无卡块、无脉冲）。
// 无视频的小丑：纯卡块 16 拍，直接接上一卡块飞出帧（已在拍上）。
// 生成器输出全局帧表 S_ROTATION_SLOTS，渲染端只读。
// ============================================================
export const S_BEATS_PER_LOOP = 8;
export const S_LOOP_FRAMES = (() => {
  const span = sBeatFramesRaw[sBeatFramesRaw.length - 1] - sBeatFramesRaw[0];
  const loops = Math.max(1, (sBeatFramesRaw.length - 1) / S_BEATS_PER_LOOP);
  return span / loops;
})();

// 🌑 S6 黑屏保持帧数（在 S_LOOP_FRAMES 之后定义）：
//    48176 帧起保持 7 拍纯黑，白闪延迟同拍数再开始。
export const S6_MP4_BLACK_HOLD_FRAMES = Math.round(
  S6_MP4_BLACK_HOLD_BEATS * (S_LOOP_FRAMES / S_BEATS_PER_LOOP)
);

// 拍索引 → 相对 S BGM 零点的帧
export const sBeatIndexToFrame = (idx: number): number => {
  if (idx < 0) return idx * (S_LOOP_FRAMES / S_BEATS_PER_LOOP);
  const loop = Math.floor(idx / S_BEATS_PER_LOOP);
  const within = idx % S_BEATS_PER_LOOP;
  const beat =
    within < sBeatFramesRaw.length
      ? sBeatFramesRaw[within]
      : within * (S_LOOP_FRAMES / S_BEATS_PER_LOOP);
  return loop * S_LOOP_FRAMES + beat;
};

// 第一个 ≥ taFrame（相对 S BGM 零点）的拍索引
export const sNextBeatIndexAt = (taFrame: number): number => {
  const t = Math.max(0, taFrame);
  const loop = Math.floor(t / S_LOOP_FRAMES);
  const pos = t - loop * S_LOOP_FRAMES;
  let within = 0;
  while (within < S_BEATS_PER_LOOP && sBeatFramesRaw[within] < pos - 1e-6) within++;
  return loop * S_BEATS_PER_LOOP + within;
};

// 🎴 16 拍卡块节奏：0出现 / 4、12拍闪光+震动 / 8拍抬起 / 16拍飞出
export const S_CARD_BEATS_PER_JOKER = 16;   // 两个 8 拍循环
export const S_CARD_LIFT_BEAT = 8;          // 第 8 拍抬起，clamp 保持到第 16 拍飞出
export const S_CARD_PULSE_BEATS = [4, 12];  // 卡牌闪光+震动（相对卡块起点的拍数）

// 轮换组视频过渡常量（与开场第一个视频 ⑤ 分开调）
export const S_ROT_VIDEO_FLASH_IN_FRAMES = 8;   // 视频出现前白闪淡入
export const S_ROT_VIDEO_FLASH_HOLD_FRAMES = 4; // 满白保持（视频在满白下切入）
export const S_ROT_VIDEO_FADE_OUT_FRAMES = 15;  // 视频末尾透明度 1→0

export interface SVJokerVideoCfg {
  jokerId: string;
  videoFile?: string;
  /** 视频出现帧（绝对全局帧）；留空 = 自动接上一卡块飞出帧（= 原切换拍，
   *  白闪正好卡在切换帧，渐黑往前倒推与正常轮换重叠）。
   *  ⚠️ 显式指定会把上一槽飞出帧钉到本帧（弹飞切换在视频下层完成，被遮住） */
  videoStartFrame?: number;
  /** 视频实际帧数（剪好后填） */
  videoFrames?: number;
  /** 视频后占位帧：把卡块起点推后吸附到目标节拍（0 = 吸附最近节拍） */
  padAfterFrames?: number;
  /** 🎚️ 视频后占位节拍数（与 padAfterFrames 相加）：空 N 拍再进卡块吸附。
   *    0 = 播完直接吸附最近下一拍；N = 从"视频结束帧"再空 N 个节拍。
   *    想精确空到第 k 拍（相对 S BGM 零点）再进卡块：
   *      padAfterFrames = S_TA0_FRAME + sBeatIndexToFrame(k) - S2_MP4_EXIT_CUT_FRAME */
  padAfterBeats?: number;
  /** 🎥 完整入场（仅槽 ≥1 生效）：渐暗黑屏 + 白方块 + 三段白闪（S1 同款）。
   *    未设置 = 轻量白闪入场（S_ROT_VIDEO_FLASH_*） */
  fullEntrance?: boolean;
  /** 🌑 黑屏保持拍数（S6 用 7 拍）：渐黑 60 帧照旧在 videoStartFrame 完成
   *    （不提前）；完成后保持纯黑 N 拍（videoStartFrame 帧 = 全黑帧而非白闪），
   *    白闪淡入延迟 N 拍再开始，视频在满白（+15 帧）切入。
   *    0 / 缺省 = 旧行为：渐黑完成即白闪，视频在 videoStartFrame 切入。 */
  blackHoldBeats?: number;
}

export const S_VIDEO_ENTRIES: SVJokerVideoCfg[] = [
  // 槽0 = 开场第一个视频（用 ⑤ 的独立常量渲染；这里的 videoFrames 只用于时间轴推算）
  {
    jokerId: "j_hanging_chad",
    videoFile: "S1.MP4",
    videoStartFrame: S_MP4_APPEAR_FRAME,
    videoFrames: S1_MP4_DURATION_FRAMES,
    // 🕳 空帧拍序：视频播完后多空 N 帧，再把卡块起点吸附到最近的 S BGM 节拍。
    //    0 = 播完直接吸附最近下一拍（现状）。
    padAfterFrames: -90,
  },
  // 🎥 槽5 j_trousers 出场视频（S1 同款完整入场；fullEntrance 由 SVideoEntrance 渲染）。
  //    42527 = j_constellation 飞出帧（视频盖住飞出，震动/切卡音效自动抑制）。
  //    视频播放期间节拍轮换整体后移；播完后按 padAfterFrames+padAfterBeats 占位吸附节拍。
  {
    jokerId: "j_trousers",
    videoFile: "S2.MP4",
    videoStartFrame: S2_MP4_APPEAR_FRAME,
    videoFrames: S2_MP4_DURATION_FRAMES,
    padAfterFrames: 0,
    padAfterBeats: -2, // 🎚️ 占位节拍参数：想空 N 拍再进卡块就填 N
    fullEntrance: true,
  },
  // 🎥 j_mail 出场视频（S2 同款完整入场）。
  //    ⚠️ videoStartFrame 留空：自动 = 上一槽（j_trousers）自然飞出帧 = 原切换拍。
  //    白闪正好卡在切换帧；渐黑往前倒推 60 帧与上一卡块尾部重叠，不占时间块。
  //    页面在视频切入帧（= 飞出帧，满白下）才切到 j_mail，不会提前漏卡。
  //    想精确 44023：调 j_trousers 的 padAfterFrames，实际落点打印 S3_MP4_APPEAR_FRAME。
  {
    jokerId: "j_mail",
    videoFile: "S3.MP4",
    videoFrames: S3_MP4_DURATION_FRAMES,
    padAfterFrames: 0,
    padAfterBeats: -4,
    fullEntrance: true,
  },
  // 🎥 j_burnt 出场视频（S3 同款完整入场）。
  //    ⚠️ videoStartFrame 留空：自动 = 上一槽（j_mail）自然飞出帧 = 原切换拍
  //    （目标 ≈ 45182）。白闪正好卡在切换帧；渐黑往前倒推 60 帧与上一卡块
  //    尾部重叠，不占时间块；页面在视频切入帧（= 飞出帧，满白下）才切到
  //    j_burnt，不会提前漏卡。
  //    实际落点打印 S4_MP4_APPEAR_FRAME；偏离 45182 就调 j_mail 的 padAfterBeats。
  {
    jokerId: "j_burnt",
    videoFile: "S4.MP4",
    videoFrames: S4_MP4_DURATION_FRAMES,
    padAfterFrames: 0,
    padAfterBeats: -3, // 🎚️ 想空 N 拍再进卡块就填 N
    fullEntrance: true,
  },
  // 🎥 j_riff_raff 出场视频（S4 同款完整入场）。
  //    ⚠️ videoStartFrame 留空：自动 = 上一槽（j_burnt）自然飞出帧 = 原切换拍
  //    （目标 ≈ 46627）。白闪正好卡在切换帧；渐黑往前倒推 60 帧与上一卡块
  //    尾部重叠，不占时间块；页面在视频切入帧（= 飞出帧，满白下）才切到
  //    j_riff_raff，不会提前漏卡。
  //    实际落点打印 S5_MP4_APPEAR_FRAME；偏离 46627 就调 j_burnt 的 padAfterBeats。
  {
    jokerId: "j_riff_raff",
    videoFile: "S5.MP4",
    videoFrames: S5_MP4_DURATION_FRAMES,
    padAfterFrames: 0,
    padAfterBeats: 0, // 🎚️ 想空 N 拍再进卡块就填 N
    fullEntrance: true,
  },
  // 🎥 j_blueprint 出场视频（S5 同款完整入场 + 白闪延迟 7 拍）。
  //    ⚠️ 渐黑与前面槽一致：48176 - 60 → 48176 完成（不提前）。
  //    48176 帧 = 全黑帧（原来白闪的位置）；纯黑保持 7 拍后白闪才开始，
  //    视频在满白（48176 + 7拍 + 15帧）切入，播放 783 帧，末尾 15 帧渐隐。
  //    videoStartFrame = 48176 显式钉住：上一槽 j_riff_raff 飞出帧被钉到本帧，
  //    弹飞/切卡音效在全黑+满白+视频下层完成，被自动抑制。
  {
    jokerId: "j_blueprint",
    videoFile: "S6.MP4",
    videoStartFrame: 48176,
    videoFrames: S6_MP4_DURATION_FRAMES,
    padAfterFrames: 0,
    padAfterBeats: -4,
    fullEntrance: true,
    blackHoldBeats: S6_MP4_BLACK_HOLD_BEATS,
  },
  // ⚠️ 其余小丑视频照抄模板加一行（jokerId 必须与 groupConfig S 组一致；
  //    videoStartFrame 留空 = 上一卡块飞出帧；padAfterFrames/padAfterBeats 用来推到目标节拍）
  // { jokerId: "j_brainstorm", videoFile: "S7.MP4", videoFrames: 0, padAfterFrames: 0 },
];

export interface SVExtinctionPhase {
  /** 卡块起点：j_gros_michel 顶替出现（正常弹出，简介栏不显示简介） */
  grosMichelShowStartFrame: number;
  /** +8 拍：源码自毁触发（挤扁 + 已灭绝！）+ 正常轮换 FX */
  squashStartFrame: number;
  /** +12 拍：j_cavendish 正常弹出、正常显示 */
  cavendishShowStartFrame: number;
}

export interface SVRotationSlot {
  index: number;
  jokerId: string;
  videoFile: string | null;
  videoStartFrame: number;
  /** 🎥 视频实际切入帧（白闪满白点）：
   *    无黑屏保持槽 = videoStartFrame；
   *    有黑屏保持槽（S6）= videoStartFrame + blackHoldFrames + 白闪淡入帧。 */
  videoAppearFrame: number;
  videoEndFrame: number;
  cardStartFrame: number; // 卡块起点（吸附 S BGM 节拍，全局帧）
  pulseFrames: number[];  // 🎴 卡牌闪光+震动事件帧（第 4/12 拍，全局帧）
  liftFrame: number;      // +8 拍抬起
  flyFrame: number;       // +16 拍飞出（= 下一槽视频出现帧）
  /** 🎥 完整入场（S1 同款）：渐暗黑屏+白方块+三段白闪+末尾渐隐 */
  entranceFull: boolean;
  /** 完整入场各相位帧（entranceFull=true 时存在；渲染端直接读） */
  entrance?: {
    fadeToBlackStartFrame: number;
    fadeToBlackFrames: number;
    flashFadeInFrames: number;
    flashHoldFrames: number;
    flashFadeOutFrames: number;
    squaresEarlyFrames: number;
    exitFadeFrames: number;
    particleSeed: number;
    /** 🌑 黑屏保持：渐黑完成后保持纯黑的帧数（blackHoldBeats > 0 时 > 0，其余槽 = 0） */
    blackHoldFrames: number;
    /** 黑屏保持起始帧 = 渐黑完成帧 = videoStartFrame（此帧全黑而非白闪） */
    blackHoldStartFrame?: number;
  };
  /** 🌽 灭绝插曲（j_cavendish 槽）：gros_michel 顶替 → +8 自毁+已灭绝 → +12 cavendish 正常弹出 */
  extinction?: SVExtinctionPhase;
}

export const S_ROTATION_SLOTS: SVRotationSlot[] = (() => {
  const sJokers = groups[5].jokers;
  const cfgByJoker = new Map(S_VIDEO_ENTRIES.map((e) => [e.jokerId, e]));
  const slots: SVRotationSlot[] = [];
  let nextStart = S_MP4_APPEAR_FRAME;

  for (let i = 0; i < sJokers.length; i++) {
    const joker = sJokers[i];
    const cfg = cfgByJoker.get(joker.id);
    const hasVideo = !!cfg && !!cfg.videoFile;
    // 🎯 videoStartFrame 留空 = 自动接上一卡块飞出帧（= 原切换拍）：
    //    白闪正好卡在切换帧，渐黑往前倒推与正常轮换重叠，不占时间块。
    const videoStart = hasVideo ? cfg!.videoStartFrame ?? nextStart : nextStart;

    // 🌑 黑屏保持（blackHoldBeats > 0，如 S6 的 7 拍）：
    //    渐黑 60 帧照旧在 videoStartFrame 完成（与前面槽一致，不提前）。
    //    完成后保持纯黑 blackHoldFrames 帧（videoStartFrame 帧 = 全黑帧），
    //    白闪淡入延迟到 videoStartFrame + blackHoldFrames 才开始，
    //    视频在满白（+ 白闪淡入 15 帧）切入。
    //    hold = 0（其余槽）：视频在 videoStartFrame 切入（旧行为不变）。
    const blackHoldFrames = Math.round(
      (cfg?.blackHoldBeats ?? 0) * (S_LOOP_FRAMES / S_BEATS_PER_LOOP)
    );
    const videoAppear = hasVideo
      ? videoStart +
        (blackHoldFrames > 0 ? blackHoldFrames + S_MP4_FLASH_FADE_IN_FRAMES : 0)
      : videoStart;
    const videoEnd = hasVideo
      ? videoAppear + Math.max(1, cfg!.videoFrames ?? 0)
      : videoStart;

    // 🎯 显式 videoStartFrame 的视频 = 上一张卡"弹飞切换"的替身：
    //    把上一槽飞出帧钉到视频切入帧，让弹飞发生在视频下层（被视频遮住），
    //    视频期间轮换整体暂停；视频结束后新卡块再从吸附节拍开始。
    //    ⚠️ 不钉住的话，上一槽飞出帧还停在原节拍上（可能在视频结束之后），
    //    视频播完会再完整演一遍"弹飞→切换"，正是当前 bug。
    if (hasVideo && cfg!.videoStartFrame != null && slots.length > 0) {
      const prev = slots[slots.length - 1];
      if (videoStart > prev.cardStartFrame) {
        prev.flyFrame = videoStart; // 钉住：弹飞在视频下层完成
      } else {
        console.warn(
          `[sTimeline] ${joker.id} 的 videoStartFrame(${videoStart}) 早于上一卡块起点(${prev.cardStartFrame})，飞出帧未钉住；请把视频切入帧调到上一卡块之后`
        );
      }
    }

    let cardStart: number;
    let cardBeat: number;
    if (hasVideo) {
      // 🎚️ 视频后占位 = 帧占位 + 节拍占位（padAfterBeats 以整拍为单位后推）
      const pad =
        (cfg!.padAfterFrames ?? 0) +
        (cfg!.padAfterBeats ?? 0) * (S_LOOP_FRAMES / S_BEATS_PER_LOOP);
      cardBeat = sNextBeatIndexAt(Math.max(0, videoEnd + pad - S_TA0_FRAME));
      cardStart = S_TA0_FRAME + sBeatIndexToFrame(cardBeat);
    } else {
      cardBeat = sNextBeatIndexAt(Math.max(0, nextStart - S_TA0_FRAME));
      cardStart = nextStart;
    }

    // 🎴 第 4/12 拍卡牌闪光+震动（绝对全局帧）
    const pulseFrames = S_CARD_PULSE_BEATS.map((b) =>
      S_TA0_FRAME + sBeatIndexToFrame(cardBeat + b)
    );

    const entranceFull = !!cfg?.fullEntrance && hasVideo;

    // 🌽 灭绝插曲：j_cavendish 槽附加 gros_michel 顶替演出相位（绝对全局帧）
    const extinction =
      joker.id === S_EXTINCTION_CAVENDISH_ID
        ? {
            grosMichelShowStartFrame: cardStart,
            squashStartFrame:
              S_TA0_FRAME + sBeatIndexToFrame(cardBeat + S_EXTINCTION_GROS_BEAT),
            cavendishShowStartFrame:
              S_TA0_FRAME + sBeatIndexToFrame(cardBeat + S_EXTINCTION_CAVENDISH_BEAT),
          }
        : undefined;

    slots.push({
      index: i,
      jokerId: joker.id,
      videoFile: cfg?.videoFile ?? null,
      videoStartFrame: videoStart,
      videoAppearFrame: videoAppear,
      videoEndFrame: videoEnd,
      cardStartFrame: cardStart,
      pulseFrames,
      liftFrame: S_TA0_FRAME + sBeatIndexToFrame(cardBeat + S_CARD_LIFT_BEAT),
      flyFrame: S_TA0_FRAME + sBeatIndexToFrame(cardBeat + S_CARD_BEATS_PER_JOKER),
      entranceFull,
      entrance: entranceFull
        ? {
            // 🌑 渐黑与前面槽一致：videoStartFrame - 60 → videoStartFrame 完成。
            //    黑屏保持在渐黑之后，不提前渐黑起点。
            fadeToBlackStartFrame: videoStart - S_MP4_FADE_TO_BLACK_FRAMES,
            fadeToBlackFrames: S_MP4_FADE_TO_BLACK_FRAMES,
            flashFadeInFrames: S_MP4_FLASH_FADE_IN_FRAMES,
            flashHoldFrames: S_MP4_FLASH_HOLD_FRAMES,
            flashFadeOutFrames: S_MP4_FLASH_FADE_OUT_FRAMES,
            squaresEarlyFrames: S_MP4_SQUARES_EARLY_FRAMES,
            exitFadeFrames: S_MP4_EXIT_FADE_FRAMES,
            particleSeed: 7202, // S1 用 7201，轮换槽换种子避免白方块布局重复
            blackHoldFrames,
            blackHoldStartFrame: blackHoldFrames > 0 ? videoStart : undefined,
          }
        : undefined,
      extinction,
    });
    nextStart = slots[slots.length - 1].flyFrame;
  }
  return slots;
})();

// ⑤¾（续）S3.MP4 文档常量：从生成结果反推（videoStart = 上一槽自然飞出帧 = 原切换拍）。
//    核对 / S_BLOCKS / 调试打印用；想精确 44023 就调上一槽 padAfterFrames。
const s3MailSlot = S_ROTATION_SLOTS.find((s) => s.jokerId === "j_mail");
export const S3_MP4_APPEAR_FRAME =
  s3MailSlot?.videoStartFrame ?? S_MP4_APPEAR_FRAME;
export const S3_MP4_EXIT_CUT_FRAME =
  s3MailSlot?.videoEndFrame ?? S3_MP4_APPEAR_FRAME + S3_MP4_DURATION_FRAMES;
export const S3_MP4_FADE_TO_BLACK_START_FRAME =
  S3_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;
export const S3_MP4_EXIT_FADE_START_FRAME =
  S3_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ⑤⁴（续）S4.MP4 文档常量：从生成结果反推（videoStart = 上一槽自然飞出帧 = 原切换拍）。
//    目标 ≈ 45182；偏离就调 j_mail 的 padAfterBeats（±1 拍）。
const s4BurntSlot = S_ROTATION_SLOTS.find((s) => s.jokerId === "j_burnt");
export const S4_MP4_APPEAR_FRAME =
  s4BurntSlot?.videoStartFrame ?? 45182;
export const S4_MP4_EXIT_CUT_FRAME =
  s4BurntSlot?.videoEndFrame ?? S4_MP4_APPEAR_FRAME + S4_MP4_DURATION_FRAMES;
export const S4_MP4_FADE_TO_BLACK_START_FRAME =
  S4_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;
export const S4_MP4_EXIT_FADE_START_FRAME =
  S4_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ⑤⁵（续）S5.MP4 文档常量：从生成结果反推（videoStart = 上一槽自然飞出帧 = 原切换拍）。
//    目标 ≈ 46627；偏离就调 j_burnt 的 padAfterBeats（±1 拍）。
const s5RiffRaffSlot = S_ROTATION_SLOTS.find((s) => s.jokerId === "j_riff_raff");
export const S5_MP4_APPEAR_FRAME =
  s5RiffRaffSlot?.videoStartFrame ?? 46627;
export const S5_MP4_EXIT_CUT_FRAME =
  s5RiffRaffSlot?.videoEndFrame ?? S5_MP4_APPEAR_FRAME + S5_MP4_DURATION_FRAMES;
export const S5_MP4_FADE_TO_BLACK_START_FRAME =
  S5_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;
export const S5_MP4_EXIT_FADE_START_FRAME =
  S5_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ⑤⁶（续）S6.MP4 文档常量：videoStartFrame 显式钉住 48176（上一槽飞出帧被钉到同帧，
//    弹飞在全黑+满白+视频下层完成，音效自动抑制）。
//    渐黑 60 帧照旧 48116→48176（与前面槽一致）→ 48176 帧全黑保持 7 拍
//    → 白闪淡入 15 帧（48176+7拍 起）→ 满白切入 S6.MP4 播放 783 帧 → 末尾 15 帧渐隐。
const s6BlueprintSlot = S_ROTATION_SLOTS.find((s) => s.jokerId === "j_blueprint");
export const S6_MP4_APPEAR_FRAME = 48176; // 切换帧 = 全黑帧（不再白闪）
export const S6_MP4_FLASH_START_FRAME =
  S6_MP4_APPEAR_FRAME + S6_MP4_BLACK_HOLD_FRAMES; // 白闪淡入开始
export const S6_MP4_VIDEO_CUT_FRAME =
  S6_MP4_FLASH_START_FRAME + S_MP4_FLASH_FADE_IN_FRAMES; // 满白视频切入
export const S6_MP4_EXIT_CUT_FRAME =
  s6BlueprintSlot?.videoEndFrame ?? S6_MP4_VIDEO_CUT_FRAME + S6_MP4_DURATION_FRAMES;
export const S6_MP4_FADE_TO_BLACK_START_FRAME =
  S6_MP4_APPEAR_FRAME - S_MP4_FADE_TO_BLACK_FRAMES;
export const S6_MP4_EXIT_FADE_START_FRAME =
  S6_MP4_EXIT_CUT_FRAME - S_MP4_EXIT_FADE_FRAMES;

// ⑤⁷（续）灭绝插曲文档常量（j_cavendish 槽；从生成结果反推：
//    0 拍 gros 顶替 → +8 拍自毁 → +12 拍 cavendish 弹出 → 清屏延后到 BGM 简介前 8 拍）
const sCavendishSlot = S_ROTATION_SLOTS.find(
  (s) => s.jokerId === S_EXTINCTION_CAVENDISH_ID
);
export const S_EXTINCTION_GROS_SHOW_FRAME =
  sCavendishSlot?.extinction?.grosMichelShowStartFrame ?? 0;
export const S_EXTINCTION_SQUASH_START_FRAME =
  sCavendishSlot?.extinction?.squashStartFrame ?? 0;
export const S_EXTINCTION_CAVENDISH_SHOW_FRAME =
  sCavendishSlot?.extinction?.cavendishShowStartFrame ?? 0;

// ============================================================
// ⑤⁸ 🎬 卡文迪什谢幕（灭绝插曲之后接管；轮换冻结在 cavendish）
// ------------------------------------------------------------
// 时间轴（帧由生成结果反推，节拍由 S BGM 网格保证）：
//   · cavendish 弹出（+12 拍）后持续展示，清屏延后到 BGM 简介（蓝字）
//     出现前 8 拍：
//     BGM 简介时间不变 = cavendishShowStartFrame + 32 拍（2 个卡块）；
//     S_CREDITS_CLEAR1_FRAME = S_CREDITS_BLUE_START_FRAME − 8 拍
//     （= cavendishShowStartFrame + 24 拍；旧版 16 拍清屏，延后 8 拍）。
//     清屏 = 屏幕震动 + 只保留卡文迪什卡图 + 两个 UI 容器
//     （参考开场 890 帧样式；卡图维持原位置，不下移）。
//     ⚠️ 清屏不是秒切：被清理内容（雷达/名称简介/价格稀有度）15 帧渐隐，
//        卡图保持原位不闪跳。
//   · 清屏后 8 拍：左侧蓝色文字（BGM 致谢；参考开场 1609 帧
//     body 行样式，无 JIMBO 语音）
//   · 蓝字后 16 拍：左侧黄色文字（制作致谢；参考开场 1370 帧
//     body 行样式，无 JIMBO 语音）
//   · 之后保持清屏状态（不再恢复各容器内容）直到 51656 帧：
//     cavendish 卡图在原位置播放自毁动画（与 gros 同款源码动画
//     + 正常轮换 UI 框震动/元素闪光/cardFan2 音效 + tarot1），
//     并在卡图原位置显示"已灭绝！"文案（与 gros 同款动画）。
// ============================================================
export const S_CREDITS_BEATS_PER_BLOCK = 16;
export const S_CREDITS_BLOCK_FRAMES = Math.round(
  S_CREDITS_BEATS_PER_BLOCK * (S_LOOP_FRAMES / S_BEATS_PER_LOOP)
);
export const S_CREDITS_CLEAR_FADE_FRAMES = 15; // 🎬 被清理内容 15 帧渐隐（卡图保持原位）
// 🎬 BGM 简介（蓝字）锚点：cavendish 弹出后 32 拍（时间不变）。
//    ⚠️ 必须先于 CLEAR1 定义（CLEAR1 引用了它，否则 TDZ 报错）。
export const S_CREDITS_BLUE_START_FRAME =
  S_EXTINCTION_CAVENDISH_SHOW_FRAME + 2 * S_CREDITS_BLOCK_FRAMES;
// 🎬 清屏延后：BGM 简介前 8 拍（= cavendish 弹出后 24 拍；旧版 16 拍）
export const S_CREDITS_CLEAR1_FRAME =
  S_CREDITS_BLUE_START_FRAME - Math.round(S_CREDITS_BLOCK_FRAMES / 2);

// 🎬 黄字锚定蓝字：蓝字后 16 拍（= cavendish 弹出后 48 拍，黄字时间与旧版一致）
export const S_CREDITS_YELLOW_START_FRAME =
  S_CREDITS_BLUE_START_FRAME + S_CREDITS_BLOCK_FRAMES;
export const S_CREDITS_YELLOW_END_FRAME =
  S_CREDITS_BLUE_START_FRAME + 2 * S_CREDITS_BLOCK_FRAMES;
export const S_CAVENDISH_DESTRUCT_FRAME = 51656; // ⚠️ 手动指定（视频 51852 结束，自毁完剩约 3s 黑场）
export const S_CREDITS_BGM_LINES = [
  "BGM:",
  "Balatro OST —— LouisF",
  "Balatro (Main Theme) —— Adam's Orchestral Cover",
];
export const S_CREDITS_CREW_LINES = [
  "制作:",
  "刺鼻的血鸡尾酒",

  "视频仅供娱乐",
];
export const S_CREDITS_BLUE_COLOR = "#3399ff";   // 1609 帧样式（body 蓝）
export const S_CREDITS_YELLOW_COLOR = "#ff9d00"; // 1370 帧样式（body 黄）
export const S_CREDITS_FONT_SIZE = 36;           // 与 JokerPage body 行一致

export const getSRotationSlotAt = (frame: number): SVRotationSlot | null => {
  let found: SVRotationSlot | null = null;
  for (const s of S_ROTATION_SLOTS) {
    if (frame >= s.cardStartFrame) found = s;
    else break;
  }
  return found;
};

// 首卡块起点 = 入场结束（S1.MP4 淡出 + 占位帧后吸附节拍，页面露出）
export const S_ENTRANCE_END_FRAME = S_ROTATION_SLOTS[0].cardStartFrame;

// ============================================================
// 🧹 已废弃兼容保留（UI 下坠/回归已整体移除：S级 UI 不表演，视频直接盖住）
// ============================================================
export const S_UI_DROP_DURATION_FRAMES = 12; // 已废弃
export const S_UI_RETURN_START_FRAME = S_ENTRANCE_END_FRAME; // 已废弃
export const S_ENTRANCE_START_FRAME = S_TA0_FRAME + sec(40); // 原入场锚点（已无动画）
export const S_ENTRANCE_MP4_FRAME = S_MP4_APPEAR_FRAME;
export const S_ENTRANCE_CONFIG = {
  materializeFrames: 30,
  holdFrames: 45,
  dissolveOutFrames: 25,
  scale: 2.2,
}; // 已不再使用
export const S_MP4_APPEAR_FLASH_FRAMES = S_MP4_FLASH_TOTAL_FRAMES;
export const S_MP4_EXIT_FLASH_START_FRAME = S_MP4_EXIT_CUT_FRAME;
export const S_MP4_EXIT_FLASH_FRAMES = S_MP4_EXIT_FADE_FRAMES;
export const S_MP4_APPEAR_DISSOLVE_FRAMES = S_MP4_FLASH_TOTAL_FRAMES;
export const S_MP4_DISSOLVE_START_FRAME = S_MP4_EXIT_CUT_FRAME;
export const S_MP4_DISSOLVE_OUT_FRAMES = S_MP4_EXIT_FADE_FRAMES;
export const S_ROTATION_PLACEHOLDER_FRAMES = 720; // 已废弃（轮换由 S_ROTATION_SLOTS 驱动）

// ⑩ 整片总时长（Root 接线用）
// 🏁 视频结束帧 = S 时间轴 3:56.08（3 分 56 秒零八帧）= S BGM 播放完毕。
//    即 S_TA0_FRAME + 236s + 8 帧 = 37684 + 14168 = 51852。
//    轮换在此期间持续循环；若轮换在此时刻前自然演完，最后一格保持到最后。
export const S_BGM_END_FRAME = S_TA0_FRAME + sec(236) + 8;
export const S_TOTAL_END_FRAME = Math.ceil(S_BGM_END_FRAME);

// ⑪ 块堆积表（从前往后捋时间轴 / 调参核对用）
export interface SBlock {
  key: string;
  start: number;
  end: number;
  note: string;
}
export const S_BLOCKS: SBlock[] = [
  { key: "F末卡飞出+S包弹出", start: S_TAKEOVER_FRAME, end: S_TAKEOVER_FRAME + 15, note: "接管帧" },
  { key: "S包角落漂浮", start: S_TAKEOVER_FRAME, end: S_PACK_START_FRAME, note: "" },
  { key: "包飞向中心", start: S_PACK_START_FRAME, end: S_DISSOLVE_FRAME, note: "S级UI不下坠" },
  { key: "蓄力+爆开", start: S_DISSOLVE_FRAME, end: S_OPENING_POP_FRAME, note: "" },
  { key: "唤灵实体化(中央)", start: S_OPENING_POP_FRAME, end: S_MATERIALIZED_FRAME, note: "S BGM 起点 + 背景缓凝开始" },
  { key: "唤灵中央常驻", start: S_MATERIALIZED_FRAME, end: S_SECOND_SWAP_FRAME, note: "不回角落" },
  { key: "卡1消解", start: S_SECOND_SWAP_FRAME, end: S_SECOND_SWAP_FRAME + S_SECOND_CARD_DISSOLVE_FRAMES, note: "7s 卡1→卡2" },
  { key: "半秒空档", start: S_SECOND_SWAP_FRAME + S_SECOND_CARD_DISSOLVE_FRAMES, end: S_SECOND_APPEAR_FRAME, note: "" },
  { key: "卡2实体化(中央)", start: S_SECOND_APPEAR_FRAME, end: S_SECOND_APPEAR_FRAME + S_SECOND_MATERIALIZE_FRAMES, note: "S级 34分及以上" },
  { key: "卡2中央常驻", start: S_SECOND_APPEAR_FRAME + S_SECOND_MATERIALIZE_FRAMES, end: S_CARD2_DISSOLVE_START_FRAME, note: "" },
  { key: "卡2消解让位", start: S_CARD2_DISSOLVE_START_FRAME, end: S_CARD2_DISSOLVE_END_FRAME, note: "39330→40070 缓慢消解" },
  { key: "背景缓凝", start: S_FREEZE_START_FRAME, end: S_FREEZE_FULL_FRAME, note: "0→7s 渐冻结" },
  { key: "背景缓释恢复", start: S_FREEZE_FULL_FRAME, end: S_UNFREEZE_END_FRAME, note: "7→14s 恢复常速" },
  { key: "背景多段变化", start: S_UNFREEZE_END_FRAME, end: S_BG_SEGMENTS_END_FRAME, note: "14s s0→s1（3s 渐变），其后 s2…s7 加速" },
  { key: "渐暗黑屏(过渡漩涡)", start: S_MP4_FADE_TO_BLACK_START_FRAME, end: S_MP4_APPEAR_FRAME, note: "1s 渐暗到全黑；背景同步缓回 S 组配色" },
  { key: "白方块提前涌现(入场)", start: S_MP4_APPEAR_FRAME - S_MP4_SQUARES_EARLY_FRAMES, end: S_MP4_APPEAR_FRAME, note: "提前35帧生成完" },
  { key: "S1.MP4白闪入场", start: S_MP4_APPEAR_FRAME - S_MP4_FLASH_FADE_IN_FRAMES, end: S_MP4_APPEAR_FRAME + S_MP4_FLASH_HOLD_FRAMES + S_MP4_FLASH_FADE_OUT_FRAMES, note: "15帧淡入→保持8帧(切入视频)→12帧淡出" },
  { key: "全屏MP4", start: S_MP4_APPEAR_FRAME, end: S_MP4_EXIT_CUT_FRAME, note: "S1.MP4（时长占位待对齐）" },
  { key: "MP4 15帧淡出退场", start: S_MP4_EXIT_FADE_START_FRAME, end: S_MP4_EXIT_CUT_FRAME, note: "取消白闪退场：视频透明度1→0" },
  { key: "卡块1(hanging_chad)", start: S_ROTATION_SLOTS[0].cardStartFrame, end: S_ROTATION_SLOTS[0].flyFrame, note: "16拍：0出现/4、12拍卡牌闪光+震动/8拍抬起/16拍飞出" },
  { key: "S2.MP4完整入场(j_trousers)", start: S2_MP4_FADE_TO_BLACK_START_FRAME, end: S2_MP4_EXIT_CUT_FRAME, note: "42527→42772：黑屏60帧+白方块提前35帧+白闪15/8/12；末尾15帧渐隐；上一张弹飞被钉到42527（视频下层）；轮换整体后移" },
  { key: "S3.MP4完整入场(j_mail)", start: S3_MP4_FADE_TO_BLACK_START_FRAME, end: S3_MP4_EXIT_CUT_FRAME, note: "videoStart=上一槽自然飞出帧（白闪卡在切换拍）；黑屏60帧与上一卡块尾部重叠（不占时间块）；切换发生在满白+视频下；末尾15帧渐隐" },
  { key: "S4.MP4完整入场(j_burnt)", start: S4_MP4_FADE_TO_BLACK_START_FRAME, end: S4_MP4_EXIT_CUT_FRAME, note: "videoStart=上一槽自然飞出帧（白闪卡在切换拍，目标≈45182）；黑屏60帧与上一卡块尾部重叠（不占时间块）；切换发生在满白+视频下；末尾15帧渐隐" },
  { key: "S5.MP4完整入场(j_riff_raff)", start: S5_MP4_FADE_TO_BLACK_START_FRAME, end: S5_MP4_EXIT_CUT_FRAME, note: "videoStart=上一槽自然飞出帧（白闪卡在切换拍，目标≈46627）；黑屏60帧与上一卡块尾部重叠（不占时间块）；切换发生在满白+视频下；末尾15帧渐隐" },
  { key: "S6.MP4完整入场(j_blueprint)", start: S6_MP4_FADE_TO_BLACK_START_FRAME, end: S6_MP4_EXIT_CUT_FRAME, note: "渐黑60帧照旧48116→48176；48176=全黑帧保持7拍；白闪延迟7拍(48176+7拍起淡入15帧)；满白切入播放783帧；末尾15帧渐隐" },
  ...(sCavendishSlot?.extinction
    ? [
        { key: "gros_michel顶替出现(无简介)", start: sCavendishSlot.extinction.grosMichelShowStartFrame, end: sCavendishSlot.extinction.squashStartFrame, note: "卡块起点→+8拍：正常弹出+切换FX；简介栏不显示小丑简介；+4拍照常脉冲" },
        { key: "gros自毁+正常轮换FX", start: sCavendishSlot.extinction.squashStartFrame, end: sCavendishSlot.extinction.squashStartFrame + S_EXTINCTION_REMOVE_DELAY_FRAMES, note: "+8拍：UI框震动+UI元素闪光+cardFan2+tarot1；T.r=-0.2倾斜；juice_up(0.3,0.4)；pinch.x挤扁10帧(阴影随卡)；drag飞出，0.3s(18帧)移除" },
        { key: "已灭绝！(k_extinct_ex)", start: sCavendishSlot.extinction.squashStartFrame, end: sCavendishSlot.extinction.squashStartFrame + S_EXTINCTION_TEXT_SHOW_FRAMES, note: "文案按源码=\"已灭绝！\"；2帧渐显+仅文字容器震动+逐字1.3倍维持1帧+末尾2帧渐隐" },
         { key: "cavendish正常弹出+完整24拍", start: sCavendishSlot.extinction.cavendishShowStartFrame, end: S_CREDITS_CLEAR1_FRAME, note: "+12拍：正常弹出+完整切换FX；+16拍最后一处节拍脉冲；清屏延后至BGM简介前8拍（共展示24拍）" },
      ]
    : []),
  { key: "谢幕清屏(屏幕震动)", start: S_CREDITS_CLEAR1_FRAME, end: S_CREDITS_BLUE_START_FRAME, note: "BGM简介前8拍：屏幕震动+清屏，仅卡文迪什图+两个UI容器（参考开场890帧样式；卡图位置不变）；被清理内容15帧渐隐" },
   { key: "蓝色致谢(BGM)", start: S_CREDITS_BLUE_START_FRAME, end: S_CREDITS_YELLOW_START_FRAME, note: "左侧蓝字 BGM 致谢（参考1609帧样式，无JIMBO语音）" },
  { key: "黄色致谢(制作)", start: S_CREDITS_YELLOW_START_FRAME, end: S_CREDITS_YELLOW_END_FRAME, note: "左侧黄字 制作致谢（参考1370帧样式，无JIMBO语音）" },
  { key: "保持清屏(cavendish常驻)", start: S_CREDITS_YELLOW_END_FRAME, end: S_CAVENDISH_DESTRUCT_FRAME, note: "维持清屏状态，不再恢复各容器内容；轮换冻结在 cavendish" },
  { key: "cavendish自毁(显示文案)", start: S_CAVENDISH_DESTRUCT_FRAME, end: S_CAVENDISH_DESTRUCT_FRAME + S_EXTINCTION_REMOVE_DELAY_FRAMES, note: "51656：卡图在原位置自毁（同gros：倾斜/juice/挤扁/飞出）+正常轮换FX；卡图原位置显示'已灭绝！'；51852 视频结束" },
    { key: "轮换循环(视频块+卡块)", start: S_ROTATION_SLOTS[0].cardStartFrame, end: S_ROTATION_SLOTS[S_ROTATION_SLOTS.length - 1].flyFrame, note: "见 S_VIDEO_ENTRIES / S_ROTATION_SLOTS" },
  { key: "🏁 Sbgm播完结束视频", start: S_BGM_END_FRAME, end: S_BGM_END_FRAME, note: "S 时间轴 3:56.08 = S_TA0 + 236s + 8帧 = 51852；视频在此截止" },
];