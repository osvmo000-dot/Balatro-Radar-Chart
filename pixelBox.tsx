import React from "react";

export type PixelSteps = 1 | 2;

export function getPixelPointsString(
  radius: number,
  steps: PixelSteps = 1
): string {
  const r = radius;

  if (steps === 2) {
    const s = r / 2;
    return `0 ${r}px, ${s}px ${r}px, ${s}px ${s}px, ${r}px ${s}px, ${r}px 0, calc(100% - ${r}px) 0, calc(100% - ${r}px) ${s}px, calc(100% - ${s}px) ${s}px, calc(100% - ${s}px) ${r}px, 100% ${r}px, 100% calc(100% - ${r}px), calc(100% - ${s}px) calc(100% - ${r}px), calc(100% - ${s}px) calc(100% - ${s}px), calc(100% - ${r}px) calc(100% - ${s}px), calc(100% - ${r}px) 100%, ${r}px 100%, ${r}px calc(100% - ${s}px), ${s}px calc(100% - ${s}px), ${s}px calc(100% - ${r}px), 0 calc(100% - ${r}px)`;
  }

  return `0 ${r}px, ${r}px ${r}px, ${r}px 0, calc(100% - ${r}px) 0, calc(100% - ${r}px) ${r}px, 100% ${r}px, 100% calc(100% - ${r}px), calc(100% - ${r}px) calc(100% - ${r}px), calc(100% - ${r}px) 100%, ${r}px 100%, ${r}px calc(100% - ${r}px), 0 calc(100% - ${r}px)`;
}

export function pixelClip(
  radius: number,
  steps: PixelSteps = 1
): string {
  return `polygon(${getPixelPointsString(radius, steps)})`;
}

function reversePoints(pointsString: string): string {
  const points = pointsString.split(", ");
  return points.reverse().join(", ");
}

export function createRingClip(
  outerRadius: number,
  innerRadius: number,
  steps: PixelSteps
): string {
  const outerPoints = getPixelPointsString(outerRadius, steps);
  const innerPoints = getPixelPointsString(innerRadius, steps);
  const innerReversed = reversePoints(innerPoints);
  return `polygon(${outerPoints}, ${innerReversed})`;
}

interface PixelBoxProps {
  bg?: string;
  border?: string;
  borderWidth?: number;
  radius?: number;
  steps?: PixelSteps;
  shadow?: string;
  style?: React.CSSProperties;
  innerStyle?: React.CSSProperties;
  children?: React.ReactNode;
}

export const PixelBox: React.FC<PixelBoxProps> = ({
  bg,
  border,
  borderWidth = 0,
  radius = 0,
  steps = 1,
  shadow,
  style,
  innerStyle,
  children,
}) => {
  const outerClip = pixelClip(radius, steps);
  const innerRadius = Math.max(radius - borderWidth, 0);
  const innerClip =
    innerRadius > 0 ? pixelClip(innerRadius, steps) : outerClip;

  const ringClip =
    border && borderWidth > 0
      ? createRingClip(radius, innerRadius, steps)
      : undefined;

  let shadowLayerStyle: React.CSSProperties | undefined;

  if (shadow) {
    const match = shadow.match(
      /(-?\d+(?:\.\d+)?px)\s+(-?\d+(?:\.\d+)?px)\s+(-?\d+(?:\.\d+)?px)\s+(.+)/
    );
    if (match) {
      shadowLayerStyle = {
        transform: `translate(${match[1]}, ${match[2]})`,
        backgroundColor: match[4],
      };
    }
  }

  return (
    <div style={{ position: "relative", ...style }}>
      {shadowLayerStyle && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            clipPath: outerClip,
            backgroundColor: shadowLayerStyle.backgroundColor,
            transform: shadowLayerStyle.transform,
            zIndex: 0,
          }}
        />
      )}

      {ringClip && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            clipPath: ringClip,
            backgroundColor: border,
            zIndex: 1,
          }}
        />
      )}

      <div
        style={{
          position: "absolute",
          top: borderWidth,
          left: borderWidth,
          right: borderWidth,
          bottom: borderWidth,
          clipPath: innerClip,
          backgroundColor: bg,
          zIndex: 2,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 3,
          ...innerStyle,
        }}
      >
        {children}
      </div>
    </div>
  );
};