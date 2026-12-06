import React, { useEffect, useRef, useState } from "react";
import {
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  delayRender,
  continueRender,
} from "remotion";

// ============================================================
// 🔥 原版小丑牌卡牌消解着色器移植（dissolve.fs → WebGL1）
// ------------------------------------------------------------
// 原 shader 作用于整张卡牌纹理，通过 dissolve(0→1) 驱动：
//   - 湍流场 field 与 adjusted_dissolve 比较，逐像素剔除 alpha
//   - 剔除边界两侧分别染上 burn_colour_1 / burn_colour_2（燃烧边缘）
//   - 剩余卡面整体向 burn 色混色（随溶解进度加深）
// 像素化：按图集单格原始分辨率（142×190）取整，还原游戏的像素消解质感。
//
// 🕳️ shadow 模式（对应原版 dissolve_mask 的 shadow 分支）：
//   - 输出强制纯黑，alpha = tex.a * shadowAlpha（原版 0.3）
//   - 跳过燃烧染色（effect() 与燃烧边缘带均受原版 !shadow 保护）
//   - res > adjusted 的像素剔除逻辑与卡面完全一致 → 投影与卡面逐像素同步消失
// ============================================================

const VERTEX_SRC = `
attribute vec2 a_position;
attribute vec2 a_texcoord;
attribute vec2 a_celluv;
varying vec2 v_texcoord;
varying vec2 v_celluv;
void main() {
  v_texcoord = a_texcoord;
  v_celluv = a_celluv;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SRC = `
precision highp float;

varying vec2 v_texcoord;
varying vec2 v_celluv;

uniform sampler2D u_texture;
uniform float u_dissolve;
uniform float u_time;
uniform vec4 u_burn1;
uniform vec4 u_burn2;
uniform float u_shadow;
uniform float u_shadowAlpha;

// 图集单格原始像素尺寸（142×190）：像素化与场缩放与原版保持一致
const vec2 CELL_SIZE = vec2(142.0, 190.0);

