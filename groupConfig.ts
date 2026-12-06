import { jokers } from './jokersData';
import { Joker } from './jokerTypes';
import { beatFrames as rawBeatFrames } from './bgmBeats';

// ============================================================
// 🎛️ 【每组节拍循环 / 飞出方式调节面板】
// ------------------------------------------------------------
// beatsPerJokerByGroup[组]：该组每张小丑循环几拍。
//    到达该拍数时轮换下一张。
// liftModeByGroup[组]：
//    'lift'   = 新效果：0拍出现 → liftOffset 拍抬起（上移20px，投影不动）
//               → beatsPerJoker 拍飞出轮换下一张
//    'direct' = 旧版效果：0拍出现 → beatsPerJoker 拍直接飞出轮换，不抬起
// liftOffsetBeatsByGroup[组]：lift 模式下第几拍抬起（必须 < 该组 beatsPerJoker）
// ------------------------------------------------------------
// 💡 当前默认：D/S 组用"抬起后飞出"，其余组用旧版"直接飞出"以压缩总时长。
//    想恢复全片"抬起后飞出"节奏，把 C/B/A/F 改为 'lift' 并给足 beatsPerJoker 即可。
// ============================================================
export type LiftMode = 'lift' | 'direct';

const beatsPerJokerByGroup: Record<GroupLevel, number> = {
  D: 7,
  C: 7,
  B: 7,
  A: 7,
  F: 7,
  S: 8,
};

const liftModeByGroup: Record<GroupLevel, LiftMode> = {
  D: 'direct',
  C: 'direct',
  B: 'direct',
  A: 'direct',
  F: 'direct',
  S: 'lift',
};

const liftOffsetBeatsByGroup: Record<GroupLevel, number> = {
  D: 7,
  C: 4,
  B: 4,
  A: 4,
  F: 4,
  S: 4,
};

// ============================================================
// 组过渡动画占位时长（帧），实际过渡约 240 帧
// ============================================================
export const GROUP_TRANSITION_DURATION = 240;

// ============================================================
// 🎵 BGM 时间轴零点 Ta0（全局帧）
// BGM 因开场白光音效顺延至第 408 帧才开始播放。
// 所有小丑切换都在 Ta 时间轴（= 全局帧 - TA0_FRAME）上读取
// bgmBeats.ts 的节拍序列，保证与音乐严格同步。
// ⚠️ 此值必须与 JokerPage.tsx 的 INTRO_TIMING_CONFIG.bgmStart 一致
// （该处已改为 TA0_FRAME / 60，请勿再手改 6.8）。
// ============================================================
export const TA0_FRAME = 408;

// ============================================================
// 🎬 开场动画结束帧（全局帧）
// 开场（弹卡→标题→介绍→雷达图→总分→来赌吧）完全结束、
// D 组"出场事件"从此处开始的全局帧。
// 旧实现即 introOffsetSeconds=70 → 4200 帧；若调整开场时长请同步修改。
// ============================================================
export const OPENING_END_GLOBAL_FRAME = 3805;

// ============================================================
// BGM 配置
// ============================================================
export const BGM_TRANSITION_RATE = 3;          // 切换过渡速率（此处仅保留，实际硬切）
export const BACKGROUND_TRANSITION_DURATION = 60; // 背景颜色/参数平滑过渡时长（帧）

// 平均拍长（仅用于表前外推兜底）
const AVG_BEAT_FRAMES =
  (rawBeatFrames[rawBeatFrames.length - 1] - rawBeatFrames[0]) /
  (rawBeatFrames.length - 1);

// ============================================================
// 🥁 循环结构推导（bgmBeats.ts = 原版 BGM 连续循环 5 次的录制）
// ============================================================
export const BEATS_PER_LOOP = Math.round((rawBeatFrames.length - 1) / 5);
export const LOOP_FRAMES =
  (rawBeatFrames[rawBeatFrames.length - 1] - rawBeatFrames[0]) / 5;

// 任意拍索引 → Ta 时间轴帧（相对 BGM 起点）。
// 表内使用真实录制的拍点；表外按循环结构外推（而非平均拍长），
// 保证 5 次循环之后仍与 BGM 循环吻合。
export const beatIndexToFrame = (idx: number): number => {
  if (idx < 0) {
    // 表前：平均拍长兜底（正常流程不会用到）
    return rawBeatFrames[0] + idx * AVG_BEAT_FRAMES;
  }
  const loop = Math.floor(idx / BEATS_PER_LOOP);
  const within = idx % BEATS_PER_LOOP;
  if (loop <= 4) {
    return rawBeatFrames[loop * BEATS_PER_LOOP + within];
  }
  return loop * LOOP_FRAMES + rawBeatFrames[within];
};

