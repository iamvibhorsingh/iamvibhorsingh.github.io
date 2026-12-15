/**
 * Pure ESM hyperbolic geometry & Poincaré disk math module.
 * Zero DOM or CDN dependencies.
 *
 * Coordinate convention: normalized disk coordinates where +x is right, +y is up.
 */

(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});

  const IDENTITY_CAM = Object.freeze({ rx: 1, ry: 0, tx: 0, ty: 0 });

const MAX_DISK_R = 0.9992;
const MAX_GEODESIC_R = 0.9995;
const DOME_TILT_MAX = 0.46;
const DOME_ZOOM_DROP = 0.10;
const DOME_CAM_DIST = 3.6;

/** @param {number[]} a @param {number[]} b */
function cAdd(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}

/** @param {number[]} a @param {number[]} b */
function cSub(a, b) {
  return [a[0] - b[0], a[1] - b[1]];
}

/** @param {number[]} a @param {number[]} b */
function cMul(a, b) {
  return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
}

/** @param {number[]} a @param {number[]} b */
function cDiv(a, b) {
  const denom = b[0] * b[0] + b[1] * b[1];
  if (denom < 1e-30) return [0, 0];
  return [
    (a[0] * b[0] + a[1] * b[1]) / denom,
    (a[1] * b[0] - a[0] * b[1]) / denom,
  ];
}

/** @param {number[]} a */
function cConj(a) {
  return [a[0], -a[1]];
}

/** @param {number[]} a */
function cAbs2(a) {
  return a[0] * a[0] + a[1] * a[1];
}

/** @param {number[]} a */
function cAbs(a) {
  return Math.hypot(a[0], a[1]);
}

/**
 * Clamp a complex coordinate inside the open Poincaré disk.
 * @param {number[]} z
 * @param {number} [maxR=0.9992]
 */
function clampDisk(z, maxR = MAX_DISK_R) {
  const r = Math.hypot(z[0], z[1]);
  if (r <= maxR) return [z[0], z[1]];
  const s = maxR / r;
  return [z[0] * s, z[1] * s];
}

/**
 * Convert a CSS hex color (#rrggbb or #rgb) into normalized [r, g, b] in 0..1.
 * @param {string} hex
 */
