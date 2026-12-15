/**
 * WebGL2 (#version 300 es) 3-pass hyperbolic renderer:
 *   Pass 1: Analytic background & {p, q} Coxeter tessellation (full-screen triangle)
 *   Pass 2: Instanced geodesic arc ribbons (24 segments/edge, additive glow)
 *   Pass 3: Instanced celestial jewel nodes (conformal scaled, selection/hover aura)
 *
 * Mobile WebGL2 safe: requires zero float-FBO or MRT extensions.
 */

(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  const {
    IDENTITY_CAM,
    coxeterParams,
    hexToRgb01,
    mobiusInverse,
  } = HC.math;

const EDGE_SEGMENTS = 24;
const EDGE_VERTEX_COUNT = EDGE_SEGMENTS * 6;

const GLSL_COMMON = /* glsl */ `
vec2 cMul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

vec2 cConj(vec2 a) {
  return vec2(a.x, -a.y);
}

vec2 cDiv(vec2 a, vec2 b) {
  float d = max(1e-20, dot(b, b));
  return vec2(a.x * b.x + a.y * b.y, a.y * b.x - a.x * b.y) / d;
}

vec2 mobiusApply(vec2 z, vec4 cam) {
  vec2 rz = cMul(cam.xy, z);
  vec2 num = rz + cam.zw;
  vec2 den = cMul(cConj(cam.zw), rz) + vec2(1.0, 0.0);
  return cDiv(num, den);
}

vec2 applyBloom(vec2 z, float bloom) {
  float b = clamp(bloom, 0.0, 1.5);
  if (b >= 0.999 && b <= 1.001) return z;
  float r = length(z);
  if (r < 1e-6) return z;
  float rc = min(0.9992, r);
  float d = 0.5 * log((1.0 + rc) / max(1e-5, 1.0 - rc));
  float dScaled = clamp(d * b, 0.0, 6.0);
  float e2 = exp(2.0 * dScaled);
  float rb = (e2 - 1.0) / (e2 + 1.0);
  return z * (rb / r);
}

vec3 projectModel(vec2 z, float morph) {
  float r2 = dot(z, z);
  float inv = 1.0 / (1.0 + r2);
  float m = clamp(morph, 0.0, 2.0);
  if (m <= 1.0) {
    float k = 2.0 * inv;
    vec2 p = mix(z, z * k, m);
    float sz = (1.0 - r2) * inv;
    float depth = mix(1.0, sz, m);
    return vec3(p, depth);
  }
  float u = m - 1.0;
  vec2 sxy = 2.0 * z * inv;
  float sz = (1.0 - r2) * inv;
  float tilt = u * 0.46;
  float sZoom = 1.0 - 0.10 * u;
  float fovFactor = u / 3.6;
  float cosT = cos(tilt);
  float sinT = sin(tilt);
  float rx = sxy.x;
  float ry = sxy.y * cosT + sz * sinT;
  float rz = -sxy.y * sinT + sz * cosT;
  float denom = 1.0 - rz * fovFactor;
  return vec3((sZoom * rx) / denom, (sZoom * ry) / denom, rz);
}
`;

// ---------------------------------------------------------------------------
// Pass 1: Analytic Background & {p, q} Tiling
// ---------------------------------------------------------------------------
const BG_VS = `#version 300 es
precision highp float;
precision highp int;

void main() {
  vec2 pos = vec2(
    gl_VertexID == 1 ? 3.0 : -1.0,
    gl_VertexID == 2 ? 3.0 : -1.0
  );
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const BG_FS = `#version 300 es
precision highp float;
precision highp int;

uniform vec2 u_centerPx;
uniform float u_radiusPx;
uniform vec4 u_camInv;
uniform float u_morph;
uniform float u_time;

uniform float u_sinP;
uniform float u_cosP;
uniform float u_cx;
uniform float u_R;
uniform float u_rVertex;
uniform int u_motif;
uniform vec3 u_tileA;
uniform vec3 u_tileB;
uniform vec3 u_edgeCol;

out vec4 fragColor;

${GLSL_COMMON}

void main() {
  vec2 q = (gl_FragCoord.xy - u_centerPx) / u_radiusPx;
  float m = clamp(u_morph, 0.0, 2.0);
  vec3 voidCol = vec3(0.0157, 0.0235, 0.0471); // #04060c

  bool hit = false;
  vec2 z = vec2(0.0);
  vec3 domeNormal = vec3(0.0, 0.0, 1.0);
  float outsideDist = 0.0;
  float insidePxDist = 1e6;

  if (m <= 1.0) {
    float qLen = length(q);
    outsideDist = qLen - 1.0;
    insidePxDist = (1.0 - qLen) * u_radiusPx;
    if (qLen < 1.0) {
      hit = true;
      if (qLen > 1e-6) {
        float rKlein = qLen / (1.0 + sqrt(max(0.0, 1.0 - qLen * qLen)));
        float r = mix(qLen, rKlein, m);
        if (m > 1e-5 && m < 1.0 - 1e-5) {
          for (int i = 0; i < 6; i++) {
            float r2 = r * r;
            float f = (1.0 - m) * r2 * r - qLen * r2 + (1.0 + m) * r - qLen;
            float df = 3.0 * (1.0 - m) * r2 - 2.0 * qLen * r + (1.0 + m);
            r = clamp(r - f / max(1e-6, df), 0.0, 1.0);
          }
        }
        z = q * (r / qLen);
      }
    }
  } else {
    float u = m - 1.0;
    float tilt = u * 0.46;
    float sZoom = 1.0 - 0.10 * u;
    float k = u / 3.6;
    vec2 p = q / sZoom;
    float p2 = dot(p, p);
    float dHalf = 1.0 - p2 * (1.0 - k * k);
    float silDist = (sqrt(p2 * (1.0 - k * k)) - 1.0) * sZoom;
    outsideDist = max(0.0, silDist);

    if (dHalf >= 0.0) {
      float rz = (k * p2 + sqrt(dHalf)) / (k * k * p2 + 1.0);
      float rx = p.x * (1.0 - k * rz);
      float ry = p.y * (1.0 - k * rz);
      float cosT = cos(tilt);
      float sinT = sin(tilt);
      float sx = rx;
      float sy = ry * cosT - rz * sinT;
      float sz = ry * sinT + rz * cosT;

      float pxToSil = (-silDist) * u_radiusPx;
      float eqBlend = smoothstep(0.0, 0.12, u);
      float pxToEq = (sz * sZoom / max(0.3, sinT + 0.01)) * u_radiusPx;

      if (sz >= 0.0) {
        hit = true;
        z = vec2(sx, sy) / (1.0 + sz);
        domeNormal = normalize(vec3(rx, ry, rz));
        insidePxDist = mix(pxToSil, min(pxToSil, pxToEq), eqBlend);
      } else {
        outsideDist = min(max(0.0, -sz * 0.8), 1.0);
        insidePxDist = pxToEq;
      }
    } else {
      insidePxDist = (-silDist) * u_radiusPx;
    }
  }

  if (!hit) {
    float halo = exp(-max(0.0, outsideDist) * 9.0);
    float rimGlow = exp(-abs(insidePxDist) * 0.45);
    vec3 outCol = voidCol + u_edgeCol * (halo * 0.12 + rimGlow * 0.34);
    fragColor = vec4(outCol, 1.0);
    return;
  }

  float zz = clamp(dot(z, z), 0.0, 0.99999);
  vec2 wWorld = mobiusApply(z, u_camInv);
  float rWorld2 = clamp(dot(wWorld, wWorld), 0.0, 0.99999);
  float rWorld = sqrt(rWorld2);
  float hypRWorld = log((1.0 + rWorld) / max(1e-5, 1.0 - rWorld));

  // Fold w into fundamental {p, q} Schwarz triangle
  vec2 w = wWorld;
  vec2 nP = vec2(u_sinP, -u_cosP);
  vec2 circleCenter = vec2(u_cx, 0.0);
  float R2 = u_R * u_R;
  int parity = 0;

  for (int i = 0; i < 22; i++) {
    bool reflected = false;
    if (w.y < 0.0) {
      w.y = -w.y;
      parity++;
      reflected = true;
    }
    float dLine = dot(w, nP);
    if (dLine < 0.0) {
      w -= 2.0 * dLine * nP;
      parity++;
      reflected = true;
    }
    vec2 diff = w - circleCenter;
    float d2 = dot(diff, diff);
    if (d2 < R2) {
      w = circleCenter + diff * (R2 / max(1e-8, d2));
      parity++;
      reflected = true;
    }
    if (!reflected) break;
  }

  float ww = clamp(dot(w, w), 0.0, 0.99999);
  float metricScale = (1.0 - zz) / max(1e-4, 1.0 - ww);
  float distPoly = abs(length(w - circleCenter) - u_R);
  float pxPoly = distPoly * metricScale * u_radiusPx;

  float distBisector = min(abs(w.y), abs(dot(w, nP)));
  float pxBisector = distBisector * metricScale * u_radiusPx;

  float detailFade = smoothstep(0.0, 0.05, 1.0 - zz);
  float polyLine = (1.0 - smoothstep(0.6, 1.9, pxPoly)) * detailFade;
  float polyGlow = exp(-pxPoly * 0.42) * detailFade;
  float bisectorLine = (1.0 - smoothstep(0.4, 1.4, pxBisector)) * detailFade;

  float chiralParity = float(parity & 1);
  float cellR = clamp(length(w) / max(1e-4, u_rVertex), 0.0, 1.0);

  vec3 col;
  if (u_motif == 0) {
    // Astrolabe: midnight obsidian void + gossamer lattice + Poincaré distance rings
    vec3 baseA = mix(vec3(0.018, 0.027, 0.062), u_tileA * 0.35, 0.35);
    vec3 baseB = mix(vec3(0.024, 0.036, 0.082), u_tileB * 0.35, 0.35);
    col = mix(baseA, baseB, chiralParity * 0.55) * (1.0 - 0.16 * cellR);

    float ringFrac = abs(fract(hypRWorld + 0.5) - 0.5);
    float worldScale = (1.0 - zz) / max(1e-4, 1.0 - rWorld2);
    float pxRing = (ringFrac * 0.5 * (1.0 - rWorld2)) * worldScale * u_radiusPx;
    float ringLine = (1.0 - smoothstep(0.5, 1.7, pxRing)) * detailFade;

    col += u_edgeCol * (polyLine * 0.24 + polyGlow * 0.06 + bisectorLine * 0.05 + ringLine * 0.13);
  } else if (u_motif == 1) {
    // Stained Glass: luminous alternating facets + beveled Coxeter edges
    vec3 facet = mix(u_tileA, u_tileB, chiralParity);
    float depthShade = (0.72 + 0.28 * (1.0 - zz)) * (1.04 - 0.28 * cellR);
    col = facet * depthShade;
    col += u_edgeCol * (polyLine * 0.65 + polyGlow * 0.22 + bisectorLine * 0.07);
  } else {
    // Horocycle Interference: animated hyperbolic ripples + glowing Coxeter mirrors
    vec3 base = mix(u_tileA, u_tileB, chiralParity) * 0.52;
    float wave = pow(0.5 + 0.5 * sin(hypRWorld * 7.0 - u_time * 1.4), 3.0);
    float innerWave = pow(0.5 + 0.5 * sin(cellR * 9.0 + u_time * 1.1), 3.0);
    col = base + u_edgeCol * (wave * 0.28 * detailFade + innerWave * 0.1);
    col += u_edgeCol * (polyLine * 0.52 + polyGlow * 0.18 + bisectorLine * 0.12);
  }

  // Subtle radial dome illumination when morphed toward 3D hemisphere (m > 1)
  if (m > 1.0) {
    float domeWeight = m - 1.0;
    vec3 lightDir = normalize(vec3(-0.38, 0.55, 0.74));
    float diff = max(0.0, dot(domeNormal, lightDir));
    float fresnel = pow(1.0 - max(0.0, domeNormal.z), 2.8);
    vec3 lit = col * (0.68 + 0.52 * diff) + u_edgeCol * fresnel * 0.32;
    col = mix(col, lit, domeWeight);
  }

  // Crisp luminous horizon rim
  float horizonGlow = exp(-max(0.0, insidePxDist) * 0.28);
  float horizonLine = 1.0 - smoothstep(0.6, 2.2, max(0.0, insidePxDist));
  col += mix(u_edgeCol, vec3(0.82, 0.94, 1.0), 0.35) * (horizonGlow * 0.3 + horizonLine * 0.45);

  fragColor = vec4(col, 1.0);
}
`;

// ---------------------------------------------------------------------------
// Pass 2: Instanced Geodesic Arc Ribbons
// ---------------------------------------------------------------------------
const EDGE_VS = `#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec4 a_endpoints; // z1x, z1y, z2x, z2y
layout(location = 1) in vec4 a_color1;    // r, g, b, a
layout(location = 2) in vec4 a_color2;    // r, g, b, a
layout(location = 3) in vec4 a_meta;      // width, depthNorm, isCrossLink, highlight

uniform vec2 u_centerPx;
uniform float u_radiusPx;
uniform vec2 u_resolutionPx;
uniform vec4 u_cam;
uniform float u_morph;
uniform float u_bloom;

out vec2 v_uv;
out vec4 v_color;
out vec4 v_meta;
out float v_fade;

${GLSL_COMMON}

vec2 evalGeodesic(vec2 a, vec2 b, float t) {
  vec2 u = cDiv(b - a, vec2(1.0, 0.0) - cMul(cConj(a), b));
  float ru = length(u);
  if (ru < 1e-6) {
    return mix(a, b, t);
  }
  float rc = min(0.9995, ru);
  float d = 0.5 * log((1.0 + rc) / max(1e-6, 1.0 - rc));
  float dT = clamp(t * d, 0.0, 6.0);
  float e2 = exp(2.0 * dT);
  float rt = (e2 - 1.0) / (e2 + 1.0);
  vec2 w = u * (rt / ru);
  return cDiv(w + a, vec2(1.0, 0.0) + cMul(cConj(a), w));
}

void main() {
  int segIdx = gl_VertexID / 6;
  int corner = gl_VertexID % 6;

  float t0 = float(segIdx) / float(${EDGE_SEGMENTS});
  float t1 = float(segIdx + 1) / float(${EDGE_SEGMENTS});

  float t;
  float side;
  if (corner == 0) {
    t = t0; side = -1.0;
  } else if (corner == 1) {
    t = t1; side = -1.0;
  } else if (corner == 2 || corner == 3) {
    t = t0; side = 1.0;
  } else if (corner == 4) {
    t = t1; side = -1.0;
  } else {
    t = t1; side = 1.0;
  }

  vec2 w1 = mobiusApply(applyBloom(a_endpoints.xy, u_bloom), u_cam);
  vec2 w2 = mobiusApply(applyBloom(a_endpoints.zw, u_bloom), u_cam);

  vec2 pCurr = evalGeodesic(w1, w2, t);
  vec2 pPrev = evalGeodesic(w1, w2, max(0.0, t - 0.002));
  vec2 pNext = evalGeodesic(w1, w2, min(1.0, t + 0.002));

  vec3 qCurr = projectModel(pCurr, u_morph);
  vec3 qPrev = projectModel(pPrev, u_morph);
  vec3 qNext = projectModel(pNext, u_morph);

  vec2 delta = qNext.xy - qPrev.xy;
  float dLen = length(delta);
  vec2 dir = dLen > 1e-6 ? delta / dLen : vec2(1.0, 0.0);
  vec2 perp = vec2(-dir.y, dir.x);

  float confDensity = clamp(1.0 - dot(pCurr, pCurr), 0.02, 1.0);
  float pxFloor = 1.8 / max(1.0, u_radiusPx);
  float halfWidth = max(pxFloor, a_meta.x * (0.45 + 0.95 * pow(confDensity, 0.55)) * 1.45);

  vec2 qPos = qCurr.xy + perp * (side * halfWidth);
  vec2 pxPos = u_centerPx + qPos * u_radiusPx;
  gl_Position = vec4((pxPos / u_resolutionPx) * 2.0 - 1.0, 0.0, 1.0);

  v_uv = vec2(t, side);
  v_color = mix(a_color1, a_color2, t);
  v_meta = a_meta;

  float domeHorizon = max(0.0, u_morph - 1.0) / 3.6;
  float domeFade = u_morph > 1.0 ? smoothstep(domeHorizon - 0.04, domeHorizon + 0.06, qCurr.z) : 1.0;
  float edgeSpanFade = smoothstep(1e-5, 0.002, length(w2 - w1));
  float rimFade = smoothstep(0.0, 0.03, confDensity);
  float bloomFade = smoothstep(0.0, 0.1, u_bloom);
  v_fade = domeFade * edgeSpanFade * rimFade * bloomFade;
}
`;

const EDGE_FS = `#version 300 es
precision highp float;
precision highp int;

in vec2 v_uv;
in vec4 v_color;
in vec4 v_meta;
in float v_fade;

uniform float u_time;

out vec4 fragColor;

void main() {
  if (v_fade <= 0.002) discard;

  float dist = abs(v_uv.y);
  float core = exp(-dist * dist * 8.5);
  float halo = exp(-dist * dist * 2.0) * 0.42;
  float intensity = core + halo;

  vec3 col = mix(v_color.rgb, vec3(0.92, 0.97, 1.0), core * 0.45);
  float alpha = v_color.a * intensity * v_fade;

  if (v_meta.z > 0.5) {
    // Cross-link dashed energy pulses along geodesic
    float dash = smoothstep(0.18, 0.72, 0.5 + 0.5 * sin(v_uv.x * 36.0 - u_time * 3.4));
    float pulse = pow(0.5 + 0.5 * sin(v_uv.x * 12.0 - u_time * 2.2), 2.0);
    alpha *= (0.35 + 0.85 * dash) * (0.75 + 0.45 * pulse);
    col = mix(col, vec3(0.65, 0.92, 1.0), 0.35);
  } else if (v_meta.w > 0.1) {
    col *= 1.0 + 0.25 * v_meta.w;
  }

  fragColor = vec4(col, alpha);
}
`;

// ---------------------------------------------------------------------------
// Pass 3: Instanced Celestial Jewel Nodes
// ---------------------------------------------------------------------------
const NODE_VS = `#version 300 es
precision highp float;
precision highp int;

layout(location = 0) in vec2 a_z;
layout(location = 1) in vec4 a_color;
layout(location = 2) in vec4 a_meta; // baseSize, depthNorm, flags, importance

uniform vec2 u_centerPx;
uniform float u_radiusPx;
uniform vec2 u_resolutionPx;
uniform vec4 u_cam;
uniform float u_morph;
uniform float u_bloom;
uniform int u_selectedIndex;
uniform int u_hoveredIndex;

out vec2 v_uv;
out vec4 v_color;
out vec4 v_meta;
out vec2 v_state; // x: selected, y: hovered
out float v_quadScale;
out float v_fade;

${GLSL_COMMON}

void main() {
  int corner = gl_VertexID % 6;
  vec2 quad;
  if (corner == 0) quad = vec2(-1.0, -1.0);
  else if (corner == 1) quad = vec2(1.0, -1.0);
  else if (corner == 2 || corner == 3) quad = vec2(-1.0, 1.0);
  else if (corner == 4) quad = vec2(1.0, -1.0);
  else quad = vec2(1.0, 1.0);

  vec2 w = mobiusApply(applyBloom(a_z, u_bloom), u_cam);
  float r2 = min(0.9999, dot(w, w));
  float confFactor = 2.0 / max(1e-4, 1.0 - r2);
  float metricScale = pow(confFactor * 0.5, -0.68);

  vec3 proj = projectModel(w, u_morph);
  float domeHorizon = max(0.0, u_morph - 1.0) / 3.6;
  float domeFade = u_morph > 1.0 ? smoothstep(domeHorizon - 0.03, domeHorizon + 0.06, proj.z) : 1.0;
  float rimFade = smoothstep(0.0, 0.012, 1.0 - r2);
  float bloomFade = smoothstep(0.0, 0.08, u_bloom);
  float fade = domeFade * rimFade * bloomFade;

  bool isSelected = (gl_InstanceID == u_selectedIndex);
  bool isHovered = (gl_InstanceID == u_hoveredIndex);
  if (isSelected || isHovered) {
    fade = domeFade * bloomFade;
  }

  if (fade <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
    v_fade = 0.0;
    return;
  }

  float minRadius = 2.2 / max(1.0, u_radiusPx);
  float jewelRadius = max(minRadius, a_meta.x * metricScale);
  float quadScale = isSelected ? 2.4 : (isHovered ? 1.95 : 1.55);

  vec2 qPos = proj.xy + quad * (jewelRadius * quadScale);
  vec2 pxPos = u_centerPx + qPos * u_radiusPx;
  gl_Position = vec4((pxPos / u_resolutionPx) * 2.0 - 1.0, 0.0, 1.0);

  v_uv = quad;
  v_color = a_color;
  v_meta = a_meta;
  v_state = vec2(isSelected ? 1.0 : 0.0, isHovered ? 1.0 : 0.0);
  v_quadScale = quadScale;
  v_fade = fade;
}
`;

const NODE_FS = `#version 300 es
precision highp float;
precision highp int;

in vec2 v_uv;
in vec4 v_color;
in vec4 v_meta;
in vec2 v_state;
in float v_quadScale;
in float v_fade;

uniform float u_time;

out vec4 fragColor;

void main() {
  if (v_fade <= 0.002) discard;

  float d = length(v_uv);
  if (d > 1.0) discard;

  float jr = d * v_quadScale;
  int flags = int(v_meta.z + 0.5);
  bool isRoot = (flags & 1) != 0;
  bool isExtinct = (flags & 2) != 0;
  bool hasCrossLink = (flags & 4) != 0;

  float core = smoothstep(0.42, 0.14, jr);
  float body = smoothstep(0.62, 0.36, jr);
  float corona = exp(-jr * jr * 3.2) * 0.45;

  vec3 jewelCol = mix(v_color.rgb, vec3(1.0, 0.99, 0.96), core * 0.72);
  float alpha = max(body, corona);

  if (isExtinct) {
    float notch = exp(-pow((jr - 0.18) * 14.0, 2.0));
    jewelCol = mix(jewelCol, vec3(0.08, 0.09, 0.15), notch * 0.55);
  }

  if (isRoot) {
    float rootHalo = exp(-pow((jr - 0.78) * 7.5, 2.0)) * 0.65;
    jewelCol += vec3(1.0, 0.92, 0.72) * rootHalo;
    alpha = max(alpha, rootHalo);
  }

  if (hasCrossLink) {
    float orbit = exp(-pow((jr - 0.74) * 10.0, 2.0)) * 0.5;
    jewelCol += vec3(0.55, 0.92, 1.0) * orbit;
    alpha = max(alpha, orbit);
  }

  if (v_state.y > 0.5) {
    float hoverRing = exp(-pow((jr - 1.15) * 6.5, 2.0)) * 0.85;
    jewelCol += vec3(0.75, 0.95, 1.0) * hoverRing;
    alpha = max(alpha, hoverRing);
  }

  if (v_state.x > 0.5) {
    float pulse = 0.85 + 0.15 * sin(u_time * 4.0);
    float ring1 = exp(-pow((jr - 1.18) * 6.0, 2.0)) * 0.95;
    float ring2 = exp(-pow((jr - 1.62) * 5.0, 2.0)) * 0.55 * pulse;
    vec3 goldWhite = vec3(1.0, 0.95, 0.78);
    jewelCol = mix(jewelCol, goldWhite, 0.35 * core) + goldWhite * (ring1 + ring2);
    alpha = max(alpha, max(ring1, ring2));
  }

  fragColor = vec4(min(jewelCol, vec3(1.0)), clamp(alpha * v_color.a * v_fade, 0.0, 1.0));
}
`;

function compileShader(gl, type, source, label) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error(`Failed to create ${label} shader`);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) || 'Unknown shader compile error';
    gl.deleteShader(shader);
    throw new Error(`${label} shader compile failed:\n${log}`);
  }
  return shader;
}

function createProgram(gl, vsSource, fsSource, label) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource, `${label} VS`);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource, `${label} FS`);
  const program = gl.createProgram();
  if (!program) throw new Error(`Failed to create ${label} program`);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) || 'Unknown program link error';
    gl.deleteProgram(program);
    throw new Error(`${label} program link failed:\n${log}`);
  }
  return program;
}

function getUniformLocations(gl, program, names) {
  const locs = {};
  for (const name of names) {
    locs[name] = gl.getUniformLocation(program, name);
  }
  return locs;
}

function toRgb01(color, fallbackHex) {
  if (Array.isArray(color) && color.length >= 3) {
    return [
      Math.max(0, Math.min(1, Number(color[0]) || 0)),
      Math.max(0, Math.min(1, Number(color[1]) || 0)),
      Math.max(0, Math.min(1, Number(color[2]) || 0)),
    ];
  }
  if (typeof color === 'string') {
    return hexToRgb01(color);
  }
  return hexToRgb01(fallbackHex);
}

function parseTilingPalette(palette) {
  if (Array.isArray(palette)) {
    return [
      toRgb01(palette[0], '#0f1f3d'),
      toRgb01(palette[1], '#1c1238'),
      toRgb01(palette[2], '#38bdf8'),
    ];
  }
  if (palette && typeof palette === 'object') {
    return [
      toRgb01(palette.tileA, '#0f1f3d'),
      toRgb01(palette.tileB, '#1c1238'),
      toRgb01(palette.edge ?? palette.accent, '#38bdf8'),
    ];
  }
  return [
    hexToRgb01('#0f1f3d'),
    hexToRgb01('#1c1238'),
    hexToRgb01('#38bdf8'),
  ];
}

function parseMotifIndex(motif) {
  if (typeof motif === 'number') return Math.max(0, Math.min(2, Math.round(motif)));
  if (typeof motif === 'string') {
    const s = motif.toLowerCase();
    if (s.includes('stain') || s.includes('glass')) return 1;
    if (s.includes('horo') || s.includes('wave')) return 2;
  }
  return 0;
}

class HyperbolicRenderer {
  /**
   * @param {HTMLCanvasElement} canvas
   */
  constructor(canvas) {
    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) {
      throw new Error('WebGL2 is not supported in this browser context.');
    }

    this.canvas = canvas;
    this.gl = gl;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.viewport = { cx: 0, cy: 0, radius: 1 };
    this.centerPx = new Float32Array([0, 0]);
    this.resolutionPx = new Float32Array([1, 1]);
    this.radiusPx = 1;

    this.edgeCount = 0;
    this.nodeCount = 0;

    // Compile all 3 shader programs
    this.bgProgram = createProgram(gl, BG_VS, BG_FS, 'Background');
    this.edgeProgram = createProgram(gl, EDGE_VS, EDGE_FS, 'Edges');
    this.nodeProgram = createProgram(gl, NODE_VS, NODE_FS, 'Nodes');

    this.bgUniforms = getUniformLocations(gl, this.bgProgram, [
      'u_centerPx',
      'u_radiusPx',
      'u_camInv',
      'u_morph',
      'u_time',
      'u_sinP',
      'u_cosP',
      'u_cx',
      'u_R',
      'u_rVertex',
      'u_motif',
      'u_tileA',
      'u_tileB',
      'u_edgeCol',
    ]);

    this.edgeUniforms = getUniformLocations(gl, this.edgeProgram, [
      'u_centerPx',
      'u_radiusPx',
      'u_resolutionPx',
      'u_cam',
      'u_morph',
      'u_bloom',
      'u_time',
    ]);

    this.nodeUniforms = getUniformLocations(gl, this.nodeProgram, [
      'u_centerPx',
      'u_radiusPx',
      'u_resolutionPx',
      'u_cam',
      'u_morph',
      'u_bloom',
      'u_time',
      'u_selectedIndex',
      'u_hoveredIndex',
    ]);

    // VAOs & VBOs
    this.bgVao = gl.createVertexArray();

    this.edgeVao = gl.createVertexArray();
    this.edgeVbo = gl.createBuffer();
    gl.bindVertexArray(this.edgeVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.edgeVbo);
    const edgeStride = 16 * 4;
    for (let loc = 0; loc < 4; loc++) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, edgeStride, loc * 16);
      gl.vertexAttribDivisor(loc, 1);
    }

    this.nodeVao = gl.createVertexArray();
    this.nodeVbo = gl.createBuffer();
    gl.bindVertexArray(this.nodeVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.nodeVbo);
    const nodeStride = 10 * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, nodeStride, 0);
    gl.vertexAttribDivisor(0, 1);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, nodeStride, 8);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, nodeStride, 24);
    gl.vertexAttribDivisor(2, 1);

    gl.bindVertexArray(null);
    gl.bindBuffer(gl.ARRAY_BUFFER, null);

    // Default tiling state
    this.tiling = {
      ...coxeterParams(7, 3),
      motif: 0,
      tileA: new Float32Array([0.06, 0.12, 0.24]),
      tileB: new Float32Array([0.11, 0.07, 0.22]),
      edgeCol: new Float32Array([0.22, 0.74, 0.97]),
    };
  }

  /**
   * Resize backing framebuffer and update viewport coordinates.
   * @param {number} width CSS width
   * @param {number} height CSS height
   * @param {number} dpr Device pixel ratio
   * @param {{ cx: number, cy: number, radius: number }} [viewport]
   */
  resize(width, height, dpr = 1, viewport) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.max(1, dpr);

    const wPx = Math.max(1, Math.round(this.width * this.dpr));
    const hPx = Math.max(1, Math.round(this.height * this.dpr));
    if (this.canvas.width !== wPx || this.canvas.height !== hPx) {
      this.canvas.width = wPx;
      this.canvas.height = hPx;
    }

    const vp = viewport || {
      cx: this.width * 0.5,
      cy: this.height * 0.5,
      radius: Math.min(this.width, this.height) * 0.44,
    };
    this.viewport = vp;

    const scaleX = wPx / this.width;
    const scaleY = hPx / this.height;
    this.resolutionPx[0] = wPx;
    this.resolutionPx[1] = hPx;
    this.centerPx[0] = vp.cx * scaleX;
    this.centerPx[1] = hPx - vp.cy * scaleY;
    this.radiusPx = Math.max(1, vp.radius * Math.min(scaleX, scaleY));
  }

  /**
   * Upload static universe GPU edge and node buffers.
   * @param {object} universe
   */
  uploadUniverse(universe) {
    const gl = this.gl;
    const { edgeCount, edgeBuffer, nodeCount, nodeBuffer } = universe.gpuData;
    this.edgeCount = edgeCount;
    this.nodeCount = nodeCount;

    gl.bindBuffer(gl.ARRAY_BUFFER, this.edgeVbo);
    gl.bufferData(gl.ARRAY_BUFFER, edgeBuffer, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, this.nodeVbo);
    gl.bufferData(gl.ARRAY_BUFFER, nodeBuffer, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  /**
   * Update background Coxeter tiling symmetry, motif, and palette.
   * @param {{ p: number, q: number, motif?: number|string, palette?: string[]|object }} config
   */
  setTiling({ p, q, motif = 0, palette } = {}) {
    const coxeter = coxeterParams(p, q);
    const [tileA, tileB, edgeCol] = parseTilingPalette(palette);
    this.tiling = {
      ...coxeter,
      motif: parseMotifIndex(motif),
      tileA: new Float32Array(tileA),
      tileB: new Float32Array(tileB),
      edgeCol: new Float32Array(edgeCol),
    };
  }

  /**
   * Render one frame of the hyperbolic universe.
   */
  render({
    cam = IDENTITY_CAM,
    morph = 0,
    bloom = 1,
    time = 0,
    selectedIndex = -1,
    hoveredIndex = -1,
  } = {}) {
    if (this.width <= 0 || this.height <= 0) return;

    const gl = this.gl;
    const activeCam = cam || IDENTITY_CAM;
    const invCam = mobiusInverse(activeCam);
    const t = this.tiling;

    gl.viewport(0, 0, this.resolutionPx[0], this.resolutionPx[1]);
    gl.clearColor(0.0157, 0.0235, 0.0471, 1.0); // #04060c
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Pass 1: Analytic Background & {p, q} Tiling
    gl.disable(gl.BLEND);
    gl.useProgram(this.bgProgram);
    gl.bindVertexArray(this.bgVao);
    gl.uniform2fv(this.bgUniforms.u_centerPx, this.centerPx);
    gl.uniform1f(this.bgUniforms.u_radiusPx, this.radiusPx);
    gl.uniform4f(this.bgUniforms.u_camInv, invCam.rx, invCam.ry, invCam.tx, invCam.ty);
    gl.uniform1f(this.bgUniforms.u_morph, morph);
    gl.uniform1f(this.bgUniforms.u_time, time);
    gl.uniform1f(this.bgUniforms.u_sinP, t.sinP);
    gl.uniform1f(this.bgUniforms.u_cosP, t.cosP);
    gl.uniform1f(this.bgUniforms.u_cx, t.cx);
    gl.uniform1f(this.bgUniforms.u_R, t.R);
    gl.uniform1f(this.bgUniforms.u_rVertex, t.rVertex);
    gl.uniform1i(this.bgUniforms.u_motif, t.motif);
    gl.uniform3fv(this.bgUniforms.u_tileA, t.tileA);
    gl.uniform3fv(this.bgUniforms.u_tileB, t.tileB);
    gl.uniform3fv(this.bgUniforms.u_edgeCol, t.edgeCol);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // Pass 2: Instanced Geodesic Arc Ribbons (additive bioluminescent glow)
    if (this.edgeCount > 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(this.edgeProgram);
      gl.bindVertexArray(this.edgeVao);
      gl.uniform2fv(this.edgeUniforms.u_centerPx, this.centerPx);
      gl.uniform1f(this.edgeUniforms.u_radiusPx, this.radiusPx);
      gl.uniform2fv(this.edgeUniforms.u_resolutionPx, this.resolutionPx);
      gl.uniform4f(
        this.edgeUniforms.u_cam,
        activeCam.rx,
        activeCam.ry,
        activeCam.tx,
        activeCam.ty
      );
      gl.uniform1f(this.edgeUniforms.u_morph, morph);
      gl.uniform1f(this.edgeUniforms.u_bloom, bloom);
      gl.uniform1f(this.edgeUniforms.u_time, time);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, EDGE_VERTEX_COUNT, this.edgeCount);
    }

    // Pass 3: Instanced Celestial Jewel Nodes
    if (this.nodeCount > 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(this.nodeProgram);
      gl.bindVertexArray(this.nodeVao);
      gl.uniform2fv(this.nodeUniforms.u_centerPx, this.centerPx);
      gl.uniform1f(this.nodeUniforms.u_radiusPx, this.radiusPx);
      gl.uniform2fv(this.nodeUniforms.u_resolutionPx, this.resolutionPx);
      gl.uniform4f(
        this.nodeUniforms.u_cam,
        activeCam.rx,
        activeCam.ry,
        activeCam.tx,
        activeCam.ty
      );
      gl.uniform1f(this.nodeUniforms.u_morph, morph);
      gl.uniform1f(this.nodeUniforms.u_bloom, bloom);
      gl.uniform1f(this.nodeUniforms.u_time, time);
      gl.uniform1i(this.nodeUniforms.u_selectedIndex, selectedIndex);
      gl.uniform1i(this.nodeUniforms.u_hoveredIndex, hoveredIndex);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, this.nodeCount);
    }

    gl.bindVertexArray(null);
  }

  /**
   * Release GPU resources.
   */
  dispose() {
    const gl = this.gl;
    gl.deleteProgram(this.bgProgram);
    gl.deleteProgram(this.edgeProgram);
    gl.deleteProgram(this.nodeProgram);
    gl.deleteVertexArray(this.bgVao);
    gl.deleteVertexArray(this.edgeVao);
    gl.deleteVertexArray(this.nodeVao);
    gl.deleteBuffer(this.edgeVbo);
    gl.deleteBuffer(this.nodeVbo);
  }
}

  HC.HyperbolicRenderer = HyperbolicRenderer;
})();