// 找到 Ta 时间轴上第一个 ≥ targetFrameTa 的拍索引
export const findNextBeatIndex = (targetFrameTa: number): number => {
  const lastIdx = rawBeatFrames.length - 1;
  const lastFrame = rawBeatFrames[lastIdx];

  let extraLoops = 0;
  let t = targetFrameTa;
  if (t > lastFrame) {
    extraLoops = Math.ceil((t - lastFrame) / LOOP_FRAMES);
    t -= extraLoops * LOOP_FRAMES;
  }

  let idx = 0;
  while (idx < rawBeatFrames.length && rawBeatFrames[idx] < t - 1e-6) {
    idx++;
  }
  if (idx >= rawBeatFrames.length) idx = lastIdx;

  return idx + extraLoops * BEATS_PER_LOOP;
};

// ============================================================
// 等级定义
// ============================================================
export type GroupLevel = 'D' | 'C' | 'B' | 'A' | 'F' | 'S';

export interface GroupColors {
  c1: [number, number, number];
  c2: [number, number, number];
  c3: [number, number, number];
  spin: number;          // 扭动程度（0~1，越大漩涡越剧烈）
  spinSpeed: number;     // 转速倍率（1.0 = 默认速度）
  accent: string;
}

export interface JokerGroup {
  level: GroupLevel;
  label: string;
  scoreRange: string;
  jokers: Joker[];
  bgmOriginal: string;    // 原 BGM 文件（bgm_D）
  bgmVariation?: string;  // 变奏 BGM 文件（D/C/B/A/F 组）
  bgmSpecial?: string;    // 专属 BGM 文件（S 组预留，手动 K 帧时使用）
  beatDelayBeats: number;     // 该组锚点向后偏移的节拍数（整数拍，正=推迟）
  frameOffsetFrames: number;  // 该组整体前后偏移的帧数（±帧微调）
  colors: GroupColors;
}

// ============================================================
// 颜色与背景参数配置（每组可独立调节）
// ============================================================
const groupColors: Record<GroupLevel, GroupColors> = {
  D: {
   c1: [0.80, 0.30, 0.20],
    c2: [1.00, 0.40, 0.20],
    c3: [0.30, 0.30, 0.25],
    spin: 0.03,
    spinSpeed: 0.4,
    accent: '#6a8cff',
  },
  C: {
    c1: [0.90, 0.5, 0.15],
    c2: [1.00, 0.633, 0.20],
    c3: [0.170, 0.30, 0.250],
    spin: 0.1,
    spinSpeed: 0.5,
    accent: '#77dd77',
  },
  B: {
    c1: [0.20, 0.50, 0.80],
    c2: [0.30, 0.55, 0.75],
    c3: [0.10, 0.20, 0.50],
    spin: 0.16,
    spinSpeed: 0.6,
    accent: '#88ccff',
  },
  A: {
    c1: [0.75, 0.9, 0.95],
    c2: [0.30, 0.40, 0.6],
    c3: [0.250, 0.40, 0.5],
    spin: 0.22,
    spinSpeed: 0.7,
    accent: '#ff9955',
  },
  F: {
    c1: [0.30, 0.30, 0.30],
    c2: [0.50, 0.50, 0.50],
    c3: [0.10, 0.10, 0.10],
    spin: 0.02,
    spinSpeed: -0.2,
    accent: '#aaaaaa',
  },
  S: {
    c1: [0.90, 0.25, 0.20],
    c2: [0.15, 0.25, 0.90],
    c3: [0.20, 0.25, 0.45],
    spin: 0.3,
    spinSpeed: 2.0,
    accent: '#ffd966',
  },
};

// ============================================================
// BGM 文件配置
// 原 BGM 统一使用 bgm_D.mp3
// 每组独立变奏 BGM：D->BGM5, C->BGM1, B->BGM2, A->BGM3, F->BGM4
// S 组使用专属 BGM（不使用变奏），后续手动 K 帧时填入 bgmSpecial
// ============================================================
const ORIGINAL_BGM_FILE = 'bgm_D.mp3';
const VARIATION_BGM_FILE: Partial<Record<GroupLevel, string>> = {
  D: 'BGM5.mp3',
  C: 'BGM1.mp3',
  B: 'BGM2.mp3',
  A: 'BGM3.mp3',
  F: 'BGM4.mp3',
  // S: 留空
};

