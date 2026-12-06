import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  OpeningCardImage,
  OPENING_DISPLAY_WIDTH,
  OPENING_DISPLAY_HEIGHT,
} from "./OpeningCard";
import { JokerNameText, CARD_NAME_BRIGHTNESS } from "./JokerCard";
import {
  getShortBossName,
  getBossNameColor,
  BOSS_TEXT_BRIGHTNESS,
} from "./BossInfo";

// ============================================================
// 🎴 开场卡信息面板（补充包打开后、进入本组小丑前的专用 UI）
// 沿用小丑牌显示样式：
//   - 卡图（含漂浮/扭动/呼吸/投影，复用 OpeningCardImage）
//   - 名称（如 "D级"）
//   - 卡牌介绍只显示 UI 栏：
//       · 前导数字符号（如 "20~22"）使用 xmult 同款红底白字圆角徽章
//       · 其余文字（如 "分"）使用介绍文字常用样式
//   - 价格/稀有度只显示 UI 栏，内容留空
//   - 克制信息：把开场卡当成一个"三行 BOSS 全为 无"的普通小丑，
//     行渲染与 BossInfo 完全一致（克/死/弱 → 无），不做任何多余外层容器
// 其他级别的开场卡沿用同一组件，仅传入不同 openingId / 名称 / 分数区间。
// ============================================================

// 与 BossInfo 保持一致的浮动参数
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

// 介绍文字常用样式（与 JokerCard 描述文字一致）
const DESC_TEXT_STYLE: React.CSSProperties = {
  fontSize: 22,
  lineHeight: 1.6,
  textShadow: "1px 1px 0px #000",
  color: "rgb(255,255,255)",
};

// 拆分分数区间："20~22分" → 徽章 "20~22" + 普通文字 "分"
const splitScoreRange = (
  scoreRange: string
): { badge: string; rest: string } => {
  const match = scoreRange.match(/^[\d~.+\-\s]+/);
  if (!match) {
    return { badge: scoreRange, rest: "" };
  }
  return { badge: match[0], rest: scoreRange.slice(match[0].length) };
};

export const OpeningCardInfo: React.FC<{
  openingId: string;
  name: string;
  scoreRange: string;
  /** 面板内是否渲染卡图。
   *  开场卡回角落漂浮等待时传 false：角落漂浮卡就是"卡"，
   *  面板只留同等尺寸的透明占位，避免两张开场卡重叠。 */
  showCardImage?: boolean;
  /** 是否显示名称（C/B/A/F 开包阶段不显示） */
  showName?: boolean;
  /** 是否显示介绍文本（C/B/A/F 开包阶段不显示，仅保留空栏） */
  showDesc?: boolean;
}> = ({
  openingId,
  name,
  scoreRange,
  showCardImage = true,
  showName = true,
  showDesc = true,
}) => {
  const { badge, rest } = splitScoreRange(scoreRange);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        color: "white",
        fontFamily: "'PixelFont', sans-serif",
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* 🎴 开场卡图（与小丑牌同款漂浮/投影） */}
      {showCardImage ? (
        <OpeningCardImage openingId={openingId} />
      ) : (
        /* 角落漂浮的开场卡占据此卡位：只保留同等尺寸的透明占位，
           防止名称/分数区间上移被漂浮卡压住，同时避免出现两张开场卡重叠 */
        <div
          style={{
            width: OPENING_DISPLAY_WIDTH,
            height: OPENING_DISPLAY_HEIGHT,
            marginBottom: 12,
            flexShrink: 0,
            pointerEvents: "none",
          }}
        />
      )}

      {/* 名称（C/B/A/F 开包阶段不显示） */}
      {showName && (
        <h2
          style={{
            margin: "0 0 8px",
            fontWeight: "bold",
            textShadow: "2px 6px 0px #000",
            lineHeight: 1.2,
          }}
        >
          <JokerNameText name={name} />
        </h2>
      )}

      {/* 卡牌介绍：只显示 UI 栏 */}
      <div
        style={{
          width: "100%",
          maxWidth: 300,
          padding: "10px 14px",
          backgroundColor: "rgba(0,0,0,0.2)",
          borderRadius: 10,
          border: "none",
          boxSizing: "border-box",
          marginTop: 6,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          minHeight: 80,
        }}
      >
        {/* 前导数字符号 + 其余文字（C/B/A/F 开包阶段不显示，仅保留空栏） */}
        {showDesc && (
          <>
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#FE5F55",
                color: "#FFFFFF",
                borderRadius: 6,
                padding: "0px 4px",
                lineHeight: 1.4,
                fontSize: 22,
                textShadow: "1px 1px 0px #000",
              }}
            >
              {badge}
            </span>
            {rest !== "" && <span style={DESC_TEXT_STYLE}>{rest}</span>}
          </>
        )}
      </div>
    </div>
  );
};

// ============================================================
// 🈳 开场卡的价格/稀有度与 BOSS 信息
// 把开场卡当成"三行 BOSS 全填 无"的普通小丑：
//   - 价格/稀有度：只保留与 BossInfo 价格容器同款外框，内容留空
//   - BOSS 列表：逐行照抄 BossInfo（克/死/弱 → 无），无任何多余外层容器
// ============================================================
const OPENING_BOSS_ROWS: { name: string; level: string }[] = [
  { name: "克制 BOSS", level: "无" },
  { name: "天敌 BOSS", level: "无" },
  { name: "承压 BOSS", level: "无" },
];



export const OpeningCardBossPanel: React.FC<{
  /** 可选：开场卡对应的 BOSS 列表。不传时保持原行为（三行全"无"，着色规则不触发）。 */
  bosses?: { name: string; level: string }[];
}> = ({ bosses = OPENING_BOSS_ROWS }) => {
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
      {/* 价格/稀有度：与 BossInfo 价格容器同款外框，内容留空 */}
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.4)",
          borderRadius: 8,
          border: "4px solid rgba(255,255,255,0.3)",
          boxShadow: "0px 2px 0px rgba(0,0,0,0.5)",
          minHeight: 80,
          flexShrink: 0,
          marginBottom: 16,
        }}
      />

      {/* 克制信息：与 BossInfo 的 BOSS 列表逐行一致（无外层容器） */}
      <div style={{ flex: 1 }}>
        {bosses.map((boss, index) => {
          const shortName = getShortBossName(boss.name);
          const bossNameColor = getBossNameColor(boss.name, boss.level);   // ← 新增

          return (
            <div
              key={`${boss.name}_${index}`}
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: 24,
                marginBottom: 14,
                lineHeight: 1.5,
                filter: `brightness(${BOSS_TEXT_BRIGHTNESS})`,   // ← 新增，与 BossInfo 一致
              }}
            >
              {/* 左侧分类标签（不换行，不被压缩） */}
              <span
                style={{
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  marginRight: 12,
                  lineHeight: 1.5,
                }}
              >
                <FloatingText text={shortName} />
              </span>

              {/* 右侧等级文字：占据剩余空间，右对齐 */}
              <span
                style={{
                  flex: 1,
                  minWidth: 0,
                  opacity: 0.9,
                  textAlign: "right",
                  whiteSpace: "nowrap",
                  color: bossNameColor ?? "rgba(255,255,255,0.7)",   // ← 新增，与 BossInfo 默认色一致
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