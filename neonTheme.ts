// src/neonTheme.ts
import { useCurrentFrame, useVideoConfig } from "remotion";

// ============================================================
// 霓虹颜色配置：可在此调整频率、幅度、相位
// ============================================================
const NEON_FREQUENCY = 1.5;       // 原版 EDITION 频率 1.5
const NEON_AMPLITUDE = 0.2;       // 幅度 0.2
const NEON_BASE = 0.7;            // 基准 0.7
const NEON_PHASE_R = 0;           // 相位
const NEON_PHASE_G = 6;
const NEON_PHASE_B = 3;

// 将 0~1 浮点数转换为 CSS 颜色字符串（rgba）
const toCssRgb = (r: number, g: number, b: number, a = 1) =>
  `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;

/**
 * 获取当前帧的霓虹颜色（RGB 值数组，范围为 0~1）
 */
export const getNeonColor = (time: number): [number, number, number] => {
  const r = NEON_BASE + NEON_AMPLITUDE * (1 + Math.sin(time * NEON_FREQUENCY + NEON_PHASE_R));
  const g = NEON_BASE + NEON_AMPLITUDE * (1 + Math.sin(time * NEON_FREQUENCY + NEON_PHASE_G));
  const b = NEON_BASE + NEON_AMPLITUDE * (1 + Math.sin(time * NEON_FREQUENCY + NEON_PHASE_B));
  return [r, g, b];
};

/**
 * 获取当前帧的霓虹颜色 CSS 字符串（不透明度 1）
 */
export const useNeonColor = (): string => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const [r, g, b] = getNeonColor(time);
  return toCssRgb(r, g, b, 1);
};