const SPECIAL_BGM_FILE: Partial<Record<GroupLevel, string>> = {
  // S: 's_bgm.mp3',  // S 组专属 BGM，文件就绪后填入
};

// ============================================================
// 🎛️ 每组节拍调参面板
// 1) beatDelayBeats：吸附到"出场事件后最近节拍"后，再向后推几个整数拍
// 2) frameOffsetFrames：在节拍基础上整体前后平移几帧（±帧微调）
// 以上两者每组独立设置，以适应各组开包动画的差异。
// ============================================================
const beatDelayByGroup: Record<GroupLevel, number> = {
  D: 0,
  C: 0,
  B: 0,
  A: 0,
  F: 0,
  S: 0,
};

const frameOffsetByGroup: Record<GroupLevel, number> = {
  D: 0,
  C: 0,
  B: 0,
  A: 0,
  F: 0,
  S: 0,
};

// ============================================================
// 📦 【各组开包动画时长调节面板】
// C/B/A/F 组出场开包动画；D 组数值与 JokerPage 中 D 组常量一致。
// intro 总时长 = cornerFloatFrames + 固定相位 + cornerWaitFrames
//   固定相位 = fly + dissolve + pop + hold + return
// ⚠️ 修改此面板后，对应组首张小丑会自动吸附到动画结束后的最近节拍，
//    不会推挤后续时间轴。
// ⚠️ cornerFloatFrames 建议 ≥ 1 拍长（约 30 帧），否则包飞向中心可能
//    早于组切换帧（背景色跳变）。
// ============================================================
export interface PackOpeningTiming {
  cornerFloatFrames: number;        // 补充包出现 → 飞向屏幕中心
  flyDurationFrames: number;        // 包飞向中心
  dissolveDurationFrames: number;   // 消解总时长（= 蓄力 + 爆开）
  buildupFrames: number;            // 蓄力（抖动渐强 + dissolve→0.3）
  openingPopDurationFrames: number; // 开场牌弹出
  holdDurationFrames: number;       // 开场牌中央停留
  materializeFrames: number;        // 开场牌实体化（dissolve 1→0）
  returnDurationFrames: number;     // 开场牌回角落 + UI 回归
  cornerWaitFrames: number;         // 回角落后的最短等待
}

export const PACK_OPEN_TIMING: Record<GroupLevel, PackOpeningTiming> = {
  D: {
    cornerFloatFrames: 0, // D 组包飞帧由 JokerPage 从首卡帧倒推，此项不使用
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 170,
  },
  C: {
    cornerFloatFrames: 110,
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 150,
  },
  B: {
    cornerFloatFrames: 110,
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 150,
  },
  A: {
    cornerFloatFrames: 110,
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 140,
  },
  F: {
    cornerFloatFrames: 110,
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 140,
  },
  S: {
    // S 组开场动画后续单独实现，此处仅占位
    cornerFloatFrames: 150,
    flyDurationFrames: 12,
    dissolveDurationFrames: 85,
    buildupFrames: 60,
    openingPopDurationFrames: 15,
    holdDurationFrames: 90,
    materializeFrames: 30,
    returnDurationFrames: 12,
    cornerWaitFrames: 170,
  },
};

// 开包组（C/B/A/F）：用开包动画取代旧的组过渡动画；S 组仍走标准过渡
export const isPackIntroGroup = (level: GroupLevel): boolean =>
  level === 'C' || level === 'B' || level === 'A' || level === 'F';

export const getPackFixedDurationFrames = (level: GroupLevel): number => {
  const t = PACK_OPEN_TIMING[level];
  return (
    t.flyDurationFrames +
    t.dissolveDurationFrames +
    t.openingPopDurationFrames +
    t.holdDurationFrames +
    t.returnDurationFrames
  );
};

const getPackTotalIntroFrames = (level: GroupLevel): number => {
  const t = PACK_OPEN_TIMING[level];
  return (
    t.cornerFloatFrames +
    getPackFixedDurationFrames(level) +
    t.cornerWaitFrames
  );
};

