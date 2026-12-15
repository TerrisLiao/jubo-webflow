/*!
 * Jubo AI Orb（orb.js）— 玻璃泡泡裡的 AI 狀態
 *
 * 一顆薄玻璃／肥皂泡球：菲涅耳邊緣、薄膜干涉的虹彩、柔和高光；球內的形體隨狀態變形：
 *   idle    靜止的虹彩光暈＋貼著內壁的細等高線
 *   read    細線收束成橫過赤道的波浪帶，一道柔和的掃描光通過
 *   think   扭轉的環帶（Möbius 式）在玻璃裡轉動，每 1.2 秒一拍，轉速有緩入緩出的脈衝
 *   answer  自中心放射的細光芒 → 收束成品牌四角星芒（star-flare.json 的 rho16），再融回 idle
 * 同一個 canvas 另畫一層很淡的環境光場（會融合、分開的大色團），強度由 setTone() 控制。
 *
 * 做法：兩個全螢幕空間的四邊形、各一支 fragment shader（光場 1 個 draw call，泡泡 1 個，
 * 泡泡的四邊形只蓋住泡泡周圍，昂貴的部分不會算到整個畫面）。沒有後製、沒有外部貼圖。
 * 依賴：只有呼叫端傳進來的全域 THREE（r155 UMD）。
 *
 * 用法：
 *   var orb = JuboAIOrb.create(canvas, THREE, { state: 'idle', tone: 0.4 });
 *   orb.place({ x: 400, y: 300, r: 180 }, true); orb.setState('think');
 * options：state、tone（0..1）、visible（0..1）、reducedMotion（強制開／關）、maxPixelRatio（上限 2）、
 *          autoStart（預設 true）、preserveDrawingBuffer（擷取用）、starRho16（換一份星形資料）
 */