function hexToRgb01(hex) {
  if (typeof hex !== 'string') return [1, 1, 1];
  let clean = hex.trim();
  if (clean.startsWith('#')) clean = clean.slice(1);
  if (clean.length === 3) {
    clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
  }
  if (clean.length < 6) return [1, 1, 1];
  const n = parseInt(clean.slice(0, 6), 16);
  if (Number.isNaN(n)) return [1, 1, 1];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * Apply disk automorphism M(z) = (r*z + t) / (conj(t)*r*z + 1).
 * @param {number[]} z
 * @param {{ rx: number, ry: number, tx: number, ty: number }} cam
 */
function mobiusApply(z, cam = IDENTITY_CAM) {
  const { rx, ry, tx, ty } = cam;
  const rzX = rx * z[0] - ry * z[1];
  const rzY = rx * z[1] + ry * z[0];
  const numX = rzX + tx;
  const numY = rzY + ty;
  // conj(t) * (r * z) + 1
  const denX = tx * rzX + ty * rzY + 1;
  const denY = tx * rzY - ty * rzX;
  const denom = denX * denX + denY * denY;
  if (denom < 1e-30) return [0, 0];
  return [
    (numX * denX + numY * denY) / denom,
    (numY * denX - numX * denY) / denom,
  ];
}

/**
 * Exact inverse of a disk Möbius camera transform.
 * @param {{ rx: number, ry: number, tx: number, ty: number }} cam
 */
function mobiusInverse(cam = IDENTITY_CAM) {
  const rConj = [cam.rx, -cam.ry];
  const tInv = cMul(rConj, [cam.tx, cam.ty]);
  return {
    rx: cam.rx,
    ry: -cam.ry,
    tx: -tInv[0],
    ty: -tInv[1],
  };
}

/**
 * Pure hyperbolic translation mapping 0 -> t.
 * @param {number[]} t
 */
function mobiusTranslate(t) {
  const tc = clampDisk(t, MAX_DISK_R);
  return { rx: 1, ry: 0, tx: tc[0], ty: tc[1] };
}

/**
 * Pure Euclidean rotation around the origin.
 * @param {number} angle
 */
function mobiusRotate(angle) {
  return { rx: Math.cos(angle), ry: Math.sin(angle), tx: 0, ty: 0 };
}

/**
 * Compose two disk Möbius transforms: (m2 o m1)(z) = m2(m1(z)).
 * @param {{ rx: number, ry: number, tx: number, ty: number }} m2
 * @param {{ rx: number, ry: number, tx: number, ty: number }} m1
 */
function composeMobius(m2, m1) {
  const r1 = [m1.rx, m1.ry];
  const r2 = [m2.rx, m2.ry];
  const t1 = [m1.tx, m1.ty];
  const t2 = [m2.tx, m2.ty];

  const r2t1 = cMul(r2, t1);
  // D = 1 + conj(t2) * r2 * t1
  const D = cAdd([1, 0], cMul(cConj(t2), r2t1));
  const tPrime = clampDisk(cDiv(cAdd(r2t1, t2), D), MAX_DISK_R);

  const rRaw = cMul(cMul(r1, r2), cDiv(cConj(D), D));
  const rMag = Math.hypot(rRaw[0], rRaw[1]);
  const rNorm = rMag > 1e-12 ? [rRaw[0] / rMag, rRaw[1] / rMag] : [1, 0];

  return {
    rx: rNorm[0],
    ry: rNorm[1],
    tx: tPrime[0],
    ty: tPrime[1],
  };
}

/**
 * Incremental translation moving screen point p to screen point q.
 * @param {number[]} p
 * @param {number[]} q
 */
function mobiusDragStep(p, q) {
  const pC = clampDisk(p, 0.95);
  const qC = clampDisk(q, 0.95);
  return composeMobius(mobiusTranslate(qC), mobiusTranslate([-pC[0], -pC[1]]));
}

/**
 * Hyperbolic distance between two points in the Poincaré disk.
 * @param {number[]} z1
 * @param {number[]} z2
 */
function hypDistance(z1, z2) {
  const diff = cSub(z2, z1);
  const den = cSub([1, 0], cMul(cConj(z1), z2));
  const u = cDiv(diff, den);
  return 2 * Math.atanh(Math.min(0.999999, cAbs(u)));
}

/**
 * Poincaré conformal metric scale factor lambda(z) = 2 / (1 - |z|^2).
 * @param {number[]} z
 */
function conformalFactor(z) {
  return 2 / Math.max(1e-4, 1 - (z[0] * z[0] + z[1] * z[1]));
}

/**
 * Sample points along the Poincaré geodesic connecting z1 and z2.
 * @param {number[]} z1
 * @param {number[]} z2
 * @param {number} [steps=24]
 */
function sampleGeodesic(z1, z2, steps = 24) {
  const n = Math.max(1, Math.floor(steps));
  const a = clampDisk(z1, MAX_GEODESIC_R);
  const b = clampDisk(z2, MAX_GEODESIC_R);
  const u = cDiv(cSub(b, a), cSub([1, 0], cMul(cConj(a), b)));
  const ru = cAbs(u);

  const pts = new Array(n + 1);
  pts[0] = a;
  pts[n] = b;

  if (ru < 1e-8) {
    for (let i = 1; i < n; i++) {
      const t = i / n;
      pts[i] = clampDisk(
        [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        MAX_GEODESIC_R,
      );
    }
    return pts;
  }

  const d = Math.atanh(Math.min(0.999999, ru));
  const ux = u[0] / ru;
  const uy = u[1] / ru;
  const aConj = cConj(a);

  for (let i = 1; i < n; i++) {
    const t = i / n;
    const rt = Math.tanh(t * d);
    const w = [ux * rt, uy * rt];
    const p = cDiv(cAdd(w, a), cAdd([1, 0], cMul(aConj, w)));
    pts[i] = clampDisk(p, MAX_GEODESIC_R);
  }
  return pts;
}

/**
 * Compute camera along the geodesic flight centering targetScreenZ.
 * @param {{ rx: number, ry: number, tx: number, ty: number }} startCam
 * @param {number[]} targetScreenZ
 * @param {number} easeT
 */
function flightStepCamera(startCam, targetScreenZ, easeT) {
  const r = cAbs(targetScreenZ);
  if (r < 1e-6) return startCam;
  const d = Math.atanh(Math.min(MAX_DISK_R, r));
  const sMag = -Math.tanh(easeT * d);
  const s = [(sMag * targetScreenZ[0]) / r, (sMag * targetScreenZ[1]) / r];
  return composeMobius(mobiusTranslate(s), startCam);
}

/**
 * Project a Poincaré disk point through the 0..1..2 model morph:
 * 0 = Poincaré disk, 1 = Beltrami-Klein disk, 2 = 3D tilted hemisphere dome.
 * Must stay mathematically identical to projectModel in renderer.js.
 * @param {number[]} z
 * @param {number} morph
 */
function projectPoint(z, morph = 0) {
  const x = z[0];
  const y = z[1];
  const r2 = x * x + y * y;
  const inv = 1 / (1 + r2);
  const clampedMorph = Math.max(0, Math.min(2, morph));

  if (clampedMorph <= 1) {
    const k = 2 * inv;
    const px = x * (1 - clampedMorph) + x * k * clampedMorph;
    const py = y * (1 - clampedMorph) + y * k * clampedMorph;
    const sz = (1 - r2) * inv;
    const depth = 1 - clampedMorph + sz * clampedMorph;
    return { x: px, y: py, depth, visible: r2 <= 1.0001 };
  }

  const u = clampedMorph - 1;
  const sx = 2 * x * inv;
  const sy = 2 * y * inv;
  const sz = (1 - r2) * inv;

  const tilt = u * DOME_TILT_MAX;
  const sZoom = 1 - DOME_ZOOM_DROP * u;
  const fovFactor = u / DOME_CAM_DIST;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  const rx = sx;
  const ry = sy * cosT + sz * sinT;
  const rz = -sy * sinT + sz * cosT;
  const denom = 1 - rz * fovFactor;

  return {
    x: (sZoom * rx) / denom,
    y: (sZoom * ry) / denom,
    depth: rz,
    visible: rz >= fovFactor - 1e-6,
  };
}

/**
 * Exact analytic inverse of projectPoint(z, morph) in normalized disk space.
 * Returns [zx, zy] or null when (qx, qy) lies outside the visible domain.
 * @param {number} qx
 * @param {number} qy
 * @param {number} morph
 */
function unprojectPoint(qx, qy, morph = 0) {
  const clampedMorph = Math.max(0, Math.min(2, morph));

  if (clampedMorph <= 1) {
    const qLen = Math.hypot(qx, qy);
    if (qLen > 1) return null;
    if (qLen < 1e-12) return [0, 0];
    if (clampedMorph <= 1e-12) return [qx, qy];

    const rKlein = qLen / (1 + Math.sqrt(Math.max(0, 1 - qLen * qLen)));
    if (clampedMorph >= 1 - 1e-12) {
      const s = rKlein / qLen;
      return [qx * s, qy * s];
    }

    const m = clampedMorph;
    let r = qLen * (1 - m) + rKlein * m;
    for (let i = 0; i < 10; i++) {
      const r2 = r * r;
      const f = (1 - m) * r2 * r - qLen * r2 + (1 + m) * r - qLen;
      if (Math.abs(f) < 1e-15) break;
      const df = 3 * (1 - m) * r2 - 2 * qLen * r + (1 + m);
      r = Math.max(0, Math.min(1, r - f / df));
    }
    const s = r / qLen;
    return [qx * s, qy * s];
  }

  const u = clampedMorph - 1;
  const tilt = u * DOME_TILT_MAX;
  const sZoom = 1 - DOME_ZOOM_DROP * u;
  const k = u / DOME_CAM_DIST;

  const px = qx / sZoom;
  const py = qy / sZoom;
  const p2 = px * px + py * py;
  const dHalf = 1 - p2 * (1 - k * k);
  if (dHalf < 0) return null;

  const rz = (k * p2 + Math.sqrt(dHalf)) / (k * k * p2 + 1);
  const rx = px * (1 - k * rz);
  const ry = py * (1 - k * rz);

  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  const sx = rx;
  const sy = ry * cosT - rz * sinT;
  const sz = ry * sinT + rz * cosT;
  if (sz < 0) return null;

  const denom = 1 + sz;
  return [sx / denom, sy / denom];
}

/**
 * Compute fundamental Schwarz triangle mirror parameters for {p, q} hyperbolic tiling.
 * @param {number} p Polygon sides
 * @param {number} q Polygons meeting at each vertex
 */
function coxeterParams(p, q) {
  const sinP = Math.sin(Math.PI / p);
  const cosP = Math.cos(Math.PI / p);
  const cosQ = Math.cos(Math.PI / q);
  const rad = Math.max(1e-6, cosQ * cosQ - sinP * sinP);
  const denom = Math.sqrt(rad);
  const cx = cosQ / denom;
  const R = sinP / denom;
  const rVertex = Math.max(0, Math.cos(Math.PI / p + Math.PI / q) / denom);
  const angleDefect = Math.PI * (0.5 - 1 / p - 1 / q);

  return { sinP, cosP, cosQ, cx, R, rVertex, angleDefect };
}

  HC.math = {
    IDENTITY_CAM,
    cAdd,
    cSub,
    cMul,
    cDiv,
    cConj,
    cAbs,
    cAbs2,
    clampDisk,
    hexToRgb01,
    mobiusApply,
    mobiusInverse,
    mobiusTranslate,
    mobiusRotate,
    composeMobius,
    mobiusDragStep,
    hypDistance,
    conformalFactor,
    sampleGeodesic,
    flightStepCamera,
    projectPoint,
    unprojectPoint,
    coxeterParams,
  };
})();