// 分组载入动画时长（帧）：开包组 = 角落漂浮 + 开包固定相位 + 回角落等待
const groupIntroDurationsFrames: Partial<Record<GroupLevel, number>> = {
  // D: 0 — D 组开包时间轴由 JokerPage 从首卡帧倒推，不在此处配置
  C: getPackTotalIntroFrames('C'),
  B: getPackTotalIntroFrames('B'),
  A: getPackTotalIntroFrames('A'),
  F: getPackTotalIntroFrames('F'),
};
const getGroupIntroDuration = (level: GroupLevel): number =>
  groupIntroDurationsFrames[level] ?? 0;

// ============================================================
// 手动分组（直接写死 ID，顺序 = 播放顺序）
// 除了 F 组，其他组内顺序为升序（分数从低到高）
// ============================================================
const groupJokerIdsRaw: Record<GroupLevel, string[]> = {
  S: [
    'j_cavendish',      // 41
        'j_blueprint',      // 41
    'j_brainstorm',     // 38
    'j_vagabond',       // 37
        'j_riff_raff',      // 37
    'j_yorick',         // 37
    'j_hologram',       // 35
        'j_burnt',          // 35
    'j_certificate',    // 35
        'j_mail',           // 35
    'j_blackboard',     // 35
    'j_stuntman',       // 35
        'j_trousers',       // 35
    'j_constellation',  // 34
    'j_midas_mask',     // 34
    'j_wee',            // 34
    'j_perkeo',         // 34
        'j_hanging_chad',   // 34
  ],
  A: [

    'j_campfire',       // 33
        'j_trading',        // 33
    'j_caino',          // 33
    'j_mime',           // 33
    'j_triboulet',      // 32
    'j_card_sharp',     // 32
    'j_supernova',      // 32
    'j_business',       // 32
    'j_obelisk',        // 32
    'j_lucky_cat',      // 32
    'j_baseball',       // 32
    'j_drivers_license',// 32
    'j_fibonacci',      // 31
    'j_ride_the_bus',   // 31
    'j_arrowhead',      // 31
    'j_duo',            // 31
    'j_castle',         // 31
    'j_red_card',       // 31
    'j_rocket',         // 31
    'j_raised_fist',    // 30
    'j_green_joker',    // 30
    'j_abstract',       // 30
    'j_burglar',        // 30
    'j_faceless',       // 30
    'j_runner',         // 30
    'j_vampire',        // 30
    'j_selzer',         // 30
    'j_glass',          // 30
  ],
  B: [
    'j_onyx_agate',     // 29
    'j_half',           // 29
    'j_mystic_summit',  // 29
    'j_space',          // 29
    'j_shoot_the_moon', // 29
    'j_gros_michel',    // 29
    'j_ceremonial',     // 29
    'j_reserved_parking',// 29
    'j_cloud_9',        // 29
    'j_sixth_sense',    // 29
    'j_ramen',          // 29
    'j_steel_joker',    // 29
    'j_ancient',        // 28
    'j_popcorn',        // 28
    'j_blue_joker',     // 28
    'j_stencil',        // 28
    'j_shortcut',       // 28
    'j_ice_cream',      // 28
    'j_odd_todd',       // 28
    'j_seeing_double',  // 28
    'j_acrobat',        // 28
    'j_golden',         // 28
    'j_square',         // 28
    'j_todo_list',      // 28
    'j_cartomancer',    // 28
    'j_turtle_bean',    // 28
    'j_mr_bones',       // 28
  ],
  C: [
    'j_order',          // 27
    'j_trio',           // 27
    'j_chaos',          // 27
    'j_tribe',          // 27
    'j_fortune_teller', // 27
    'j_merry_andy',     // 27
    'j_smiley',         // 26
    'j_even_steven',    // 26
    'j_family',         // 26
    'j_hack',           // 26
    'j_dusk',           // 26
    'j_juggler',        // 26
    'j_astronomer',     // 26
    'j_matador',        // 25
    'j_rough_gem',      // 25
    'j_swashbuckler',   // 25
    'j_chicot',         // 25
    'j_flash',          // 25
    'j_drunkard',       // 25
    'j_troubadour',     // 25
    'j_to_the_moon',    // 25
    'j_jolly',          // 24
    'j_misprint',       // 24
    'j_madness',        // 24
    'j_sock_and_buskin',// 24
    'j_gift',           // 24
    'j_invisible',      // 24
    'j_scholar',        // 23
    'j_scary_face',     // 23
    'j_hallucination',  // 23
    'j_bull',           // 23
    'j_oops',           // 23
  ],
  D: [
     'j_photograph',     // 22
    'j_walkie_talkie',  // 22
    'j_banner',         // 22
    'j_diet_cola',      // 22
    'j_droll',          // 21
    'j_mad',            // 21
    'j_credit_card',    // 21
    'j_bloodstone',     // 21
        'j_sly',            // 21
    'j_egg',            // 21
    'j_luchador',       // 21
    'j_wrathful_joker', // 20
    'j_gluttenous_joker',// 20
    'j_greedy_joker',   // 20
    'j_lusty_joker',    // 20
            'j_zany',       // 20
    'j_crazy',          // 20
    'j_crafty',         // 20
    'j_smeared',        // 20
    'j_joker',          // 20 （清单名：小丑）

    'j_erosion',        // 20
    'j_bootstraps',     // 20
    'j_satellite',      // 20
    'j_dna',            // 20
    'j_throwback',      // 20
    'j_loyalty_card',   // 20
  ],
  F: [
    'j_hit_the_road',   // 19
    'j_delayed_grat',   // 19
    'j_flower_pot',     // 19
    'j_ticket',         // 19
    'j_stone',          // 19
    'j_devious',        // 18
    'j_clever',         // 18
    'j_four_fingers',   // 18
    'j_splash',         // 18
    'j_baron',          // 18
    'j_pareidolia',     // 18
    'j_wily',           // 17
    'j_marble',         // 17
    'j_seance',         // 16
    'j_superposition',  // 15
    'j_hiker',          // 15
    'j_8_ball',         // 10
    'j_idol',           // 7
    'j_ring_master',    // 5
  ],
};

