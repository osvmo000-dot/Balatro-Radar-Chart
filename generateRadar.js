// generateRadar.js
const XLSX = require('xlsx');
const fs = require('fs');

// ============================================================
// 1. 小丑名称 → ID 映射（完整 150 个）
// ============================================================
const idMap = {
  '小丑': 'j_joker',
  '贪婪小丑': 'j_greedy_joker',
  '色欲小丑': 'j_lusty_joker',
  '愤怒小丑': 'j_wrathful_joker',
  '暴食小丑': 'j_gluttenous_joker',
  '开心小丑': 'j_jolly',
  '古怪小丑': 'j_zany',
  '疯狂小丑': 'j_mad',
  '狂野小丑': 'j_crazy',
  '滑稽小丑': 'j_droll',
  '奸诈小丑': 'j_sly',
  '狡猾小丑': 'j_wily',
  '聪敏小丑': 'j_clever',
  '阴险小丑': 'j_devious',
  '精明小丑': 'j_crafty',
  '半张小丑': 'j_half',
  '模具小丑': 'j_stencil',
  '四指': 'j_four_fingers',
  '哑剧演员': 'j_mime',
  '信用卡': 'j_credit_card',
  '仪式匕首': 'j_ceremonial',
  '旗帜': 'j_banner',
  '神秘之峰': 'j_mystic_summit',
  '大理石小丑': 'j_marble',
  '积分卡': 'j_loyalty_card',
  '八号球': 'j_8_ball',
  '印错小丑': 'j_misprint',
  '黄昏': 'j_dusk',
  '致胜之拳': 'j_raised_fist',
  '混沌小丑': 'j_chaos',
  '斐波那契': 'j_fibonacci',
  '钢铁小丑': 'j_steel_joker',
  '恐怖面孔': 'j_scary_face',
  '抽象小丑': 'j_abstract',
  '延迟满足': 'j_delayed_grat',
  '烂脱口秀演员': 'j_hack',
  '幻视': 'j_pareidolia',
  '大麦克香蕉': 'j_gros_michel',
  '偶数史蒂文': 'j_even_steven',
  '奇数托德': 'j_odd_todd',
  '学者': 'j_scholar',
  '名片': 'j_business',
  '超新星': 'j_supernova',
  '搭乘巴士': 'j_ride_the_bus',
  '太空小丑': 'j_space',
  '鸡蛋': 'j_egg',
  '窃贼': 'j_burglar',
  '黑板': 'j_blackboard',
  '跑步选手': 'j_runner',
  '冰淇淋': 'j_ice_cream',
  'DNA': 'j_dna',
  '飞溅': 'j_splash',
  '蓝色小丑': 'j_blue_joker',
  '第六感': 'j_sixth_sense',
  '星座': 'j_constellation',
  '徒步者': 'j_hiker',
  '无面小丑': 'j_faceless',
  '绿色小丑': 'j_green_joker',
  '叠加态': 'j_superposition',
  '待办清单': 'j_todo_list',
  '卡文迪什': 'j_cavendish',
  '老千小丑': 'j_card_sharp',
  '红牌': 'j_red_card',
  '疯狂': 'j_madness',
  '方形小丑': 'j_square',
  '通灵': 'j_seance',
  '乌合之众': 'j_riff_raff',
  '吸血鬼': 'j_vampire',
  '捷径': 'j_shortcut',
  '全息影像': 'j_hologram',
  '流浪者': 'j_vagabond',
  '男爵': 'j_baron',
  '9霄云外': 'j_cloud_9',
  '九霄云外': 'j_cloud_9', // 别名
  '火箭': 'j_rocket',
  '方尖石塔': 'j_obelisk',
  '迈达斯面具': 'j_midas_mask',
  '摔跤手': 'j_luchador',
  '照片': 'j_photograph',
  '礼品卡': 'j_gift',
  '黑龟豆': 'j_turtle_bean',
  '侵蚀': 'j_erosion',
  '私人车位': 'j_reserved_parking',
  '邮件回扣': 'j_mail',
  '邮件回购': 'j_mail', // 别名
  '冲向月球': 'j_to_the_moon',
  '冲上月球': 'j_to_the_moon', // 别名
  '幻觉': 'j_hallucination',
  '占卜师': 'j_fortune_teller',
  '杂耍师': 'j_juggler',
  '醉汉': 'j_drunkard',
  '石头小丑': 'j_stone',
  '黄金小丑': 'j_golden',
  '招财猫': 'j_lucky_cat',
  '棒球卡': 'j_baseball',
  '斗牛': 'j_bull',
  '零糖可乐': 'j_diet_cola',
  '交易卡': 'j_trading',
  '闪示卡': 'j_flash',
  '爆米花': 'j_popcorn',
  '备用裤子': 'j_trousers',
  '古老小丑': 'j_ancient',
  '拉面': 'j_ramen',
  '对讲机': 'j_walkie_talkie',
  '苏打水': 'j_selzer',
  '城堡': 'j_castle',
  '微笑表情': 'j_smiley',
  '篝火': 'j_campfire',
  '黄金门票': 'j_ticket',
  '骷髅先生': 'j_mr_bones',
  '杂技演员': 'j_acrobat',
  '喜与悲': 'j_sock_and_buskin',
  '侠盗': 'j_swashbuckler',
  '游吟诗人': 'j_troubadour',
  '吟游诗人': 'j_troubadour', // 别名
  '证书': 'j_certificate',
  '模糊小丑': 'j_smeared',
  '回溯': 'j_throwback',
  '未断选票': 'j_hanging_chad',
  '璞玉': 'j_rough_gem',
  '血石': 'j_bloodstone',
  '箭头': 'j_arrowhead',
  '缟玛瑙': 'j_onyx_agate',
  '玻璃小丑': 'j_glass',
  '马戏团长': 'j_ring_master',
  '花盆': 'j_flower_pot',
  '蓝图': 'j_blueprint',
  '小小丑': 'j_wee',
  '快乐安迪': 'j_merry_andy',
  '六六大顺': 'j_oops',
  '偶像': 'j_idol',
  '重影': 'j_seeing_double',
  '斗牛士': 'j_matador',
  '上路吧杰克': 'j_hit_the_road',
  '二重奏': 'j_duo',
  '三重奏': 'j_trio',
  '一家人': 'j_family',
  '秩序': 'j_order',
  '部落': 'j_tribe',
  '特技演员': 'j_stuntman',
  '隐形小丑': 'j_invisible',
  '头脑风暴': 'j_brainstorm',
  '卫星': 'j_satellite',
  '射月': 'j_shoot_the_moon',
  '驾驶执照': 'j_drivers_license',
  '驾照': 'j_drivers_license', // 别名
  '卡牌术士': 'j_cartomancer',
  '天文学家': 'j_astronomer',
  '烧焦小丑': 'j_burnt',
  '提靴带': 'j_bootstraps',
  '卡尼奥': 'j_caino',
  '特里布莱': 'j_triboulet',
  '约里克': 'j_yorick',
  '希科': 'j_chicot',
  '帕奇欧': 'j_perkeo',
};

