import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

interface Boss {
  name: string;
  level: string;
}

interface BossInfoProps {
  price: number;
  bosses: Boss[];
  rarity: string;
}

// 与 JokerCard 保持一致的浮动参数
const TEXT_FLOAT_AMPLITUDE = 0.6;
const TEXT_FLOAT_FREQ = 2;
const TEXT_FLOAT_PHASE_STEP = 180;

// 浮动文字组件：按字符独立浮动
const FloatingText: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const chars = Array.from(text);

  return (
    <span style={{ display: "inline-block" }}>
      {chars.map((char, index) => {
        const offsetY =
          TEXT_FLOAT_AMPLITUDE *
          Math.sin(TEXT_FLOAT_FREQ * time + TEXT_FLOAT_PHASE_STEP * index);
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              transform: `translateY(${offsetY}px)`,
              whiteSpace: "pre-wrap",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </span>
  );
};

// 圆角矩形标签组件（无描边）
interface BadgeProps {
  text: string;
  backgroundColor: string;
  color: string;
  fontSize: number;
  padding?: string;
  borderRadius?: number;
  marginLeft?: number | string;
    brightness?: number;   // ← 新增
}
const Badge: React.FC<BadgeProps> = ({
  text,
  backgroundColor,
  color,
  fontSize,
  padding = "6px 14px",
  borderRadius = 8,
  marginLeft = 0,
  brightness = 1,
}) => {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor,
        color,
        fontSize,
        padding,
        borderRadius,
        marginLeft,
        lineHeight: "normal",
        whiteSpace: "nowrap",
        textAlign: "center",
        transform: "translateY(3px)",
        filter: `brightness(${brightness})`,   // ← 新增
      }}
    >
      <span style={{ transform: "translateY(-3px)" }}>{text}</span>
    </span>
  );
};

// 稀有度对应的背景颜色映射
const rarityColors: Record<string, string> = {
  "普通": "rgba(50,128,255,0.7)",   // 蓝色，已接近满饱和，只微微更艳
  "罕见": "rgba(64,204,148,0.7)",   // 绿色，更鲜一点
  "稀有": "rgba(255,50,50,0.7)",   // 蓝色
  "传奇": "rgba(137,94,174,0.7)"    // 紫色，更偏鲜艳紫
};

// ============================================================
// 🔆 【BOSS 面板文字亮度调节面板】
// 价格 / 稀有度 / BOSS 行文字 三处独立亮度（1 = 原始亮度）。
// 与右侧面板整体亮度（JokerPage RIGHT_CONTENT_BRIGHTNESS=0.92）相乘。
// ============================================================
export const PRICE_TEXT_BRIGHTNESS = 0.89;
export const RARITY_TEXT_BRIGHTNESS = 0.89;
export const BOSS_TEXT_BRIGHTNESS = 1;

// 将 BOSS 分类名称缩短
export const getShortBossName = (name: string): string => {

  const lower = name.toLowerCase();
  if (lower.includes('克制') && lower.includes('boss')) return '克';
  if (lower.includes('天敌') && lower.includes('boss')) return '死';
  if (lower.includes('承压') && lower.includes('boss')) return '弱';
  return name;
};

// ============================================================
// 🎨 BOSS 名称按分类着色（仅当该行 BOSS 不为"无"时生效）
//   克（克制 BOSS）→ 蓝色；死（天敌 BOSS）→ 红色；弱（承压 BOSS）→ 橙黄色
//   只作用于名称文字，克/死/弱三个标签本身不变色。
// ============================================================
export const BOSS_NAME_COLORS: Record<string, string> = {
  克: "rgba(89, 158, 255,1)",   // 蓝色
  死: '#ff7d59',   // 红色
  弱: '#ffc266',   // 橙黄色
};

export const getBossNameColor = (bossName: string, level: string): string | undefined => {
  if (!level || level === '无' || level.trim() === '') return undefined;
  return BOSS_NAME_COLORS[getShortBossName(bossName)];
};