// 组内顺序调整：除 F 组外，其他组内改为升序（分数从低到高）
const groupJokerIds: Record<GroupLevel, string[]> = {
  S: [...groupJokerIdsRaw.S].reverse(),
  A: [...groupJokerIdsRaw.A].reverse(),
  B: [...groupJokerIdsRaw.B].reverse(),
  C: [...groupJokerIdsRaw.C].reverse(),
  D: [...groupJokerIdsRaw.D].reverse(),
  F: groupJokerIdsRaw.F, // F 组保持原样（降序）
};

// ============================================================
// 构建分组数组（按 D -> C -> B -> A -> F -> S 顺序播放）
// ============================================================
const groupOrder: GroupLevel[] = ['D', 'C', 'B', 'A', 'F', 'S'];

const idToJoker = new Map(jokers.map((j) => [j.id, j]));

function scoreRangeForLevel(level: GroupLevel): string {
  switch (level) {
    case 'D': return '20~22分';
    case 'C': return '23~27分';
    case 'B': return '28~29分';
    case 'A': return '30~33分';
    case 'F': return '19分及以下';
    case 'S': return '34分及以上';
  }
}

export const groups: JokerGroup[] = groupOrder.map((level) => {
  const jokerIds = groupJokerIds[level];
  const jokerList = jokerIds
    .map((id) => idToJoker.get(id))
    .filter((j): j is Joker => j !== undefined);

  if (jokerList.length !== jokerIds.length) {
    console.warn(`[groupConfig] ${level} 组有 ID 未匹配到数据`);
  }

  return {
    level,
    label: `${level}级`,
    scoreRange: scoreRangeForLevel(level),
    jokers: jokerList,
    bgmOriginal: ORIGINAL_BGM_FILE,
    bgmVariation: VARIATION_BGM_FILE[level],
    bgmSpecial: SPECIAL_BGM_FILE[level],
    beatDelayBeats: beatDelayByGroup[level],
    frameOffsetFrames: frameOffsetByGroup[level],
    colors: groupColors[level],
  };
});

// ============================================================
// 🕐 时间轴生成（全部在 Ta 时间轴上进行，最后统一 +TA0_FRAME 转全局帧）
//
// 每组首个小丑：吸附到"出场事件结束"后最近的节拍，
// 再用 beatDelayBeats（整数拍）与 frameOffsetFrames（帧）微调。
// 组内小丑：按该组 beatsPerJokerByGroup 逐张排布，跨组连续，无估算漂移。
// ============================================================
const openingEndTa = OPENING_END_GLOBAL_FRAME - TA0_FRAME;

const groupAnchorBeatIndices: number[] = [];
const groupFirstJokerTa: number[] = [];
const groupLastJokerEndTa: number[] = [];