(function (global) {
  'use strict';

  var TAU = Math.PI * 2;
  var BEAT = 1.2;            // 思考的一拍（秒），與 logo-motion.js 相同
  var EXTENT = 2.7;          // 泡泡四邊形的半邊長（以泡泡半徑為單位），含光暈與擴散圈

  /**
   * 狀態機的數值目標。算繪器只是訂閱者之一，CSS 備援也可以訂閱同一份。
   *   lines     細線系統的不透明度            wave   0 = 內壁等高線，1 = 波浪帶（兩者之間是變形）
   *   loop      扭轉環帶的出現量              burst  1 = 進入時觸發一次「光芒 → 星芒」
   *   scan      掃描光強度                    turn   環帶轉速的拍點脈衝（0 = 等速）
   *   flow      內部流動的速度倍率            glow   靜止虹彩光暈的強度
   *   film      薄膜虹彩的強度                breath 呼吸頻率（Hz）   breathAmp 呼吸幅度
   *   scale     整體縮放的目標                wobble 輪廓的有機起伏（比例）
   *   hold      停留幾秒後自動回到 idle（0 = 不自動）
   */
  var STATES = {
    idle:   { lines: 1, wave: 0, loop: 0, burst: 0, scan: 0, turn: 0, flow: 1.0, glow: 1.00, film: 1.00, breath: 0.38,   breathAmp: 0.020, scale: 1.000, wobble: 0.012, hold: 0 },
    read:   { lines: 1, wave: 1, loop: 0, burst: 0, scan: 1, turn: 0, flow: 1.5, glow: 0.45, film: 0.70, breath: 0.50,   breathAmp: 0.012, scale: 1.000, wobble: 0.008, hold: 0 },
    think:  { lines: 0, wave: 1, loop: 1, burst: 0, scan: 0, turn: 1, flow: 1.2, glow: 0.30, film: 0.80, breath: 0.8333, breathAmp: 0.007, scale: 0.965, wobble: 0.010, hold: 0 },
    answer: { lines: 0, wave: 0, loop: 0, burst: 1, scan: 0, turn: 0, flow: 1.3, glow: 0.60, film: 1.00, breath: 0.38,   breathAmp: 0.010, scale: 1.000, wobble: 0.014, hold: 1.5 }
  };

  // 各參數趨近目標的速率（臨界阻尼彈簧的 ω，rad/s）：ω≈5.5 → 約 0.85 秒到 95%
  var RATE = { lines: 6.0, wave: 5.2, loop: 5.2, scan: 6.0, turn: 5.0, flow: 4.0, glow: 5.0, film: 4.0, breath: 3.0, breathAmp: 4.0, wobble: 4.0 };
  var KEYS = Object.keys(RATE);

  // 品牌四角星的邊界半徑（star-flare.json › star.rho16：512 點，θk = −π + 2π(k+0.5)/512，16-bit LE base64）
  var STAR_RHO16 = 'j28lbtFsj2tfakBpMWgwZzxmVWV8ZK9j7WI3Yoxh7GBVYMhfRV/KXlhe712OXTZd5VycXFpcIFztW8FbnVuAW2lbWltRW1BbVltjW3hbk1u3W+JbFVxPXJJc3VwwXYtd8F1dXtNeU1/cX29gDmG2YWtiKmP3Y8dkm2V8ZmpnZmhyaYxquGv1bEVuqW8hcbFyWXQadvh39HkQfFB+toBFgwOG8ogYjKGPeZOXlwGcwaDepWSrX7Hdt+2+o8YTz1bYq+J77m33//+58lzmQNs+0TfICsCguOGxuasYpu+gMJzQl8aTCZCRjFeJV4aKg+yAeX4ufAh6AngcdlN0pHIOcY9vJW7RbI9rX2pAaTFoMGc8ZlVlfGSvY+1iN2KMYexgVWDIX0Vfyl5YXu9djl02XeVcnFxaXCBc7VvBW51bgFtpW1pbUVtQW1ZbY1t4W5Nbt1viWxVcT1ySXN1cMF2LXfBdXV7TXlNf3F9vYA5htmFrYipj92PHZJtlfGZqZ2ZocmmMarhr9WxFbqlvIXGxcll0Gnb4d/R5EHxQfraARYMDhvKIGIyhj3mTl5cBnMGg3qVkq1+x3bftvqPGE89W2Kvie+5t9///ufJc5kDbPtE3yArAoLjhsbmrGKbvoDCc0JfGkwmQkYxXiVeGioPsgHl+LnwIegJ4HHZTdKRyDnGPbyVu0WyPa19qQGkxaDBnPGZVZXxkr2PtYjdijGHsYFVgyF9FX8peWF7vXY5dNl3lXJxcWlwgXO1bwVudW4BbaVtaW1FbUFtWW2NbeFuTW7db4lsVXE9cklzdXDBdi13wXV1e015TX9xfb2AOYbZha2IqY/djx2SbZXxmamdmaHJpjGq4a/VsRW6pbyFxsXJZdBp2+Hf0eRB8UH62gEWDA4byiBiMoY95k5eXAZzBoN6lZKtfsd237b6jxhPPVtir4nvubff//7nyXOZA2z7RN8gKwKC44bG5qxim76AwnNCXxpMJkJGMV4lXhoqD7IB5fi58CHoCeBx2U3Skcg5xj28lbtFsj2tfakBpMWgwZzxmVWV8ZK9j7WI3Yoxh7GBVYMhfRV/KXlhe712OXTZd5VycXFpcIFztW8FbnVuAW2lbWltRW1BbVltjW3hbk1u3W+JbFVxPXJJc3VwwXYtd8F1dXtNeU1/cX29gDmG2YWtiKmP3Y8dkm2V8ZmpnZmhyaYxquGv1bEVuqW8hcbFyWXQadvh39HkQfFB+toBFgwOG8ogYjKGPeZOXlwGcwaDepWSrX7Hdt+2+o8YTz1bYq+J77m33//+58lzmQNs+0TfICsCguOGxuasYpu+gMJzQl8aTCZCRjFeJV4aKg+yAeX4ufAh6AngcdlN0pHIOcQ==';

  /* ------------------------------------------------------------------ GLSL */

  var VERT = 'uniform vec4 uQuad;\nvoid main(){ gl_Position = vec4(uQuad.xy + position.xy * uQuad.zw, 0.0, 1.0); }';

  // 兩支 shader 共用：精度、色票、雜訊、環境光場。所有時間量都是包好的相位（0..2π 或 0..1），不會無限增長。
  var COMMON = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define TAU 6.28318530718
uniform vec2 uRes;     // 繪圖緩衝區大小（px）
uniform vec4 uOrb;     // 泡泡中心 xy（緩衝區 px，y 向上）、基準半徑（px）、pixel ratio
uniform vec4 uField;   // 光場強度 tone、三個漂移相位

const vec3 PEARL = vec3(0.985, 0.990, 1.000);
const vec3 AIR   = vec3(0.125, 0.929, 0.945);   // Teal Air  #20EDF1
const vec3 TEAL  = vec3(0.000, 0.698, 0.753);   // Jubo Teal #00B2C0
const vec3 LTEAL = vec3(0.616, 0.973, 1.000);   // #9DF8FF
const vec3 LILAC = vec3(0.694, 0.365, 1.000);   // #B15DFF
const vec3 ORCHID= vec3(0.850, 0.690, 1.000);   // LILAC 調淡
const vec3 LAV   = vec3(0.870, 0.830, 1.000);   // 淡薰衣草
const vec3 PERI  = vec3(0.690, 0.790, 1.000);   // 青與紫之間
const vec3 SKYT  = vec3(0.560, 0.880, 0.990);   // Teal Air 調淡
const vec3 VIOLET= vec3(0.786, 0.556, 1.000);   // LILAC 加 30% 白
const vec3 CYAN  = vec3(0.440, 0.955, 0.965);   // Teal Air 加 36% 白
const vec3 AZURE = vec3(0.500, 0.730, 1.000);   // 帶子背面的藍

vec2 hash2(vec2 p){
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}
// 梯度雜訊，約 −0.7..0.7；座標都維持在很小的範圍
float gnoise(vec2 p){
  vec2 i = floor(p), f = p - i;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash2(i) * 2.0 - 1.0, f);
  float b = dot(hash2(i + vec2(1.0, 0.0)) * 2.0 - 1.0, f - vec2(1.0, 0.0));
  float c = dot(hash2(i + vec2(0.0, 1.0)) * 2.0 - 1.0, f - vec2(0.0, 1.0));
  float d = dot(hash2(i + vec2(1.0, 1.0)) * 2.0 - 1.0, f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// 抖色用：把座標收進小範圍再雜湊，mediump 也不會整片失真
float dither(vec2 fc, float k){
  vec2 p = mod(fc, 97.0) + k * 13.7;
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
// 薄膜干涉的粉彩色環：粉 → 蘭 → 藍紫 → 淡青 → 薄荷 → 淡黃 → 粉
vec3 film(float t){
  return vec3(0.86, 0.86, 0.94) + vec3(0.14, 0.14, 0.07) * cos(TAU * (t + vec3(0.0, 0.33, 0.60)));
}

// 環境光場：四個會融合、分開的大色團（metaball 勢能），邊緣紫、核心藍、一側帶青。回傳 premultiplied rgba。
vec4 lightField(vec2 fc){
  float tone = uField.x;
  if (tone < 0.002) return vec4(0.0);
  float unit = max(uOrb.z * 2.5, 0.48 * min(uRes.x, uRes.y));
  vec2 v = (fc - uOrb.xy) / unit;
  float a = uField.y, b = uField.z, c = uField.w;
  vec3 c0 = vec3(-0.82 + 0.34 * cos(a),        0.28 + 0.36 * sin(a),             0.66);
  vec3 c1 = vec3( 0.80 + 0.36 * cos(b + 2.0),  0.12 + 0.40 * sin(b + 2.0),       0.60);
  vec3 c2 = vec3( 0.08 + 0.58 * cos(c + 4.0), -0.66 + 0.24 * sin(2.0 * c),       0.54);
  vec3 c3 = vec3( 0.36 * cos(a - b),           0.78 + 0.22 * sin(b - c),         0.44);
  vec2 d0 = v - c0.xy, d1 = v - c1.xy, d2 = v - c2.xy, d3 = v - c3.xy;
  float e0 = exp(-dot(d0, d0) / (c0.z * c0.z)), e1 = exp(-dot(d1, d1) / (c1.z * c1.z));
  float e2 = exp(-dot(d2, d2) / (c2.z * c2.z)), e3 = exp(-dot(d3, d3) / (c3.z * c3.z));
  float p = e0 + e1 + e2 + e3;                                   // 勢能
  vec2 g = -(d0 * e0 / (c0.z * c0.z) + d1 * e1 / (c1.z * c1.z) + d2 * e2 / (c2.z * c2.z) + d3 * e3 / (c3.z * c3.z));
  float gl = length(g) + 1e-4;
  float core = smoothstep(0.42, 1.15, p);
  float rim = smoothstep(0.10, 0.50, p) * (1.0 - smoothstep(0.45, 0.95, p));
  float side = 0.5 + 0.5 * dot(g / gl, vec2(0.80, -0.60));         // 色團朝右下的那一側帶青
  vec3 col = mix(ORCHID, PERI, core);
  col = mix(col, vec3(1.0, 0.80, 0.93), rim * 0.35 * (1.0 - side));
  col = mix(col, LTEAL, rim * 0.65 * side * side);
  col = mix(col, vec3(0.60, 0.70, 1.0), smoothstep(1.0, 1.7, p) * 0.5);
  float al = tone * 0.62 * smoothstep(0.08, 0.80, p);
  return vec4(col * al, al);
}
`;

  var FIELD_FRAG = COMMON + `
void main(){
  vec4 f = lightField(gl_FragCoord.xy);
  float n = (dither(gl_FragCoord.xy, 0.0) - 0.5) / 255.0;
  gl_FragColor = vec4(f.rgb + n, f.a + (dither(gl_FragCoord.xy, 3.0) - 0.5) / 255.0);
}
`;

  var ORB_FRAG = COMMON + `
uniform vec4 uShape;    // 縮放、輪廓起伏量、起伏相位 a、b
uniform vec4 uGlass;    // 不透明度、光暈強度、虹彩相位、薄膜強度
uniform vec4 uLines;    // 細線不透明度、變形 0..1、線的漂移 0..1、等高線起伏相位
uniform vec4 uWave;     // 波相位、扭轉相位、掃描位置、掃描強度
uniform vec4 uLoop;     // 環帶出現量、縮放、扭轉相位、拍點亮度
uniform mat3 uLoopRot;  // 視角空間 → 環帶空間
uniform vec4 uBurst;    // 光芒不透明度、伸展 0..1、收束成星 0..1、閃爍相位
uniform vec4 uStar;     // 星芒不透明度、縮放、旋轉、十字光芒
uniform vec4 uRing;     // 擴散圈半徑、寬度、不透明度、中心泛光
uniform vec4 uAura;     // 紙上光暈強度、拍點圈半徑、拍點圈不透明度、雲的相位
uniform sampler2D tRho; // 星的邊界半徑（R 高位元組、G 低位元組）

const float RI = 0.90;  // 玻璃內壁半徑（殼厚 10%）
const float LR = 0.52;  // 環帶的主半徑
const float LW = 0.250; // 環帶截面半寬
const float LT = 0.042; // 環帶截面半厚
const float LRND = 0.062;
const float RS = 0.60;  // 星芒尖端半徑

mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

float starRho(float svgAngle){
  vec2 t = texture2D(tRho, vec2(svgAngle / TAU + 0.5, 0.5)).rg;
  return t.x * 0.99610895 + t.y * 0.00389105;
}

// ---- 扭轉環帶的距離場（環繞 y 軸，截面每繞一圈轉半圈） ----
float sdLoop(vec3 p){
  float a = atan(p.z, p.x);
  vec2 uv = vec2(length(p.xz) - LR, p.y);
  float ta = 0.5 * a + uLoop.z;
  float c = cos(ta), s = sin(ta);
  uv = vec2(c * uv.x + s * uv.y, -s * uv.x + c * uv.y);
  vec2 e = abs(uv) - vec2(LW, LT);
  return length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - LRND;
}

// 回傳環帶的顏色（非 premultiplied）與覆蓋率
vec4 loopForm(vec2 c, float px){
  float sc = uLoop.y;
  float rb = (LR + LW + LRND + 0.03) * sc;
  float dd = dot(c, c);
  if (dd > rb * rb) return vec4(0.0);
  float zs = sqrt(rb * rb - dd), t = 0.0, tmax = 2.0 * zs;
  float minD = 1.0, tMin = 0.0, prev = 1.0, graze = 1.0;
  for (int i = 0; i < 44; i++){
    vec3 pl = uLoopRot * vec3(c, zs - t) / sc;
    float dist = sdLoop(pl) * sc;
    if (dist > prev) graze = min(graze, prev);          // 擦過前緣但沒打中：記下最近距離
    prev = dist;
    if (dist < minD){ minD = dist; tMin = t; }
    if (dist < 0.0012 || t > tmax) break;
    t += dist * 0.82;
  }
  float soft = 3.0 * px + 0.016;                       // 柔邊（兼作抗鋸齒與一點景深感）
  float cover = 1.0 - smoothstep(0.0, soft, minD);
  if (cover < 0.003) return vec4(0.0);
  vec3 pv = vec3(c, zs - tMin);
  vec3 pl = uLoopRot * pv / sc;
  vec2 k = vec2(1.0, -1.0) * 0.012;
  vec3 nl = normalize(k.xyy * sdLoop(pl + k.xyy) + k.yyx * sdLoop(pl + k.yyx) + k.yxy * sdLoop(pl + k.yxy) + k.xxx * sdLoop(pl + k.xxx));
  vec3 n = nl * uLoopRot;                              // 回到視角空間
  vec3 L = normalize(vec3(-0.35, 0.80, 0.50));
  float wrap = 0.5 + 0.5 * dot(n, L);
  // 顏色跟著視角：左下蘭紫 → 右下青，朝上的面接近珍珠白
  float tx = smoothstep(-0.55, 0.55, pv.x + 0.22 * n.x);
  vec3 col = mix(VIOLET, CYAN, tx);
  col = mix(col, mix(vec3(0.93, 0.56, 0.96), AIR, tx), 0.22 * (1.0 - wrap));
  col = mix(col, AZURE, 0.42 * (1.0 - abs(2.0 * tx - 1.0)));
  float up = smoothstep(-0.05, 0.90, 0.75 * n.y + 0.55 * pv.y + 0.20);
  col = mix(col, PEARL, 0.80 * up);
  col = mix(col, PEARL, 0.45 * pow(1.0 - max(n.z, 0.0), 2.2));     // 柔和的輪廓光
  col = mix(col, vec3(1.0), 0.30 * pow(max(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))), 0.0), 18.0));
  col = mix(col, vec3(1.0), 0.10 * uLoop.w * wrap);
  // 前緣擋住後壁的那條內輪廓沒有覆蓋率可以柔化，改用「擦過距離」補一道柔光，避免鋸齒
  col = mix(col, PEARL, 0.42 * (1.0 - smoothstep(0.0, 2.0 * px + 0.010, graze)));
  return vec4(col, cover);
}

// 一層放射光芒：回傳亮度。up = 1 上半（細而清楚的彩色尖刺）、0 下半（寬、柔、偏白，像朝鏡頭來的光）
float rayLayer(float a, float r, float cells, float seed, float ext, float res, float env, float px, float up, out float hue, out float tipMix){
  float ac = a / TAU * cells + seed * 0.37;
  float id = mod(floor(ac), cells);
  float f = fract(ac) - 0.5;
  vec2 h = hash2(vec2(id, seed));
  float wide = mix(1.0 - up, 0.0, res);
  float len = mix((0.44 + 0.74 * h.x) * ext * (1.0 + 0.25 * wide), env, res);
  float rl = r / max(len, 0.001);
  float tp = clamp(1.0 - rl, 0.0, 1.0);
  float w = ((0.15 + 0.25 * h.y) * tp + 0.02) * (1.0 + 0.9 * wide) + 0.22 * res * tp;
  float aa = cells / TAU / max(r, 0.004) * px;
  float soft = 0.04 + 0.12 * wide;
  float ray = 1.0 - smoothstep(w - aa - soft, w + aa + soft, abs(f));
  ray = mix(ray, min(2.0 * w, 1.0), smoothstep(0.30, 0.90, aa)) * smoothstep(0.0, 0.30, tp) * (1.0 - 0.45 * rl * (1.0 - res));
  hue = h.y;
  tipMix = smoothstep(0.05, 0.75, rl);
  return ray;
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  float R = uOrb.z * uShape.x;
  vec2 q0 = (fc - uOrb.xy) / R;
  float th = atan(q0.y, q0.x);
  float wob = uShape.y * (0.6 * sin(2.0 * th + uShape.z) + 0.4 * sin(3.0 * th - uShape.w));
  vec2 q = q0 / (1.0 + wob);
  float d = length(q);
  float px = 1.0 / R;
  float op = uGlass.x;
  float grain = dither(fc, 7.0) - 0.5;

  // ---------------- 紙上：光暈、柔影、擴散圈 ----------------
  float o = max(d - 1.0, 0.0);
  float halo = (0.11 * exp(-o * o / 0.14) + 0.15 * exp(-o / 0.040)) * uAura.x;
  vec3 haloC = mix(LAV, mix(LTEAL, PEARL, 0.35), 0.5 + 0.5 * sin(th - 0.6 + uShape.z));
  vec2 sv = q - vec2(0.04, -0.13);
  float so = max(length(sv) - 0.93, 0.0);
  float shadow = 0.24 * exp(-so * so / 0.030) * uAura.x;
  vec3 shadowC = vec3(0.76, 0.77, 0.95);
  float ring = exp(-pow((d - uRing.x) / max(uRing.y, 0.001), 2.0)) * uRing.z;
  float beatRing = exp(-pow((d - uAura.y) / 0.07, 2.0)) * uAura.z;
  vec3 ringC = mix(LTEAL, ORCHID, 0.5 + 0.5 * sin(th + 1.2));
  vec3 pc = shadowC * shadow;                       // premultiplied 疊加
  float pa = shadow;
  pc = haloC * halo + pc * (1.0 - halo);            pa = halo + pa * (1.0 - halo);
  float ro = clamp(ring * 0.36 + beatRing, 0.0, 1.0);
  ringC = mix(ringC, PEARL, 0.35);
  pc = ringC * ro + pc * (1.0 - ro);                pa = ro + pa * (1.0 - ro);

  vec3 col = vec3(0.0);
  float body = 0.0;
  if (d < 1.0 + 2.0 * px){
    float z = sqrt(max(1.0 - d * d, 0.0));
    vec3 n = vec3(q, z);
    float fr = 1.0 - z;

    // ---------------- 透過玻璃看到的：紙與折射後的光場 ----------------
    vec4 lf = lightField(uOrb.xy + q * R * (1.0 - 0.40 * fr));
    col = PEARL * (1.0 - lf.a * 0.9) + lf.rgb * 0.9;
    // 玻璃裡的空氣帶一點顏色（白色高光才看得出來）；左下薰衣草、右下淡青
    vec3 air = mix(mix(LAV, PEARL, 0.20), mix(PERI, LTEAL, 0.50), smoothstep(-0.8, 0.8, q.x - 0.35 * q.y));
    col = mix(col, air, 0.10 + 0.12 * fr);
    float ang0 = 0.5 + 0.5 * sin(th + 0.9);
    col = mix(col, mix(mix(LAV, VIOLET, 0.40), mix(PERI, SKYT, 0.50), ang0), pow(fr, 1.5) * 0.50 * (1.0 - 0.55 * smoothstep(-0.2, 0.9, q.y)));
    vec2 ga = q - vec2(-0.46, -0.40), gb = q - vec2(0.50, -0.30);
    col = mix(col, mix(LAV, ORCHID, 0.35), 0.40 * exp(-dot(ga, ga) * 2.0));
    col = mix(col, mix(SKYT, PERI, 0.45), 0.34 * exp(-dot(gb, gb) * 2.4));

    // ---------------- 內部形體（都在內壁以內） ----------------
    vec2 c = q / RI;
    float cd = length(c);
    float cav = 1.0 - smoothstep(0.90, 1.0, cd);
    float cz = sqrt(max(1.0 - cd * cd, 0.0));
    vec3 P = vec3(c, cz);

    // (a) 靜止的虹彩光暈：柔和的色雲
    float cph = uAura.w;
    float cl = gnoise(c * 1.25 + 0.55 * vec2(cos(cph), sin(cph)) + 3.0);
    float cl2 = gnoise(c * 0.9 - 0.45 * vec2(sin(cph), cos(cph)) + 9.0);
    vec2 gc = c - vec2(-0.10 + 0.10 * cos(cph), -0.02 + 0.08 * sin(cph));
    float cloud = exp(-dot(gc, gc) * 2.6) * uGlass.y;
    vec3 cloudC = 1.0 - (1.0 - film(0.02 + 0.30 * c.x - 0.42 * c.y + 0.55 * cl + uGlass.z / TAU)) * 1.65;
    col = mix(col, cloudC, cav * cloud * 0.74);
    col = mix(col, vec3(1.0, 0.80, 0.92), cav * cloud * 0.30 * smoothstep(-0.1, 0.5, cl2));

    // (a)→(b) 細線：內壁等高線 ↔ 波浪帶（同一組線變形，不是交叉溶接）
    float lineOp = uLines.x * cav;
    if (lineOp > 0.003){
      float m = uLines.y;
      // 等高線：繞著一根斜軸的緯線，帶一點起伏
      vec3 A = normalize(vec3(-0.58, -0.52, 0.06));
      vec3 B = normalize(vec3(0.62, -0.70, 0.35));
      float lat = dot(P, A) + 0.10 * sin(3.2 * dot(P, B) + uLines.w) + 0.045 * sin(5.0 * c.x - uLines.w);
      float Sa = (0.42 - lat) / 0.56;
      // 波浪帶：中線起伏，帶寬帶正負號（過零處就是扭轉）
      float cy = (0.125 * sin(2.5 * c.x + uWave.x) + 0.050 * sin(1.3 * c.x - uWave.x + 1.0)) * (1.0 - 0.3 * c.x * c.x) - 0.02;
      float tw = sin(-1.45 * c.x + 0.22 + 0.40 * sin(uWave.y));
      float ends = 1.0 - smoothstep(0.62, 1.0, abs(c.x));                       // 兩端收進玻璃裡
      float hw = 0.26 * tw * (0.18 + 0.82 * ends) * (1.0 + 1.5 * uLoop.x);      // 環帶出現時帶子跟著張開
      float hs = hw < 0.0 ? -1.0 : 1.0;
      float Sb = clamp((c.y - cy) / (hs * max(abs(hw), 0.010)), -4.0, 4.0);
      float S = mix(Sa, Sb, m);
      float u = S * mix(24.0, 17.0, m) + uLines.z;
      float fw = fwidth(u);
      float lw = max(0.095, 0.55 * fw);
      float ln = 1.0 - smoothstep(lw - 0.5 * fw, lw + 0.5 * fw, abs(fract(u) - 0.5));
      ln = mix(ln, 0.22, smoothstep(0.45, 1.0, fw)) * (1.0 - smoothstep(1.2, 3.0, fw));
      float fs = min(fwidth(S), 0.5);
      float profA = smoothstep(-1.05, -0.70, S) * (1.0 - smoothstep(-0.35, 1.0, S));
      float profB = 1.0 - smoothstep(1.0 - fs, 1.0 + fs, abs(S));
      float prof = mix(profA, profB, m) * mix(1.0, smoothstep(0.05, 0.60, abs(tw)), 4.0 * m * (1.0 - m));
      prof *= mix(1.0, 1.0 - smoothstep(0.80, 1.0, abs(c.x)), m);
      float tx = smoothstep(-0.85, 0.85, c.x + 0.25 * S * (1.0 - m));
      vec3 ribC = mix(VIOLET, PERI, smoothstep(0.05, 0.55, tx));
      ribC = mix(ribC, mix(SKYT, CYAN, 0.50), smoothstep(0.45, 1.0, tx));
      float face = smoothstep(-0.25, 0.25, tw);              // 正面看得到線，背面是平滑的青
      // 掃描光（read）：沿帶子掃過
      float scan = exp(-pow((c.x - uWave.z) / 0.16, 2.0)) * uWave.w;
      // 帶子下方像液面一樣帶一點顏色
      float below = smoothstep(0.03, -0.30, c.y - cy) * (1.0 - smoothstep(0.55, 1.0, cd));
      col = mix(col, mix(mix(LAV, ORCHID, 0.35), mix(SKYT, PERI, 0.45), tx), below * 0.34 * m * lineOp);
      float shade = smoothstep(-1.0, 0.9, S * hs);              // 上緣受光、下緣色深
      vec3 fillC = mix(ribC, PEARL, 0.06 + 0.56 * shade * shade);
      vec3 backC = mix(mix(AZURE, CYAN, smoothstep(0.3, 1.0, tx)), PEARL, 0.10 + 0.40 * shade * shade);
      fillC = mix(fillC, backC, (1.0 - face) * m);
      // 等高線那層薄紗的上緣有一道柔和的反光（只在 idle）
      fillC = mix(fillC, PEARL, 0.55 * exp(-pow((S - 0.10) / 0.26, 2.0)) * (1.0 - m));
      float fillA = prof * mix(0.36, 0.90, m) * lineOp;
      col = mix(col, fillC, fillA);
      vec3 lineC = mix(mix(LILAC, ORCHID, 0.40), mix(TEAL, SKYT, 0.50), tx);
      lineC = mix(lineC, vec3(1.0), 0.10);
      float lineA = prof * ln * mix(0.72, 0.74 * face + 0.08, m) * lineOp;
      col = mix(col, lineC, lineA);
      col = mix(col, vec3(1.0), scan * (0.10 + 0.55 * prof) * lineOp * cav);
    }

    // (c) 扭轉環帶
    if (uLoop.x > 0.003){
      vec4 lp = loopForm(c, px / RI);
      col = mix(col, lp.rgb, lp.a * uLoop.x * cav);
    }

    // (d) 放射光芒 → 星芒
    float starA = uStar.x * cav;
    float rayA = uBurst.x * cav;
    if (rayA > 0.003 || starA > 0.003){
      vec2 s = rot(uStar.z) * c / (RS * uStar.y);
      float sr = length(s);
      float rho = starRho(atan(-s.y, s.x));          // SVG 座標（y 向下）的角度
      if (rayA > 0.003){
        float res = uBurst.z, ext = uBurst.y;
        vec2 bq = vec2(c.x, c.y * mix(1.16, 1.0, res));
        float r = length(bq), a = atan(bq.y, bq.x);
        float env = rho * RS * uStar.y * 1.02;
        float h1, h2, h3, t1, t2, t3;
        float up = smoothstep(-0.45, 0.35, bq.y / max(r, 0.001));
        float r1 = rayLayer(a, r, 46.0, 1.0, ext, res, env, px / RI, up, h1, t1);
        float r2 = rayLayer(a, r, 78.0, 2.0, ext * 0.80, res, env, px / RI, up, h2, t2);
        float r3 = rayLayer(a, r, 25.0, 3.0, ext * 1.15, res, env * 1.1, px / RI, up, h3, t3);
        float lowW = (1.0 - up) * (1.0 - res);
        vec3 k1 = mix(mix(SKYT, CYAN, 0.45), AZURE, smoothstep(0.2, 0.8, h1));
        vec3 k2 = mix(LTEAL, ORCHID, smoothstep(0.3, 0.9, h2));
        k1 = mix(k1, mix(ORCHID, PEARL, 0.45), 0.75 * lowW); k2 = mix(k2, PEARL, 0.55 * lowW);
        k1 = mix(k1, AIR, 0.30 * res); k2 = mix(k2, LTEAL, 0.5 * res);
        // 底下一團柔光，光芒才不會像貼上去的線
        col = mix(col, mix(LTEAL, vec3(1.0), 0.55), exp(-r * r / (0.02 + 0.12 * ext)) * 0.62 * rayA);
        col = mix(col, vec3(1.0), r3 * (0.42 + 0.20 * lowW) * rayA * (1.0 - 0.6 * res));   // 寬而柔的白光
        col = mix(col, mix(vec3(1.0), k1, 0.25 + 0.75 * t1), r1 * (0.88 - 0.25 * lowW) * rayA);
        col = mix(col, mix(vec3(1.0), k2, 0.20 + 0.80 * t2), r2 * (0.72 - 0.20 * lowW) * rayA);
        // 中心的白熱與細碎閃光
        col = mix(col, vec3(1.0), exp(-r * r / (0.012 + 0.03 * ext)) * rayA);
        vec2 sp = c * 10.0, si = floor(sp);
        vec2 sh = hash2(si + 31.0);
        float sdot = length(sp - si - 0.2 - 0.6 * sh);
        float twk = 0.5 + 0.5 * sin(uBurst.w * (1.0 + floor(sh.x * 3.0)) + sh.y * TAU);
        float spark = (1.0 - smoothstep(0.0, 0.10 + 0.10 * sh.x, sdot)) * twk * (1.0 - smoothstep(0.15, 0.62 * ext + 0.05, r));
        col = mix(col, vec3(1.0), spark * 0.9 * rayA * (1.0 - res));
      }
      if (starA > 0.003){
        float mt = sr / rho;                          // 星形度量：<1 在星內
        float bodyS = 1.0 - smoothstep(0.74, 1.05, mt);
        float aura = exp(-mt * mt * 0.55);
        float hot = exp(-sr * sr * 6.0);
        // 尖端方向（SVG 70° 每 90° 一個）的細長十字光
        float sa = atan(-s.y, s.x);
        float da = mod(sa - 1.2217305 + 0.7853982, 1.5707963) - 0.7853982;
        float glint = exp(-pow(sr * sin(da) / 0.022, 2.0)) * exp(-sr * cos(da) * 1.5) * uStar.w;
        col = mix(col, mix(SKYT, ORCHID, 0.38 + 0.30 * sin(sa * 2.0 + 0.6)), aura * 0.58 * starA);
        vec3 starC = mix(mix(AIR, LTEAL, 0.45), vec3(1.0), 0.35 + 0.65 * hot);
        col = mix(col, starC, bodyS * 0.92 * starA);
        col = mix(col, vec3(1.0), clamp(glint, 0.0, 1.0) * 0.75 * starA);
        col = mix(col, vec3(1.0), hot * 0.6 * starA);
      }
    }
    // 中心泛光（answer 的一瞬、pulse）
    col = mix(col, vec3(1.0), clamp(uRing.w * exp(-cd * cd / (0.10 + 0.5 * uRing.w)), 0.0, 1.0) * cav);
    // 擴散圈經過玻璃內部時是一道柔和的亮帶
    col = mix(col, vec3(1.0), ring * 0.45);

    // ---------------- 玻璃殼 ----------------
    float ang = 0.5 + 0.5 * sin(th + 0.9 + 0.5 * sin(uShape.z));
    vec3 rimC = mix(mix(LAV, ORCHID, 0.55), mix(SKYT, PERI, 0.45), ang);
    float lit = smoothstep(-0.3, 0.9, 0.9 * n.y - 0.3 * n.x);          // 左上受光
    // 殼的厚度：內壁到輪廓之間一圈淡淡的帶子，內壁上有一道受光的細亮線
    float band = smoothstep(RI - 0.035, RI + 0.012, d);
    col = mix(col, mix(rimC, PEARL, 0.45 + 0.30 * lit), band * 0.30);
    col = mix(col, vec3(1.0), exp(-pow((d - RI) / 0.014, 2.0)) * 0.30 * (0.25 + 0.75 * lit));
    // 菲涅耳邊緣，RGB 略為錯開
    vec3 zz = sqrt(max(1.0 - d * d * vec3(1.024, 1.0, 0.978), 0.0));
    vec3 f3 = pow(1.0 - zz, vec3(3.6));
    col = mix(col, mix(rimC, PEARL, 0.35 * lit), f3 * 0.88);
    // 輪廓上稍深一點的色（不是畫出來的硬圈：只在背光側，而且隨角度變）
    vec3 deep = mix(mix(ORCHID, LILAC, 0.22), mix(SKYT, TEAL, 0.22), ang);
    col = mix(col, deep, smoothstep(0.925, 0.997, d) * 0.44 * (1.0 - 0.55 * lit));
    // 薄膜干涉：靠近邊緣的弧形色帶
    float fn = gnoise(n.xy * 1.15 + 0.6 * vec2(cos(uGlass.z), sin(uGlass.z)) + 5.0);
    float fmask = smoothstep(0.05, 0.40, fr) * (1.0 - smoothstep(0.72, 0.97, fr));
    float fpatch = smoothstep(-0.30, 0.50, fn + 0.60 * dot(normalize(q + 1e-4), vec2(0.62, 0.62)) * smoothstep(0.2, 0.7, d));
    vec3 irid = film(1.10 * fr + 0.55 * fn + 0.15 * n.x - uGlass.z / TAU);
    col = mix(col, irid, fmask * (0.15 + 0.70 * fpatch) * 0.66 * uGlass.w);
    // 高光：上方一大片柔光、左上沿著邊緣的弧形反光、一小點亮點、下緣的反光
    vec3 L = normalize(vec3(-0.20, 0.86, 0.47));
    float cap = smoothstep(0.42, 1.0, dot(n, L));
    col = mix(col, vec3(1.0), cap * cap * 0.66);
    float arc = exp(-pow((d - 0.80) / 0.065, 2.0)) * smoothstep(0.55, 0.97, dot(normalize(q + 1e-4), vec2(-0.66, 0.75)));
    col = mix(col, vec3(1.0), arc * 0.42);
    float glint = pow(max(dot(n, normalize(vec3(-0.44, 0.58, 0.68))), 0.0), 90.0);
    col = mix(col, vec3(1.0), glint * 0.50);
    float bounce = pow(max(dot(normalize(q + 1e-4), vec2(0.45, -0.89)), 0.0), 4.0) * smoothstep(0.66, 0.90, d) * (1.0 - smoothstep(0.92, 0.985, d));
    col = mix(col, mix(PEARL, LTEAL, 0.20), bounce * 0.46);
    col *= 1.0 + 0.012 * grain;
    body = 1.0 - smoothstep(1.0 - 0.013, 1.0 + px, d);
  }

  // 合成：紙上的光暈在下，玻璃在上；整體乘上不透明度
  vec3 outc = col * body + pc * (1.0 - body);
  float outa = body + pa * (1.0 - body);
  outc *= op; outa *= op;
  outc += (dither(fc, 0.0) - 0.5) / 255.0 * step(0.001, outa);
  outa += (dither(fc, 3.0) - 0.5) / 255.0 * step(0.001, outa);
  gl_FragColor = vec4(outc, outa);
}
`;

  /* ------------------------------------------------------------ helpers */

  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function smooth(a, b, x) { var t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function wrap(x, p) { x %= p; return x < 0 ? x + p : x; }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function expoOut(t) { return t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.pow(2, -10 * t); }
  function cubicOut(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 3); }

  // 彈簧的解析解（任何 dt 都穩定）。回傳新位置，新速度放在 _v。
  var _v = 0;
  function crit(x, v, target, w, dt) {
    var e = Math.exp(-w * dt), d0 = x - target, k = v + w * d0;
    _v = (v - w * k * dt) * e;
    return target + (d0 + k * dt) * e;
  }
  function under(x, v, target, w, z, dt) {
    var wd = w * Math.sqrt(1 - z * z), d0 = x - target, B = (v + z * w * d0) / wd;
    var e = Math.exp(-z * w * dt), c = Math.cos(wd * dt), s = Math.sin(wd * dt);
    _v = e * ((B * wd - z * w * d0) * c - (d0 * wd + z * w * B) * s);
    return target + e * (d0 * c + B * s);
  }

  function decodeRho(b64) {
    var bin = global.atob(b64), n = bin.length >> 1, px = new Uint8Array(n * 4), i;
    for (i = 0; i < n; i++) {
      px[i * 4] = bin.charCodeAt(i * 2 + 1);     // 高位元組
      px[i * 4 + 1] = bin.charCodeAt(i * 2);     // 低位元組
      px[i * 4 + 3] = 255;
    }
    return { data: px, width: n };
  }

  /* ------------------------------------------------------ state machine */

  function machine(initial) {
    var current = STATES[initial] ? initial : 'idle', subs = [];
    return {
      get: function () { return current; },
      set: function (name) {
        if (!STATES[name] || name === current) return false;
        current = name;
        for (var i = 0; i < subs.length; i++) subs[i](STATES[name], name);
        return true;
      },
      on: function (fn) {
        subs.push(fn); fn(STATES[current], current);
        return function () { var i = subs.indexOf(fn); if (i >= 0) subs.splice(i, 1); };
      }
    };
  }

  function noop() {}

  // 沒有 WebGL：狀態機照常運作（CSS 備援可以訂閱），其餘都是空函式。
  function fallback(m, reduced) {
    var timer = 0;
    m.on(function (s) {
      clearTimeout(timer);
      if (s.hold > 0) timer = setTimeout(function () { m.set('idle'); }, s.hold * 1000);
    });
    return {
      supported: false, reduced: reduced,
      get state() { return m.get(); },
      setState: function (name) { m.set(name); }, onState: function (fn) { return m.on(fn); },
      place: noop, setVisible: noop, setTone: noop, pulse: noop, resize: noop,
      start: noop, stop: noop, destroy: function () { clearTimeout(timer); }, renderAt: noop,
      info: function () { return { calls: 0, pixelRatio: 1, width: 0, height: 0 }; }
    };
  }

  /* -------------------------------------------------------------- create */

  function create(canvas, THREE, options) {
    options = options || {};
    var mq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var reduced = options.reducedMotion != null ? !!options.reducedMotion : !!(mq && mq.matches);
    var m = machine(options.state);

    var gl = null, renderer = null;
    if (canvas && THREE && canvas.getContext) {
      var attrs = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
        preserveDrawingBuffer: !!options.preserveDrawingBuffer };
      try {
        gl = canvas.getContext('webgl2', attrs) || canvas.getContext('webgl', attrs) || canvas.getContext('experimental-webgl', attrs);
      } catch (e) { gl = null; }
      if (gl) {
        try {
          renderer = new THREE.WebGLRenderer({ canvas: canvas, context: gl, alpha: true, premultipliedAlpha: true,
            antialias: false, depth: false, stencil: false });
        } catch (e) { renderer = null; }
      }
    }
    if (!renderer) return fallback(m, reduced);

    var maxRatio = Math.min(options.maxPixelRatio || 2, 2);
    renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, maxRatio));
    renderer.autoClear = true;

    var rho = decodeRho(options.starRho16 || STAR_RHO16);
    var rhoTex = new THREE.DataTexture(rho.data, rho.width, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    rhoTex.magFilter = rhoTex.minFilter = THREE.LinearFilter;
    rhoTex.wrapS = THREE.RepeatWrapping; rhoTex.wrapT = THREE.ClampToEdgeWrapping;
    rhoTex.generateMipmaps = false; rhoTex.needsUpdate = true;

    var V2 = THREE.Vector2, V4 = THREE.Vector4;
    var shared = { uRes: { value: new V2(1, 1) }, uOrb: { value: new V4(0, 0, 1, 1) }, uField: { value: new V4(0, 0, 0, 0) } };
    var U = {
      uRes: shared.uRes, uOrb: shared.uOrb, uField: shared.uField,
      uQuad: { value: new V4(0, 0, 1, 1) },
      uShape: { value: new V4(1, 0, 0, 0) }, uGlass: { value: new V4(1, 1, 0, 1) },
      uLines: { value: new V4(1, 0, 0, 0) }, uWave: { value: new V4(0, 0, 0, 0) },
      uLoop: { value: new V4(0, 1, 0, 0) }, uLoopRot: { value: new THREE.Matrix3() },
      uBurst: { value: new V4(0, 0, 0, 0) }, uStar: { value: new V4(0, 1, 0, 0) },
      uRing: { value: new V4(0, 0.1, 0, 0) }, uAura: { value: new V4(1, 1, 0, 0) },
      tRho: { value: rhoTex }
    };
    var UF = { uRes: shared.uRes, uOrb: shared.uOrb, uField: shared.uField, uQuad: { value: new V4(0, 0, 1, 1) } };

    var geometry = new THREE.PlaneGeometry(2, 2);
    var fieldMat = new THREE.ShaderMaterial({ uniforms: UF, vertexShader: VERT, fragmentShader: FIELD_FRAG,
      depthTest: false, depthWrite: false, blending: THREE.NoBlending });
    var orbMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: ORB_FRAG,
      depthTest: false, depthWrite: false, transparent: true, premultipliedAlpha: true });
    orbMat.extensions.derivatives = true;       // WebGL1 的 fwidth
    var fieldMesh = new THREE.Mesh(geometry, fieldMat), orbMesh = new THREE.Mesh(geometry, orbMat);
    fieldMesh.frustumCulled = orbMesh.frustumCulled = false;
    fieldMesh.renderOrder = 0; orbMesh.renderOrder = 1;
    var scene = new THREE.Scene(), camera = new THREE.Camera();
    scene.add(fieldMesh); scene.add(orbMesh);

    /* ---- 模擬狀態（全部預先配置，逐格不產生物件） ---- */
    var tgt = STATES[m.get()], cur = {}, vel = {}, i;
    var scale = { x: 1, v: 0 };
    var ph = { film: 0, cloud: 0, veil: 0, drift: 0, wave: 0, twist: 0, breath: 0, wobA: 0, wobB: 0,
      f1: 0, f2: 0, f3: 0, scan: 0, beat: 0, prec: 0, spark: 0 };
    var beatIdx = 0;
    var ans = { t: -1, gate: 0, gv: 0, residual: 0 };      // answer 的一次性時間軸
    var tap = { t: -1 };                                   // pulse()
    var pos = { x: 0, y: 0, r: 100, vx: 0, vy: 0, vr: 0, tx: 0, ty: 0, tr: 100, placed: false };
    var vis = { x: options.visible != null ? clamp01(options.visible) : 1, v: 0, t: 1 };
    var tone = { x: options.tone != null ? clamp01(options.tone) : 0, v: 0, t: 0 };
    vis.t = vis.x; tone.t = tone.x;
    var holdT = 0, simSteps = 0, width = 0, height = 0, ratio = 1, loopOpen = 0;
    var raf = 0, running = false, lost = false, destroyed = false, last = 0, drewEmpty = false;
    var STEP = 1 / 120;

    function settle() {                 // 直接落在目前狀態的目標（建立時、renderAt 倒帶時）
      for (i = 0; i < KEYS.length; i++) { cur[KEYS[i]] = tgt[KEYS[i]]; vel[KEYS[i]] = 0; }
      scale.x = tgt.scale; scale.v = 0;
      for (var k in ph) ph[k] = 0;
      loopOpen = tgt.loop; beatIdx = 0; ans.t = -1; ans.gate = 0; ans.gv = 0; ans.residual = 0; tap.t = -1; holdT = 0; simSteps = 0;
      pos.x = pos.tx; pos.y = pos.ty; pos.r = pos.tr; pos.vx = pos.vy = pos.vr = 0;
      vis.x = vis.t; vis.v = 0; tone.x = tone.t; tone.v = 0;
    }
    settle();

    // 算繪器訂閱狀態機：換目標、觸發一次性的動作
    m.on(function (s, name) {
      var first = tgt === s;
      tgt = s; holdT = 0;
      if (first) return;
      if (s.burst > 0) {                                  // answer：光芒 → 星芒
        ans.residual = Math.max(ans.residual, starAlpha());
        ans.t = 0; ans.gate = 1; ans.gv = 0;
        if (!reduced) { scale.v += 1.55; vel.loop -= 6; }  // 向外的一次過衝；環帶收得快一點
      }
      if (name === 'think' && !reduced) scale.v -= 0.32;  // 進入思考前先收一下
    });

    function starAlpha() {
      if (ans.t < 0) return ans.residual;
      var t = reduced ? ans.t * 0.6 : ans.t;
      return Math.max(smooth(0.50, 1.00, t) * ans.gate, ans.residual);
    }

    function step(dt) {
      var ts = reduced ? 0.16 : 1, k, key, slow = reduced ? 0.55 : 1;
      for (i = 0; i < KEYS.length; i++) {
        key = KEYS[i];
        cur[key] = crit(cur[key], vel[key], tgt[key], RATE[key] * slow, dt); vel[key] = _v;
      }
      // 縮放：欠阻尼（ζ≈0.42）→ 有一次看得見的過衝再安定；reduced 時改臨界阻尼
      scale.x = reduced ? crit(scale.x, scale.v, tgt.scale, 5, dt) : under(scale.x, scale.v, tgt.scale, 12.5, 0.42, dt);
      scale.v = _v;
      pos.x = crit(pos.x, pos.vx, pos.tx, 9, dt); pos.vx = _v;
      pos.y = crit(pos.y, pos.vy, pos.ty, 9, dt); pos.vy = _v;
      pos.r = crit(pos.r, pos.vr, pos.tr, 9, dt); pos.vr = _v;
      vis.x = crit(vis.x, vis.v, vis.t, 6, dt); vis.v = _v;
      tone.x = crit(tone.x, tone.v, tone.t, 3.5, dt); tone.v = _v;

      k = cur.flow * ts * dt;
      ph.film = wrap(ph.film + 0.24 * k, TAU);   ph.cloud = wrap(ph.cloud + 0.34 * k, TAU);
      ph.veil = wrap(ph.veil + 0.60 * k, TAU);   ph.drift = wrap(ph.drift + 0.20 * k, 1);
      ph.wave = wrap(ph.wave + 1.30 * k, TAU);   ph.twist = wrap(ph.twist + 0.42 * k, TAU);
      ph.wobA = wrap(ph.wobA + 0.52 * k, TAU);   ph.wobB = wrap(ph.wobB + 0.37 * k, TAU);
      ph.prec = wrap(ph.prec + 0.40 * k, TAU);   ph.spark = wrap(ph.spark + 5.0 * k, TAU);
      ph.f1 = wrap(ph.f1 + 0.085 * ts * dt, TAU); ph.f2 = wrap(ph.f2 + 0.061 * ts * dt, TAU);
      ph.f3 = wrap(ph.f3 + 0.047 * ts * dt, TAU);
      ph.breath = wrap(ph.breath + TAU * cur.breath * (reduced ? 0.3 : 1) * dt, TAU);
      ph.scan = wrap(ph.scan + ts * dt / 2.4, 1);
      ph.beat += ts * dt / BEAT;
      if (ph.beat >= 1) { ph.beat -= 1; beatIdx = (beatIdx + 1) % 8; }

      if (ans.t >= 0) {
        ans.t += dt;
        if (tgt.burst > 0) { ans.gate = 1; ans.gv = 0; }
        else { ans.gate = crit(ans.gate, ans.gv, 0, reduced ? 2.6 : 4.2, dt); ans.gv = _v; if (ans.gate < 0.002) { ans.t = -1; ans.gate = 0; } }
      }
      // 環帶張開的程度：出現時跟著 loop 走，退場時維持角度、原地縮小淡出
      if (cur.loop > loopOpen) loopOpen = cur.loop; else if (cur.loop < 0.01) loopOpen = 0;
      if (ans.residual > 0) { ans.residual *= Math.exp(-9 * dt); if (ans.residual < 0.002) ans.residual = 0; }
      if (tap.t >= 0) { tap.t += dt; if (tap.t > 1.2) tap.t = -1; }
      if (tgt.hold > 0) { holdT += dt; if (holdT >= tgt.hold * (reduced ? 1.6 : 1)) m.set('idle'); }
    }

    function sync() {
      var W = width * ratio, H = height * ratio, Rpx = Math.max(pos.r * ratio, 1);
      var cx = pos.x * ratio, cy = (height - pos.y) * ratio;
      var br = Math.sin(ph.breath + 0.35 * Math.sin(ph.breath));           // 吸快吐慢
      var sc = scale.x * (1 + cur.breathAmp * br);
      shared.uRes.value.set(W, H);
      shared.uOrb.value.set(cx, cy, Rpx, ratio);
      shared.uField.value.set(tone.x, ph.f1, ph.f2, ph.f3);
      var hx = EXTENT * Rpx * 1.12 / W * 2, hy = EXTENT * Rpx * 1.12 / H * 2;
      U.uQuad.value.set(cx / W * 2 - 1, cy / H * 2 - 1, hx, hy);
      U.uShape.value.set(sc, cur.wobble, ph.wobA, ph.wobB);

      // 拍點：一拍內轉速有緩入緩出的脈衝，但不會停下來（turn=0 時等速）
      var bf = ph.beat, pulseF = mix(bf, 0.32 * bf + 0.68 * easeInOut(clamp01(bf / 0.72)), reduced ? 0 : cur.turn);
      var twist = wrap((beatIdx + pulseF) * (Math.PI / 4), TAU);
      var swell = Math.sin(Math.PI * clamp01(bf / 0.9));                   // 拍點的亮度與光圈
      swell = swell * swell * (reduced ? 0 : cur.turn);

      // answer 的時間軸
      var t = ans.t, g = ans.gate, rayA = 0, ext = 0, res = 0, sA = ans.residual, sS = 1, sR = 0, flare = 0;
      var ringR = 0, ringW = 0.1, ringA = 0, bloom = 0;
      if (t >= 0) {
        if (reduced) {                                     // 不閃、不放射：星芒慢慢浮現再融掉
          var tr = t * 0.6;
          sA = Math.max(smooth(0.2, 1.3, tr) * g, sA); sS = mix(1.12, 1.0, cubicOut(tr / 1.4)); flare = 0.5 * smooth(0.6, 1.6, tr) * g;
        } else {
          ext = expoOut(t / 0.55);
          res = smooth(0.40, 1.02, t);
          rayA = smooth(0, 0.07, t) * (1 - smooth(0.85, 1.35, t)) * g;
          sA = Math.max(smooth(0.50, 1.00, t) * g, sA);
          sS = mix(1.22, 1.0, cubicOut((t - 0.45) / 0.7)) * (1 + 0.28 * (1 - g));     // 凝聚；融回時微微散開
          sR = -(Math.PI / 2) * (1 - cubicOut((t - 0.40) / 0.75));                    // 轉四分之一圈到位
          flare = smooth(0.62, 1.05, t) * (1 - 0.55 * smooth(1.1, 1.9, t)) * g;
          bloom = (1 - Math.exp(-t / 0.035)) * Math.exp(-t / 0.20) * 0.95 * g;
          ringR = 0.30 + 1.95 * expoOut(t / 1.15); ringW = 0.07 + 0.20 * clamp01(t / 1.0);
          ringA = smooth(0, 0.06, t) * (1 - smooth(0.15, 1.10, t)) * g;
        }
      }
      if (tap.t >= 0 && !reduced) {                        // pulse()：小一號的光圈與泛光
        var pt = tap.t, pr = 0.9 + 0.75 * expoOut(pt / 0.8), pa = 0.5 * smooth(0, 0.05, pt) * (1 - smooth(0.1, 0.8, pt));
        if (pa > ringA) { ringR = pr; ringW = 0.06 + 0.10 * clamp01(pt / 0.8); ringA = pa; }
        bloom = Math.max(bloom, 0.38 * (1 - Math.exp(-pt / 0.03)) * Math.exp(-pt / 0.16));
      } else if (tap.t >= 0) {
        bloom = Math.max(bloom, 0.12 * Math.sin(Math.PI * clamp01(tap.t / 1.2)));
      }

      U.uGlass.value.set(vis.x, cur.glow * (0.86 + 0.14 * br), ph.film, cur.film);
      U.uLines.value.set(cur.lines, cur.wave, ph.drift, ph.veil);
      var sp = ph.scan / 0.62, scanPos = mix(-1.25, 1.25, sp < 1 ? sp * sp * (3 - 2 * sp) : 1);
      U.uWave.value.set(ph.wave, ph.twist, scanPos, cur.scan * smooth(0, 0.12, sp) * (1 - smooth(0.85, 1.0, sp)));

      // 環帶：出現量 0→1 時由「側看的一條帶」傾斜張開成環
      var L = clamp01(cur.loop), Le = L * L * (3 - 2 * L), Lo = clamp01(loopOpen), Oe = Lo * Lo * (3 - 2 * Lo);
      var tilt = mix(0.32, 1.16 + 0.10 * Math.sin(ph.prec), Oe), roll = mix(0.0, -0.34 + 0.12 * Math.sin(ph.prec + 1.3), Oe);
      var c = Math.cos(roll), s = Math.sin(roll), C = Math.cos(tilt), S = Math.sin(tilt);
      U.uLoopRot.value.set(c, s, 0, -C * s, C * c, S, S * s, -S * c, C);
      U.uLoop.value.set(smooth(0.02, 0.75, L), mix(0.62, 1.0, Le) * (1 + 0.012 * swell), twist, swell);

      U.uBurst.value.set(rayA, ext, res, ph.spark);
      U.uStar.value.set(sA, sS, sR, flare);
      U.uRing.value.set(ringR, ringW, ringA, bloom);
      U.uAura.value.set(1 + 0.10 * br + 0.5 * bloom, 1.04 + 0.42 * clamp01(bf / 0.9), 0.14 * (1 - clamp01(bf / 0.9)) * swell, ph.cloud);
    }

    function draw() {
      if (lost || destroyed) return;
      var showField = tone.x > 0.002, showOrb = vis.x > 0.002;
      if (!showField && !showOrb) {                        // 什麼都看不到：清一次就不再畫
        if (!drewEmpty) { renderer.clear(); drewEmpty = true; }
        return;
      }
      drewEmpty = false;
      fieldMesh.visible = showField; orbMesh.visible = showOrb;
      sync();
      renderer.render(scene, camera);
    }

    function frame(now) {
      raf = 0;
      if (!running || lost || destroyed) return;
      var dt = (now - last) / 1000; last = now;
      if (dt > 0.1) dt = 0.1; else if (dt < 0) dt = 0;
      step(dt); draw();
      raf = global.requestAnimationFrame(frame);
    }
    function wake() {
      if (running && !raf && !lost && !destroyed && !document.hidden) {
        last = global.performance.now(); raf = global.requestAnimationFrame(frame);
      }
    }
    function sleep() { if (raf) { global.cancelAnimationFrame(raf); raf = 0; } }

    function resize() {
      var w = canvas.clientWidth || canvas.width || 1, h = canvas.clientHeight || canvas.height || 1;
      var r = Math.min(global.devicePixelRatio || 1, maxRatio);
      if (w === width && h === height && r === ratio) return;
      if (!pos.placed) { pos.tx = pos.x = w / 2; pos.ty = pos.y = h / 2; pos.tr = pos.r = Math.min(w, h) * 0.25; }
      width = w; height = h; ratio = r;
      renderer.setPixelRatio(r);
      renderer.setSize(w, h, false);
      if (!running) draw();
    }

    function onVisibility() { if (document.hidden) sleep(); else wake(); }
    function onLost(e) { e.preventDefault(); lost = true; sleep(); }
    function onRestored() { lost = false; drewEmpty = false; width = 0; resize(); wake(); }
    function onMotion(e) { reduced = options.reducedMotion != null ? !!options.reducedMotion : !!e.matches; api.reduced = reduced; }
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onLost, false);
    canvas.addEventListener('webglcontextrestored', onRestored, false);
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', onMotion); else if (mq.addListener) mq.addListener(onMotion); }
    var ro = global.ResizeObserver ? new global.ResizeObserver(function () { resize(); }) : null;
    if (ro) ro.observe(canvas);

    var api = {
      supported: true,
      reduced: reduced,
      get state() { return m.get(); },
      setState: function (name) { m.set(name); wake(); },
      onState: function (fn) { return m.on(fn); },
      /** rect = { x, y, r }：canvas 內的中心與半徑（CSS px）。immediate 為真時不做跟隨的緩動。 */
      place: function (rect, immediate) {
        if (!rect) return;
        if (rect.x != null) pos.tx = +rect.x;
        if (rect.y != null) pos.ty = +rect.y;
        if (rect.r != null) pos.tr = Math.max(+rect.r, 1);
        if (immediate || !pos.placed) { pos.x = pos.tx; pos.y = pos.ty; pos.r = pos.tr; pos.vx = pos.vy = pos.vr = 0; }
        pos.placed = true;
        if (!running) draw();
      },
      setVisible: function (v) { vis.t = clamp01(+v); wake(); },
      setTone: function (v) { tone.t = clamp01(+v); wake(); },
      pulse: function () { tap.t = 0; if (!reduced) scale.v += 1.25; wake(); },
      resize: resize,
      start: function () { if (destroyed) return; running = true; wake(); },
      stop: function () { running = false; sleep(); },
      destroy: function () {
        if (destroyed) return;
        running = false; sleep(); destroyed = true;
        document.removeEventListener('visibilitychange', onVisibility);
        canvas.removeEventListener('webglcontextlost', onLost, false);
        canvas.removeEventListener('webglcontextrestored', onRestored, false);
        if (mq) { if (mq.removeEventListener) mq.removeEventListener('change', onMotion); else if (mq.removeListener) mq.removeListener(onMotion); }
        if (ro) ro.disconnect();
        geometry.dispose(); fieldMat.dispose(); orbMat.dispose(); rhoTex.dispose(); renderer.dispose();
      },
      /**
       * 不經 rAF、可重現地算到第 seconds 秒並畫一格（固定 1/120 秒步進）。
       * 時間往前就接著算；往回就從「目前狀態已安定」重新算起。
       */
      renderAt: function (seconds) {
        var n = Math.max(0, Math.round((+seconds || 0) / STEP));
        if (n < simSteps) settle();
        while (simSteps < n) { step(STEP); simSteps++; }
        draw();
      },
      info: function () {
        return { calls: renderer.info.render.calls, pixelRatio: ratio, width: width, height: height };
      }
    };

    resize();
    if (options.autoStart !== false) api.start();
    return api;
  }

  global.JuboAIOrb = { STATES: STATES, create: create };
})(window);