export const BossInfo: React.FC<BossInfoProps> = ({ price, bosses, rarity }) => {
  return (
    <div
      style={{
        color: "white",
        fontFamily: "'PixelFont', sans-serif",
        textShadow: "1px 1px 0px #000",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        paddingTop: 20,
      }}
    >
      {/* 价格与稀有度容器 */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          backgroundColor: "rgba(0,0,0,0.4)",
          borderRadius: 8,
          padding: "12px 16px",
          marginBottom: 16,
          border: "4px solid rgba(255,255,255,0.3)",
          boxShadow: "0px 2px 0px rgba(0,0,0,0.5)",
        }}
      >
        {/* 隐藏占位元素：仅用于撑起容器高度，防止绝对定位导致高度塌陷 */}
        <div
          style={{
            visibility: "hidden",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span style={{ fontSize: 26, fontWeight: "bold" }}>价格</span>
          <span style={{ fontSize: 56, color: "rgba(255,200,90,0.9)", lineHeight: 1 }}>
            {`$${price}`}
          </span>
        </div>

        {/* 左侧价格组：绝对定位在左半区域中心（padding box 的 25% 处） */}
        <div
          style={{
            position: "absolute",
            left: "25%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            alignItems: "center",
            gap: 12,
                  filter: `brightness(${PRICE_TEXT_BRIGHTNESS})`,   // ← 新增
          }}
        >
          <span style={{ fontSize: 26, fontWeight: "bold" }}>
            <FloatingText text="价格" />
          </span>
          <span
            style={{
              fontSize: 56,
              color: "rgba(255,190,90,0.88)",
              lineHeight: 1,
              transform: "translateY(-3px)",   // 微调：数字相对“价格”上移
            }}
          >
            <FloatingText text={`$${price}`} />
          </span>
        </div>

        {/* 分隔竖线：绝对定位水平居中，上下留白，不贯穿 */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "20%",
            bottom: "20%",
            width: 3,
            backgroundColor: "rgba(255,255,255,0.35)",
            transform: "translateX(-50%)",
          }}
        />

        {/* 稀有度标签：动态背景色 */}
        <div
          style={{
            position: "absolute",
            left: "75%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Badge
            text={rarity}
            backgroundColor={rarityColors[rarity] || rarityColors["普通"]}
            color="#ffffff"
            fontSize={26}
            brightness={RARITY_TEXT_BRIGHTNESS}   // ← 新增
          />
        </div>
      </div>

      {/* BOSS 列表 */}
      <div style={{ flex: 1 }}>
        {bosses.map((boss, index) => {
          const shortName = getShortBossName(boss.name);
          // 长度超过 8 时认为可能换行，切换对齐方式
          const isLong = boss.level.length > 8;
           const bossNameColor = getBossNameColor(boss.name, boss.level);   // ← 新增

          return (
            <div
              key={`${boss.name}_${index}`}
              style={{
                display: "flex",
                // 长文本时顶部对齐，短文本时垂直居中
                alignItems: isLong ? "flex-start" : "center",
                fontSize: 24,
                marginBottom: 14,
                lineHeight: 1.5,
                 filter: `brightness(${BOSS_TEXT_BRIGHTNESS})`,   // ← 新增（整行：克/死/弱标签 + BOSS 名）
              }}
            >
              {/* 左侧分类标签（不换行，不被压缩） */}
              <span
                style={{
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  marginRight: 12,
                  lineHeight: 1.5, // 与右侧文字保持相同行高
                   color: "rgba(255,255,255,0.89)",
                }}
              >
                <FloatingText text={shortName} />
              </span>

              {/* 右侧等级文字：占据剩余空间，右对齐，可自动换行，正常从左往右阅读 */}
              <span
                style={{
                  flex: 1,
                  minWidth: 0,
                  opacity: 0.9,
                  textAlign: "right",
                  whiteSpace: isLong ? "normal" : "nowrap",
                  wordBreak: "break-word",
                  overflowWrap: "anywhere",
                  color: bossNameColor ?? "rgba(255,255,255,0.7)",   // ← 新增
                }}
              >
                <FloatingText text={boss.level} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};