groups.forEach((group, gi) => {
  const beatsPerJoker = beatsPerJokerByGroup[group.level];
  let introEndTa: number;
  if (gi === 0) {
    // D 组出场事件 = 开场结束（后续接入 D 组开包动画时，
    // 在 groupIntroDurationsFrames 里填 D 的时长即可）
    introEndTa = openingEndTa + getGroupIntroDuration(group.level);
  } else {
    introEndTa =
      groupLastJokerEndTa[gi - 1] +
      (isPackIntroGroup(group.level) ? 0 : GROUP_TRANSITION_DURATION) +
      getGroupIntroDuration(group.level);
  }

  const nextBeatIndex = findNextBeatIndex(introEndTa);
  const anchor = nextBeatIndex + group.beatDelayBeats;
  groupAnchorBeatIndices.push(anchor);

  const first =
    beatIndexToFrame(anchor) + group.frameOffsetFrames;
  groupFirstJokerTa.push(first);

  groupLastJokerEndTa.push(
    beatIndexToFrame(anchor + group.jokers.length * beatsPerJoker) +
      group.frameOffsetFrames
  );
});

// 每组末卡结束帧（全局帧）= 下一组补充包出现的节拍（开包组使用）
export const groupLastJokerEndFrames: number[] = groupLastJokerEndTa.map(
  (t) => t + TA0_FRAME
);

// ===== 全局帧（= Ta 帧 + BGM 起点） =====
export const groupJokerStartFrames: number[][] = groups.map((group, gi) => {
  const anchor = groupAnchorBeatIndices[gi];
  const beatsPerJoker = beatsPerJokerByGroup[group.level];
  return group.jokers.map((_, ji) =>
    beatIndexToFrame(anchor + ji * beatsPerJoker) +
    group.frameOffsetFrames +
    TA0_FRAME
  );
});

// ===== 抬起帧：仅 'lift' 模式组才有；'direct' 组全为 null =====
export const groupLiftStartFrames: (number | null)[][] = groups.map((group, gi) => {
  if (liftModeByGroup[group.level] === 'direct') {
    return group.jokers.map(() => null);
  }
  const anchor = groupAnchorBeatIndices[gi];
  const beatsPerJoker = beatsPerJokerByGroup[group.level];
  const liftOffset = liftOffsetBeatsByGroup[group.level];
  return group.jokers.map((_, ji) =>
    beatIndexToFrame(anchor + ji * beatsPerJoker + liftOffset) +
    group.frameOffsetFrames +
    TA0_FRAME
  );
});

// 本组是否使用抬起模式（供切卡时旧卡继承抬起高度，避免 direct 组误抬）
export const groupUsesLift: boolean[] = groups.map(
  (group) => liftModeByGroup[group.level] === 'lift'
);

// 组开始帧 = 首个小丑前移（组过渡动画 + 载入动画），供 UI/BGM 切换使用
export const groupStartFrames: number[] = groups.map((group, gi) => {
  const firstGlobal = groupJokerStartFrames[gi][0];
  if (gi === 0) {
    return firstGlobal - getGroupIntroDuration(group.level);
  }
  return (
    firstGlobal -
    (isPackIntroGroup(group.level) ? 0 : GROUP_TRANSITION_DURATION) -
    getGroupIntroDuration(group.level)
  );
});

export const jokerSwitchFrames: number[] = groupJokerStartFrames.flatMap(
  (startFrames) => startFrames.slice(1)
);

const lastGlobalEnd =
  groupLastJokerEndTa[groups.length - 1] + TA0_FRAME;

export const totalFrames = Math.ceil(lastGlobalEnd + 120);

// ============================================================
// 🔍 调试输出（需要核对时间轴时取消注释）
// ============================================================
// groups.forEach((g, gi) => {
//   console.log(
//     `[${g.level}] ${liftModeByGroup[g.level]} ${beatsPerJokerByGroup[g.level]}拍/张 | ` +
//     `组开始(全局) ${groupStartFrames[gi]} | ` +
//     `首卡(全局) ${groupJokerStartFrames[gi][0]} | ` +
//     `首卡抬起(全局) ${groupLiftStartFrames[gi][0] ?? '—'} | ` +
//     `末卡结束(全局) ${groupLastJokerEndTa[gi] + TA0_FRAME} | ` +
//     `锚点拍索引 ${groupAnchorBeatIndices[gi]}`
//   );
// });