// ============================================================
// 2. 读取 Excel 文件
// ============================================================
const workbook = XLSX.readFile('工作簿1.xlsx');
const sheetName = workbook.SheetNames[0]; // 取第一个工作表
const sheet = workbook.Sheets[sheetName];
const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }); // 以数组形式读取

// 跳过表头（第一行）
const dataRows = rows.slice(1);

// ============================================================
// 3. 解析并生成数据对象
// ============================================================
const output = {};
const notFound = [];

for (const row of dataRows) {
  if (!row || row.length === 0 || !row[0]) continue;

  const name = String(row[0]).trim();
  const id = idMap[name];

  if (!id) {
    notFound.push(name);
    continue;
  }

  const score = parseInt(row[1]) || 0;
  const startVal = parseInt(row[2]) || 0;
  const startNote = String(row[3] || '').trim();
  const transVal = parseInt(row[4]) || 0;
  const transNote = String(row[5] || '').trim();
  const generalVal = parseInt(row[6]) || 0;
  const generalNote = String(row[7] || '').trim();
  const valueVal = parseInt(row[8]) || 0;
  const valueNote = String(row[9] || '').trim();
  const stableVal = parseInt(row[10]) || 0;
  const stableNote = String(row[11] || '').trim();
  const gainLossVal = parseInt(row[12]) || 0;
  const gainLossNote = String(row[13] || '').trim();

  // BOSS 列：可能为空，也可能有多个 BOSS，用 "，" 分隔
  const bossGood = String(row[14] || '无').trim() || '无';
  const bossBad = String(row[15] || '无').trim() || '无';
  const bossPressure = String(row[16] || '无').trim() || '无';

  // 👇 新增：额外加分（R 列，索引 17）
  const extraScore = parseInt(row[17]) || 0;

  const stats = [
    { label: '数值', value: valueVal, note: valueNote },
    { label: '启动', value: startVal, note: startNote },
    { label: '泛用', value: generalVal, note: generalNote },
    { label: '稳定', value: stableVal, note: stableNote },
    { label: '过渡', value: transVal, note: transNote },
    { label: '损益', value: gainLossVal, note: gainLossNote },
  ];

  const bosses = [
    { name: '克制 BOSS', level: bossGood },
    { name: '天敌 BOSS', level: bossBad },
    { name: '承压 BOSS', level: bossPressure },
  ];

  // 👇 修改：加入 extraScore
  output[id] = { score, stats, bosses, extraScore };
}

// ============================================================
// 4. 生成 TypeScript 文件
// ============================================================
const tsContent = `// src/jokerRadarData.ts
// 此文件由脚本自动生成，请勿手动修改
import { JokerStats, JokerBossRelation } from './jokerTypes';

export interface JokerRadarEntry {
  stats: JokerStats[];
  bosses: JokerBossRelation[];
  score: number;
  extraScore: number;  // 👈 新增：额外加分
}

export const jokerRadarMap: Record<string, JokerRadarEntry> = ${JSON.stringify(output, null, 2)};
`;

fs.writeFileSync('jokerRadarData.ts', tsContent, 'utf8');

console.log('✅ 生成成功！');
console.log(`✅ 共解析 ${Object.keys(output).length} 个小丑`);
if (notFound.length > 0) {
  console.log('⚠️ 未找到 ID 的名称：');
  notFound.forEach((n) => console.log('  - ' + n));
}