void main() {
  vec4 tex = texture2D(u_texture, v_texcoord);

  if (u_dissolve < 0.001) {
    if (u_shadow > 0.5) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, tex.a * u_shadowAlpha);
    } else {
      gl_FragColor = tex;
    }
    return;
  }

  // 原版 adjusted_dissolve：smoothstep 后拉伸到 -0.01 ~ 1.01
  float adjusted = (u_dissolve * u_dissolve * (3.0 - 2.0 * u_dissolve)) * 1.02 - 0.01;

  float t = u_time * 10.0 + 2003.0;

  vec2 card_px = v_celluv * CELL_SIZE;
  vec2 floored_uv = floor(card_px) / max(CELL_SIZE.x, CELL_SIZE.y);
  vec2 uv_scaled_centered = (floored_uv - 0.5) * 2.3 * max(CELL_SIZE.x, CELL_SIZE.y);

  vec2 field_part1 = uv_scaled_centered + 50.0 * vec2(sin(-t / 143.6340), cos(-t / 99.4324));
  vec2 field_part2 = uv_scaled_centered + 50.0 * vec2(cos( t / 53.1532),  cos( t / 61.4532));
  vec2 field_part3 = uv_scaled_centered + 50.0 * vec2(sin(-t / 87.53218), sin(-t / 49.0000));

  float field = (1.0 + (
      cos(length(field_part1) / 19.483) +
      sin(length(field_part2) / 33.155) * cos(field_part2.y / 15.73) +
      cos(length(field_part3) / 27.193) * sin(field_part3.x / 21.92)
    )) / 2.0;

  vec2 borders = vec2(0.2, 0.8);

  float res = (0.5 + 0.5 * cos(adjusted / 82.612 + (field - 0.5) * 3.14))
    - (floored_uv.x > borders.y ? (floored_uv.x - borders.y) * (5.0 + 5.0 * u_dissolve) : 0.0) * u_dissolve
    - (floored_uv.y > borders.y ? (floored_uv.y - borders.y) * (5.0 + 5.0 * u_dissolve) : 0.0) * u_dissolve
    - (floored_uv.x < borders.x ? (borders.x - floored_uv.x) * (5.0 + 5.0 * u_dissolve) : 0.0) * u_dissolve
    - (floored_uv.y < borders.x ? (borders.x - floored_uv.y) * (5.0 + 5.0 * u_dissolve) : 0.0) * u_dissolve;

  // 燃烧染色（原版两处均有 !shadow 保护）
  if (u_shadow < 0.5) {
    // effect()：剩余卡面整体向 burn 色混色
    if (u_burn2.a > 0.01) {
      tex.rgb = tex.rgb * (1.0 - 0.6 * u_dissolve) + 0.6 * u_burn2.rgb * u_dissolve;
    } else if (u_burn1.a > 0.01) {
      tex.rgb = tex.rgb * (1.0 - 0.6 * u_dissolve) + 0.6 * u_burn1.rgb * u_dissolve;
    }

    // dissolve_mask()：燃烧边缘染色
    float band = 0.5 - abs(adjusted - 0.5);
    if (tex.a > 0.01 && u_burn1.a > 0.01 && res < adjusted + 0.8 * band && res > adjusted) {
      if (res < adjusted + 0.5 * band && res > adjusted) {
        tex.rgba = u_burn1.rgba;
      } else if (u_burn2.a > 0.01) {
        tex.rgba = u_burn2.rgba;
      }
    }
  }

  float alphaOut = res > adjusted
    ? (u_shadow > 0.5 ? tex.a * u_shadowAlpha : tex.a)
    : 0.0;
  vec3 rgbOut = u_shadow > 0.5 ? vec3(0.0) : tex.rgb;
  gl_FragColor = vec4(rgbOut, alphaOut);
}
`;

// 默认燃烧配色：白热外缘 + 橙红内焰（爆炸氛围）
export const DEFAULT_BURN_1: [number, number, number, number] = [
  1.0, 0.98, 0.88, 1.0,
];
export const DEFAULT_BURN_2: [number, number, number, number] = [
  1.0, 0.58, 0.22, 1.0,
];

interface DissolveCardProps {
  imageFile: string;
  imageWidth: number;
  imageHeight: number;
  cellPosX: number;
  cellPosY: number;
  cellWidth: number;
  cellHeight: number;
  displayWidth: number;
  displayHeight: number;
  /** 消解进度 0→1（实体化时反向：1→0） */
  dissolve: number;
  /** 场时间（秒），默认取当前帧时间 */
  time?: number;
  burnColour1?: [number, number, number, number];
  burnColour2?: [number, number, number, number];
  /** normal = 卡面；shadow = 纯黑投影（原版 shadow 分支） */
  mode?: "normal" | "shadow";
  /** 投影 alpha 倍率（原版 tex.a*0.3，后续可调） */
  shadowAlpha?: number;
}

export const DissolveCard: React.FC<DissolveCardProps> = ({
  imageFile,
  imageWidth,
  imageHeight,
  cellPosX,
  cellPosY,
  cellWidth,
  cellHeight,
  displayWidth,
  displayHeight,
  dissolve,
  time: timeOverride,
  burnColour1 = DEFAULT_BURN_1,
  burnColour2 = DEFAULT_BURN_2,
  mode = "normal",
  shadowAlpha = 0.3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = timeOverride ?? frame / fps;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const textureRef = useRef<WebGLTexture | null>(null);
  const uniformsRef = useRef<Record<string, WebGLUniformLocation | null>>({});
  const finishedRef = useRef(false);
  const [textureReady, setTextureReady] = useState(false);
  const [handle] = useState(() => delayRender("dissolve-card"));

  // 单元格矩形在整图中的 UV
  const u0 = (cellPosX * cellWidth) / imageWidth;
  const u1 = ((cellPosX + 1) * cellWidth) / imageWidth;
  const v0 = (cellPosY * cellHeight) / imageHeight;
  const v1 = ((cellPosY + 1) * cellHeight) / imageHeight;

  // ===== 初始化（挂载一次）=====
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const w = Math.round(displayWidth);
    const h = Math.round(displayHeight);
    canvas.width = w;
    canvas.height = h;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) {
      console.error("[DissolveCard] WebGL not supported");
      if (!finishedRef.current) {
        finishedRef.current = true;
        continueRender(handle);
      }
      return;
    }
    glRef.current = gl;

    const compile = (src: string, type: number): WebGLShader => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("[DissolveCard]", gl.getShaderInfoLog(shader));
      }
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(VERTEX_SRC, gl.VERTEX_SHADER));
    gl.attachShader(program, compile(FRAGMENT_SRC, gl.FRAGMENT_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("[DissolveCard]", gl.getProgramInfoLog(program));
    }
    programRef.current = program;
    gl.useProgram(program);

    // 顶点缓冲：pos(2) + sheetUV(2) + cellUV(2)，两个三角形铺满画布
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        // 左下
        -1, -1, u0, v1, 0, 1,
        // 右下
         1, -1, u1, v1, 1, 1,
        // 左上
        -1,  1, u0, v0, 0, 0,
        // 右下
         1, -1, u1, v1, 1, 1,
        // 右上
         1,  1, u1, v0, 1, 0,
        // 左上
        -1,  1, u0, v0, 0, 0,
      ]),
      gl.STATIC_DRAW
    );

    const stride = 6 * 4;
    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, stride, 0);
    const texLoc = gl.getAttribLocation(program, "a_texcoord");
    gl.enableVertexAttribArray(texLoc);
    gl.vertexAttribPointer(texLoc, 2, gl.FLOAT, false, stride, 8);
    const cellLoc = gl.getAttribLocation(program, "a_celluv");
    gl.enableVertexAttribArray(cellLoc);
    gl.vertexAttribPointer(cellLoc, 2, gl.FLOAT, false, stride, 16);

    uniformsRef.current = {
      u_texture: gl.getUniformLocation(program, "u_texture"),
      u_dissolve: gl.getUniformLocation(program, "u_dissolve"),
      u_time: gl.getUniformLocation(program, "u_time"),
      u_burn1: gl.getUniformLocation(program, "u_burn1"),
      u_burn2: gl.getUniformLocation(program, "u_burn2"),
      u_shadow: gl.getUniformLocation(program, "u_shadow"),
      u_shadowAlpha: gl.getUniformLocation(program, "u_shadowAlpha"),
    };

    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(uniformsRef.current.u_texture, 0);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // 加载整图并上传纹理
    const img = new Image();
    img.onload = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      textureRef.current = tex;
      setTextureReady(true);
      if (!finishedRef.current) {
        finishedRef.current = true;
        continueRender(handle);
      }
    };
    img.onerror = () => {
      if (!finishedRef.current) {
        finishedRef.current = true;
        continueRender(handle);
      }
    };
    img.src = staticFile(imageFile);
  }, [handle, u0, u1, v0, v1, displayWidth, displayHeight, imageFile]);

  // ===== 每帧绘制 =====
  useEffect(() => {
    const gl = glRef.current;
    const program = programRef.current;
    const uniforms = uniformsRef.current;
    const tex = textureRef.current;
    if (!gl || !program || !uniforms || !tex) return;

    gl.useProgram(program);
    gl.viewport(0, 0, Math.round(displayWidth), Math.round(displayHeight));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);

    gl.uniform1f(uniforms.u_dissolve, Math.max(0, Math.min(1, dissolve)));
    gl.uniform1f(uniforms.u_time, time);
    gl.uniform4f(
      uniforms.u_burn1,
      burnColour1[0],
      burnColour1[1],
      burnColour1[2],
      burnColour1[3]
    );
    gl.uniform4f(
      uniforms.u_burn2,
      burnColour2[0],
      burnColour2[1],
      burnColour2[2],
      burnColour2[3]
    );
    gl.uniform1f(uniforms.u_shadow, mode === "shadow" ? 1 : 0);
    gl.uniform1f(uniforms.u_shadowAlpha, shadowAlpha);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }, [
    frame,
    dissolve,
    time,
    textureReady,
    burnColour1,
    burnColour2,
    mode,
    shadowAlpha,
    displayWidth,
    displayHeight,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: displayWidth,
        height: displayHeight,
        imageRendering: "pixelated",
      }}
    />
  );
};