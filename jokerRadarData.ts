// src/jokerRadarData.ts
// 此文件由脚本自动生成，请勿手动修改
import { JokerStats, JokerBossRelation } from './jokerTypes';

export interface JokerRadarEntry {
  stats: JokerStats[];
  bosses: JokerBossRelation[];
  score: number;
  extraScore: number;  // 👈 新增：额外加分
}

export const jokerRadarMap: Record<string, JokerRadarEntry> = {
  "j_cavendish": {
    "score": 41,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "无需多言"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "无需多言"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "无需多言"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "无需多言"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "无需多言"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无需多言"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_blueprint": {
    "score": 41,
    "stats": [
      {
        "label": "数值",
        "value": 6,
        "note": "可连续触发多个效果"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期太贵，需要其他小丑配合"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_brainstorm": {
    "score": 38,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "难以配合后置倍乘，比蓝图弱"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期太贵，需要其他小丑配合"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_riff_raff": {
    "score": 37,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合前期"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "产品随缘"
      },
      {
        "label": "过渡",
        "value": 6,
        "note": "全能过渡王"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制小丑位"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_vagabond": {
    "score": 37,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合大多数路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "四块时偶尔卡消耗槽"
      },
      {
        "label": "过渡",
        "value": 5,
        "note": "过渡到八注"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制经济，可能卡蓝蜡"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_yorick": {
    "score": 37,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "跨回合+弃牌成长"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "启动慢"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "几乎无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_trousers": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌+出牌成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "导向两对"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 5,
        "note": "强大的单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型但成长值通用"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_stuntman": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "只适合高牌"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "直通高牌但价格稍贵"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型，减手牌上限影响过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_burnt": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "强大的单卡过渡能力，可惜太贵"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "需要弃牌和第一次成牌，变相减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "嘴巴 针"
      }
    ],
    "extraScore": 2
  },
  "j_certificate": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "回合开始时添加至手牌"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "蓝紫金提供辅助作用"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "略微影响牌库和过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_blackboard": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "少量过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期打大牌型，单卡过渡能力较弱"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_hologram": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "消费成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，前期没钱。听一下幻灵包"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "略微影响牌库和过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_mail": {
    "score": 35,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动+局内结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "提供大量即时经济"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_hanging_chad": {
    "score": 34,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要有计分类小丑、增强牌"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期无配合，只能提供些许筹码"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_constellation": {
    "score": 34,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "消费成长"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "数值稍低，且前期没钱"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "经济开销较大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_midas_mask": {
    "score": 34,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "跨回合+过牌启动+出牌成长"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，黄金牌本回合用不了"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_wee": {
    "score": 34,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌启动+出牌成长"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵。前期过牌资源紧张"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制点数但成长值通用"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱"
      }
    ],
    "extraScore": 2
  },
  "j_perkeo": {
    "score": 34,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "离开商店启动"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "大概率启动不了"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_caino": {
    "score": 33,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "改造启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要删牌资源"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "听一下删牌"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "启动前亏小丑位"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_campfire": {
    "score": 33,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "本注内消费成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "需要即时经济"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵，前期用不起"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "经济开销较大，数值会重置"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "公牛"
      }
    ],
    "extraScore": 3
  },
  "j_mime": {
    "score": 33,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型和蓝蜡"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期没配合"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "几乎无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子"
      }
    ],
    "extraScore": 0
  },
  "j_trading": {
    "score": 33,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "局内结算+弃牌启动"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期过牌资源紧张"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "删牌还倒给钱？"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_obelisk": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "跨注启动+出牌成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "对牌型次数和小丑强度都有要求"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "从高牌转型时有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "太贵，前期数值有限"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型，亏小丑位/旧牌型的强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛"
      }
    ],
    "extraScore": 3
  },
  "j_lucky_cat": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "改造+过牌+触发成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合有复用或较多幸运"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "启动太慢"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱"
      }
    ],
    "extraScore": 3
  },
  "j_triboulet": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "除了高牌基本都能打"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "数值太高，但可能鬼抽"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_card_sharp": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "局内第二手启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "前期要打大牌型，出手吃不满"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "眼睛 针"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_supernova": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "全局出牌成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，转小牌型需要另养"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型，成型后成长放缓"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛"
      }
    ],
    "extraScore": 1
  },
  "j_business": {
    "score": 32,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动+局内结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "可能装死，吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速发育"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱"
      }
    ],
    "extraScore": 1
  },
  "j_baseball": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "即时生效/额外小丑位成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要罕见小丑配合"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵，前期很难启动"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制小丑构筑"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_fibonacci": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "大牌型数值很高，小牌型一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡或重触发构筑"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "小概率鬼抽"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "强大的单卡过渡能力，但是太贵"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_arrowhead": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "对子用需改造"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "数值高但贵，可能鬼抽"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "挑衅"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 钩子 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_drivers_license": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "跨注启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要改造资源"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "前期启动不了"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "启动前亏小丑位"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_ride_the_bus": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "出牌成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "部分BOSS有小概率鬼抽"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力但不能保经济。"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制点数，变相减手牌上限，消耗过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "蓝钟 钩子 水 眼睛 镣铐"
      }
    ],
    "extraScore": 1
  },
  "j_duo": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合对子、两对、四条系"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期太贵了"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_castle": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速转小牌型"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "窗口 挑衅 梅花 头部"
      }
    ],
    "extraScore": 2
  },
  "j_red_card": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "消费成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "需要前中期经济"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "有单卡过渡能力但拖累经济"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "经济开销较大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_rocket": {
    "score": 31,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "回合后结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "即时数值低，2块出头"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_selzer": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "适合尾注，需要有计分相关的配合"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "稳定生效但存续时间很短"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，提供少量筹码，持续时间太短"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "变相易腐"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_runner": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌+出牌成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "顺子单走易鬼抽，一般作为小牌型的副牌型使用"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助转小牌型"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型但成长值通用"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_vampire": {
    "score":30,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "改造/过牌启动+出牌成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要改造资源"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，数值低，生效慢"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏增强牌本身的强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_glass": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "针对改造+过牌触发成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要一定针对改造"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期触发不了"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "启动慢亏小丑位，亏玻璃牌本身的强度。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_raised_fist": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合过渡期或小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "大牌型数值随缘"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "有单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "消耗过牌资源。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_green_joker": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "出牌成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力但不能保经济"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏过牌，冲突弃牌触发"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 针 镣铐 嘴巴 鱼"
      }
    ],
    "extraScore": 1
  },
  "j_abstract": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值看填了几个小丑栏"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "即时生效/小丑位成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "后期乏力"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有过渡能力，但需要买其他小丑"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_burglar": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "选择盲注时启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合出牌类构筑"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "高牌以外牌型吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "多了一次过牌，牌序好的话能给点钱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "高牌以外牌型变相减出手，有冲突有配合"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "针"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "嘴巴 眼睛"
      }
    ],
    "extraScore": 0
  },
  "j_faceless": {
    "score": 30,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动+局内结算"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助发育"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物 水"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_onyx_agate": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "同花数值很高，小牌型一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期，终端需要改造"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "强大的单卡过渡能力但太贵"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "梅花"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_half": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "只适合过渡期和过牌需求小的小牌型"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "有单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏过牌、限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "灵媒"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛"
      }
    ],
    "extraScore": 0
  },
  "j_mystic_summit": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "弃牌耗尽启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期或过牌压力小的路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "有单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "变相减出手、消耗过牌资源。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_shoot_the_moon": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期或高牌"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，且有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，鬼抽女王"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型。变相减手牌上限"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "梅花 窗口 头部 挑衅 钩子 眼睛 镣铐 水 绿叶 蓝钟"
      }
    ],
    "extraScore": 1
  },
  "j_ceremonial": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "消耗小丑位成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要空闲小丑位和前中期经济"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力但不能保经济。"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "经济开销较大，成长需要亏小丑格，构筑成型后会锁死成长"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_steel_joker": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "改造成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "需要针对改造资源"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，前期触发不了"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_space": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "即时蠕动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "可能装死"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有演员风险"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_reserved_parking": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动+局内结算"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "可能装死，吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助发育"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子"
      }
    ],
    "extraScore": 1
  },
  "j_sixth_sense": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "一般烧两三张就扔了"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期幻灵牌都还不错"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "变相减出手，卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_ramen": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合过牌压力的情况不大或尾注"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "勉强能用"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏过牌，冲突弃牌触发"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 针 镣铐 嘴巴 鱼"
      }
    ],
    "extraScore": 2
  },
  "j_gros_michel": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "稳定生效，随缘爆炸"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，但很可能没过渡完就炸"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "变相易腐，且无法预测爆炸时间"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_cloud_9": {
    "score": 29,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "回合后结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，辅助快速发育"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_shortcut": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "导向顺子"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "贵，有过渡能力"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏小丑位强度，限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "嘴巴 眼睛"
      }
    ],
    "extraScore": 0
  },
  "j_ancient": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "前置约7.6倍乘，但减少了同花打出次数"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合大牌型或选票，依赖触发和前置倍率"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "贵，有单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型。变相减出手、分散增强牌。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 针 水 嘴巴 梅花 窗口 头部 挑衅 植物 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_turtle_bean": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合大牌型或尾注堆钢铁玻璃"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "稳定生效，但强度一直会降"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，多两手大牌型"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "变相易腐，亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "针 鱼 水 镣铐 巨蟒"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_popcorn": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值有变动，综合看一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "稳定生效，但强度一直会降"
      },
      {
        "label": "过渡",
        "value": 4,
        "note": "有单卡过渡能力"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "变相易腐"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_blue_joker": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合前中期"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "稳定生效，但过牌强度会降"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有过渡能力，可以快速转小牌型"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "强度紧张时亏过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子"
      }
    ],
    "extraScore": 1
  },
  "j_stencil": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "方差巨大，综合看一般。"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期或十字章"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，但太贵"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_ice_cream": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值有变动，综合看一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "稳定生效，但强度一直会降"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有过渡能力"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "变相易腐"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_odd_todd": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡或有配合"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助过渡"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_mr_bones": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "兜底的一次性乘四，可单防紫杯"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "局内最后一手启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "顺风局保险。尾注可以无脑拿"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "一次性稳定生效，但可能在最后一手被绯红之心逮捕"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "多苟一回合"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "触发前后都亏小丑位"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "全BOSS"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "红心"
      }
    ],
    "extraScore": 2
  },
  "j_seeing_double": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合非高牌同花，少量改造资源可稳定出手"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，有过渡能力，但有鬼抽风险"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "梅花"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 镣铐 水 绿叶 植物"
      }
    ],
    "extraScore": 2
  },
  "j_square": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "局内出牌启动/成长"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合配合出牌成长小丑，单养性价比低"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速转小牌型"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制小牌型，影响过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_todo_list": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动+局内结算"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "方差较大"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速发育"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "嘴巴 眼睛"
      }
    ],
    "extraScore": 0
  },
  "j_acrobat": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "小牌型无配合就是一张多彩，有配合可以打一手爆发"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "局内最后一手启动"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有在最后一手被绯红之心逮捕的风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期需要尽量留出牌攒钱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "依赖留牌打最后一手会亏经济。变相减出手、卡过牌。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "眼睛 针"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "红心"
      }
    ],
    "extraScore": 2
  },
  "j_golden": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "回合后结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助发育"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_cartomancer": {
    "score": 28,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "选择盲注触发"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助过渡"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_order": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "只适合过渡期或顺子路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期太贵了，顺子有鬼抽风险"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴"
      }
    ],
    "extraScore": 2
  },
  "j_trio": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "只适合过渡期或四条系路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "前期太贵了，葫芦有鬼抽风险"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "水 针 眼睛"
      }
    ],
    "extraScore": 2
  },
  "j_tribe": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "只适合过渡期或同花系路线"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "太贵，单卡过渡能力弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "针 眼睛 嘴巴"
      }
    ],
    "extraScore": 2
  },
  "j_fortune_teller": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "全局消费成长"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合与塔罗来源配合"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期没数值"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "经济开销较大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_chaos": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值比看起来更高，实际是让最后一次重掷免费"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "构筑成型后作用降低"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速搭建构筑"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度，遇到租用可以白嫖"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_merry_andy": {
    "score": 27,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "即时生效不兼容蓝图"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合蓝蜡或过牌压力大的情况"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，辅助增加过牌量"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "减手牌上限"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "针 鱼  镣铐 巨蟒"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_family": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "数值很高"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌启动+改造启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只适合四条系路线"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "易鬼抽"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期太贵了，裸四条鬼抽风险很大"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 镣铐 水 鱼 针"
      }
    ],
    "extraScore": 2
  },
  "j_hack": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "需要对应点数有增强牌或小丑配合"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "提供微量筹码"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "变相减出手，卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_smiley": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期或人头牌组"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，但可能会鬼抽"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_even_steven": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "过渡或有重触发"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_dusk": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高。"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "局内最后一手启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "更适合大牌型，需要有计分相关的小丑、增强牌配合"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有在最后一手被绯红之心逮捕的风险"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，前期没配合"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "依赖留牌打最后一手会亏经济。且变相减出手、卡过牌。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "眼睛 针"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "红心 支柱 绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_juggler": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "即时生效不兼容蓝图"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "过牌紧张或找增强牌"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "辅助增加过牌量"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "针 镣铐"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_astronomer": {
    "score": 26,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合大多数路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "刷不刷星球看运气"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵，但星球牌本身就有过渡能力"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_rough_gem": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "局内结算+过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，辅助发育"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "窗口"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱"
      }
    ],
    "extraScore": 1
  },
  "j_chicot": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "紫杯也不过等效*3"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "BOSS房启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "顺风局保险"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "几乎没用"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "不触发时亏一个小丑格"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "全BOSS"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_flash": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "消费成长"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合有优惠劵配合或顺风局"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "数值低且拖累经济"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "经济开销较大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_troubadour": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "即时生效不兼容蓝图"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合大牌型"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "三手大牌型难过1000"
      },
      {
        "label": "损益",
        "value": 1,
        "note": "亏小丑位强度、减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "镣铐"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_matador": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "方差极大"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "局内结算"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "一般本注能触发才拿"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "描述欺诈，很多BOSS触发不了"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "贵，方差极大"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_swashbuckler": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "即时生效/额外小丑位成长"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "数值低，有配合凑合用"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "过渡能力弱，需要其他小丑配合"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_drunkard": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "即时生效不兼容蓝图"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合大多数路线"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "辅助增加过牌量"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "针 镣铐"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_to_the_moon": {
    "score": 25,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "回合后结算"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "需要基础经济"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期没钱"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制经济"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "公牛"
      }
    ],
    "extraScore": 0
  },
  "j_madness": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 5,
        "note": "疯掉的约里克"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "进大小盲注时成长"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "裸抓太看运气，有好永恒考虑抓取"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "稳定生效，但随缘烧小丑"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "有过渡能力但太贵"
      },
      {
        "label": "损益",
        "value": 0,
        "note": "倒亏常态小丑构筑强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_scholar": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "需要对应改造"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "易鬼抽"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力但易鬼抽"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 镣铐 水 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_sock_and_buskin": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值较高"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合人头系构筑"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "提供少量筹码"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 0
  },
  "j_invisible": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "上限高下限低"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "跨回合启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "原构筑质量高才值得拿"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "稳定生效，产品随缘且可能有负面"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "太贵，启动慢"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "启动期间亏小丑位强度，可能复制错误目标"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_jolly": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有过渡能力，可转对子"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型，后期强度掉队"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛"
      }
    ],
    "extraScore": 0
  },
  "j_misprint": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "局内蠕动"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "适合小牌型"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "随缘触发"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "有过渡能力但可能装死"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "变相减出手、可能装死"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_gift": {
    "score": 24,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "卖出/节制结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "稳定成长，不稳定兑现"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "听一下侠盗节制"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "触发慢亏一个小丑格"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_bull": {
    "score": 23,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "存钱启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合土豪局"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，前期数值低"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "变相经济开销大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "公牛"
      },
      {
        "name": "承压 BOSS",
        "level": "牙齿"
      }
    ],
    "extraScore": 2
  },
  "j_oops": {
    "score": 23,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "取决于配合数量"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "出现概率词条时启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "需要配合"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期一般没配合"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "能触发负面概率"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "车轮"
      }
    ],
    "extraScore": 0
  },
  "j_scary_face": {
    "score": 23,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "适合过渡或有配合"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助过渡"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_hallucination": {
    "score": 23,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "开包触发"
      },
      {
        "label": "泛用",
        "value": 4,
        "note": "需要基础经济"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "随缘触发"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期没钱开包，发力晚一些"
      },
      {
        "label": "损益",
        "value": 5,
        "note": "无负面"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_walkie_talkie": {
    "score": 22,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "有单卡过渡能力，但有鬼抽风险"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制点数"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_banner": {
    "score": 22,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合过渡期"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "金注很难完全不弃牌"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助快速转小牌型"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏过牌，冲突弃牌触发"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "水"
      },
      {
        "name": "承压 BOSS",
        "level": "针 镣铐 嘴巴 鱼"
      }
    ],
    "extraScore": 1
  },
  "j_photograph": {
    "score": 22,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "等效玻璃。一般需要重触发类小丑配合"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "过渡能力弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "略微影响过牌和出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_diet_cola": {
    "score": 22,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "卖出启动"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "值得跳的标签看运气"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "看前期有没有好标签"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏商店成长和局内成长"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_credit_card": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "破产启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只有濒死时才拿，但大部分情况都救不回来。"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "苟延残喘罢了"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "发育需要吃利息，一旦负债很难进入经济循环"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "公牛"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "牙齿"
      }
    ],
    "extraScore": 0
  },
  "j_droll": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合过渡或同花系"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_mad": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合过渡或两对"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_bloodstone": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "平均约三倍的前置倍乘，数值一般"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌蠕动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "有六六或复用才考虑"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "可能装死，吃针对、有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，很不靠谱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "头部"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 镣铐 水 嘴巴 支柱 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_luchador": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "紫杯也不过等效*3"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "BOSS房卖出启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "顺风局保险"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "一次性稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "几乎没用"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "不触发时亏一个小丑格"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "全BOSS"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_egg": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "卖出/节制结算"
      },
      {
        "label": "泛用",
        "value": 5,
        "note": "适合各种路线"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "稳定成长，不稳定兑现"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "听一下匕首侠盗节制"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "触发慢亏一个小丑格"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_sly": {
    "score": 21,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "数值很差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "辅助过渡和转小牌型"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_smeared": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "适合同花系"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，一般够打四手同花"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型，亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 梅花 窗口 头部 挑衅"
      }
    ],
    "extraScore": 0
  },
  "j_joker": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "数值很差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "金注下强度过低，有机会就换掉"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "单卡过渡能力弱但太便宜"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_erosion": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "数值一般"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "删牌成长"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "需要交易卡或前期火祭"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "听一下火祭倒吊"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "冲突加牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_satellite": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "上限高下限低"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "回合后结算+购买星球牌成长"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合有天文学家、星座、方尖碑"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "经济卡要花十几块养才能启动，幽默完了"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_throwback": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "一般就是一张多彩，数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "全局跳标签成长"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "收益跟不上分数增长，越跳越不够"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "又贵又弱，单卡无过渡能力"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏商店成长和局内成长。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 3
  },
  "j_wrathful_joker": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色，变相减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "挑衅"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_gluttenous_joker": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色，变相减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "梅花"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_greedy_joker": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色，变相减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "窗口"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_lusty_joker": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制花色，变相减出手"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "头部"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_crafty": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "一般只在过渡期用"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "过渡能力弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_loyalty_card": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 3,
        "note": "一般的保险，数值不够保紫杯。"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "跨回合蠕动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "比起杂技更接近骷髅，分不够会死在空档，够了往往用不到。"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "稳定“不触发”，等于每注吃一两次针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "能顶一回合"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "空档亏小丑格，变相减出手、卡过牌。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "眼睛 围墙"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "红心"
      }
    ],
    "extraScore": 2
  },
  "j_bootstraps": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "存钱启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合土豪局"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "太贵，前期数值低"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "变相经济开销大"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "公牛"
      },
      {
        "name": "承压 BOSS",
        "level": "牙齿"
      }
    ],
    "extraScore": 1
  },
  "j_zany": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "泛用很差的过渡"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_crazy": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "泛用很差的过渡"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 3,
        "note": "过渡能力稍弱"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_dna": {
    "score": 20,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "强度溢出时导向四条。通常是蓝蜡复制器"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "变相减出手，卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_flower_pot": {
    "score": 19,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "数值高但变相减出手"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "大量过牌启动"
      },
      {
        "label": "泛用",
        "value": 0,
        "note": "约1/4的顺子，1/2的葫芦符合，或者小牌型带飞溅。但这仨在金注都是路边。"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "极易鬼抽"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "贵，鬼抽风险大，变相减出手"
      },
      {
        "label": "损益",
        "value": 1,
        "note": "限制弱势牌型，放大所有过牌BOSS的压力。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 房屋 车轮 鱼 镣铐 嘴巴 支柱 针 标记 蓝钟"
      }
    ],
    "extraScore": 2
  },
  "j_ticket": {
    "score": 19,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 4,
        "note": "局内结算+过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "能配合重触发时才考虑拿"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏黄金牌本身强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 1
  },
  "j_stone": {
    "score": 19,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "改造成长"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "石头牌改造优先度很低"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "贵，数值低，启动慢"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型，污染牌库"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 2
  },
  "j_hit_the_road": {
    "score": 19,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值一般，留弃牌找J会减出手次数"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "过牌弃牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "需要弃牌类增强和改造资源"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，易鬼抽"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵，有鬼抽风险，变相减出手"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "触发需要留弃牌找J，启动时已经出过牌了，左右脑互搏"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "梅花 窗口 头部 挑衅 镣铐 水 绿叶"
      }
    ],
    "extraScore": 3
  },
  "j_delayed_grat": {
    "score": 19,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 2,
        "note": "回合后结算"
      },
      {
        "label": "泛用",
        "value": 3,
        "note": "过牌溢出或太缺钱"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "金注很难完全不弃牌"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "前期要弃牌打大牌型"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏过牌，冲突紫蜡邮件。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "针 镣铐 嘴巴 鱼"
      }
    ],
    "extraScore": 0
  },
  "j_devious": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只适合顺子系"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 2,
        "note": "过渡能力弱"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛  嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_clever": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只适合两对或葫芦"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "两对初始倍率低，过渡能力很弱"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛  钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_four_fingers": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "改善过牌和听牌条件但不改善听牌数，单拿还是鬼抽。"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "贵，容易出手但亏数值"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型，亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_splash": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "数值很差"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "能配合重触发时才考虑拿"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "小牌型提供些许筹码"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_pareidolia": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "本质低配触发，一般也就给人头经济和裸照片用"
      },
      {
        "label": "启动",
        "value": 5,
        "note": "即时生效"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只在有人头系配合且小丑位空余时考虑抓取"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度，打植物、标记拖全牌组下水"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "标记"
      }
    ],
    "extraScore": 0
  },
  "j_baron": {
    "score": 18,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "无配合就是四张钢，不适合金注环境"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 2,
        "note": "适合前置倍率高的小牌型"
      },
      {
        "label": "稳定",
        "value": 2,
        "note": "吃针对，且有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "太贵，易鬼抽，变相减出手"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型。变相减手牌上限"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "植物"
      },
      {
        "name": "承压 BOSS",
        "level": "梅花 窗口 头部 挑衅 钩子 眼睛 镣铐 水 绿叶 蓝钟"
      }
    ],
    "extraScore": 2
  },
  "j_wily": {
    "score": 17,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "只适配四条系路线，但四条系不缺筹码"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "有鬼抽风险"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "过渡能力弱"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "限制牌型"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "眼睛 嘴巴 钩子 镣铐 水"
      }
    ],
    "extraScore": 0
  },
  "j_marble": {
    "score": 17,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 3,
        "note": "回合开始时添加至牌组"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "一般是全息挂件"
      },
      {
        "label": "稳定",
        "value": 5,
        "note": "稳定生效"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "前期打大牌型，而且石头摸不上来"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "发少了摸不着，发多了只能打高牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_seance": {
    "score": 16,
    "stats": [
      {
        "label": "数值",
        "value": 4,
        "note": "好歹是张幻灵牌"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "深度改造/大量过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "捏着花色塔罗，抽到顺子可以现改同花顺。"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "极易鬼抽"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 1,
        "note": "亏小丑位强度。限制弱势牌型。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  },
  "j_superposition": {
    "score": 15,
    "stats": [
      {
        "label": "数值",
        "value": 2,
        "note": "数值较差"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "大量过牌启动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "强度溢出时抓一下，贪几次就可以卖了"
      },
      {
        "label": "稳定",
        "value": 3,
        "note": "易鬼抽"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "印的太少"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "限制牌型。顺子一般删A，左右脑互搏。"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "钩子 镣铐 水 针"
      }
    ],
    "extraScore": 0
  },
  "j_hiker": {
    "score": 15,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "数值很差"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "跨回合+局内出牌启动/成长"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "打12张计分牌都不如教皇塔罗"
      },
      {
        "label": "稳定",
        "value": 4,
        "note": "吃针对"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "数值低，下回合才生效"
      },
      {
        "label": "损益",
        "value": 4,
        "note": "卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "梅花 窗口 头部 挑衅 支柱 绿叶"
      }
    ],
    "extraScore": 2
  },
  "j_8_ball": {
    "score": 10,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "塔罗丑最低，产出率比不过一张紫蜡"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "过牌蠕动"
      },
      {
        "label": "泛用",
        "value": 1,
        "note": "没六六大顺或复用不拿"
      },
      {
        "label": "稳定",
        "value": 1,
        "note": "没有之球"
      },
      {
        "label": "过渡",
        "value": 1,
        "note": "印的太少"
      },
      {
        "label": "损益",
        "value": 2,
        "note": "亏小丑位强度，变相减出手，卡过牌"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "支柱"
      }
    ],
    "extraScore": 1
  },
  "j_idol": {
    "score": 8,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "玻璃彩票"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "大量过牌启动"
      },
      {
        "label": "泛用",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "稳定",
        "value": 0,
        "note": "万一中了同花五条呢"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 3,
        "note": "亏小丑位强度"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "梅花 窗口 头部 挑衅 植物 支柱 绿叶"
      }
    ],
    "extraScore": 1
  },
  "j_ring_master": {
    "score": 5,
    "stats": [
      {
        "label": "数值",
        "value": 1,
        "note": "145张小丑得刷多久"
      },
      {
        "label": "启动",
        "value": 1,
        "note": "刷商店启动"
      },
      {
        "label": "泛用",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "稳定",
        "value": 0,
        "note": "万一中了五张负片模具呢"
      },
      {
        "label": "过渡",
        "value": 0,
        "note": "招笑"
      },
      {
        "label": "损益",
        "value": 1,
        "note": "亏小丑位强度，经济开销大，冲突卡序列"
      }
    ],
    "bosses": [
      {
        "name": "克制 BOSS",
        "level": "无"
      },
      {
        "name": "天敌 BOSS",
        "level": "无"
      },
      {
        "name": "承压 BOSS",
        "level": "无"
      }
    ],
    "extraScore": 0
  }
};
