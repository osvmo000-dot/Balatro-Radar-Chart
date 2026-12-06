// src/jokerTypes.ts

export type JokerDescriptionSegment =
  | { type: 'text'; text: string }
  | {
      type: 'styled';
      text: string;
      color?: string;   // CSS 颜色字符串
      scale?: number;    // 字体缩放因子
      bold?: boolean;
    }
  | {
      type: 'xmult';    // 乘倍符号（红底白字圆角矩形）
      text: string;     // 例如 "x1"、"x0.5"
    };

export interface JokerBossRelation {
  name: string;
  level: string;
}

export interface JokerStats {
  label: string;
  value: number;
  note: string;
}

export interface Joker {
  id: string;
  name: string;
  description: JokerDescriptionSegment[];
  rarity: string;
  price: number;
  posX: number;
  posY: number;
  // 可选：传奇小丑的灵魂效果坐标（用于特殊显示，可稍后实现）
  soulPosX?: number;
  soulPosY?: number;
  stats: JokerStats[];
  bosses: JokerBossRelation[];
  score: number;
}