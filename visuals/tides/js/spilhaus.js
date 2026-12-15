// Spilhaus world-ocean projection ("Adams World in a Square II", oblique aspect).
//
// Sources (the d3 implementation is adapted from, and checked against, these):
//  - Athelstan Spilhaus (1979), "Atlas of the World with Geophysical Boundaries".
//  - O. S. Adams (1929), Conformal Projection of the Sphere Within a Square, USC&GS SP 153.
//  - Observable notebook "Spilhaus World Ocean Map in a Square" by Torben Jansen (@toja):
//    https://observablehq.com/@toja/spilhaus-world-ocean-map-in-a-square
//    -> aspect: d3.geoProjection(raw).rotate([-66.94970198, 49.56371678, 40.17823482]).scale(134.838125)
//    and "Adams World in a Square I & II" (@toja), itself a port of PROJ's adams.c
//    (elliptic-integral formulation after Bulirsch 1965).
// Here F(phi | m = 0.5) is evaluated with Carlson's symmetric form RF instead of the
// AGM series used upstream, and the inverse is a table-seeded Newton iteration.
//
// This module has no d3 dependency; makeSpilhaus(d3) wraps it in d3.geoProjection.

const { abs, max, min, sin, cos, asin, acos, tan, sqrt, PI } = Math;
const HALF_PI = PI / 2;
const RAD = PI / 180;

export const SPILHAUS_ROTATE = [-66.94970198, 49.56371678, 40.17823482];
export const SPILHAUS_SCALE = 134.838125;      // sphere maps onto a 500 x 500 square (d3 units)
export const SPILHAUS_HALF = 1.8540746773013719; // F(pi/2 | 0.5): half-width of the square in raw units

// Carlson's RF(x, y, z)
function carlsonRF(x, y, z) {
  for (let i = 0; i < 30; i++) {
    const lam = sqrt(x * y) + sqrt(y * z) + sqrt(z * x);
    x = 0.25 * (x + lam); y = 0.25 * (y + lam); z = 0.25 * (z + lam);
    const mu = (x + y + z) / 3;
    const dx = 1 - x / mu, dy = 1 - y / mu, dz = 1 - z / mu;
    if (max(abs(dx), abs(dy), abs(dz)) < 1e-9) {
      const e2 = dx * dy - dz * dz, e3 = dx * dy * dz;
      return (1 - e2 / 10 + e3 / 14 + e2 * e2 / 24 - 3 * e2 * e3 / 44) / sqrt(mu);
    }
  }
  return NaN;
}

// Incomplete elliptic integral of the first kind F(phi | m)
export function ellipticF(phi, m) {
  const s = sin(phi), c = cos(phi);
  return s * carlsonRF(c * c, 1 - m * s * s, 1);
}

function factory(a, b, sm, sn) {
  let m = asin(sqrt(max(0, min(1, 1 + min(0, cos(a + b))))));
  if (sm) m = -m;
  let n = asin(sqrt(max(0, min(1, abs(1 - max(0, cos(a - b)))))));
  if (sn) n = -n;
  return [ellipticF(m, 0.5), ellipticF(n, 0.5)];
}

// Raw forward in the rotated frame (radians). Spilhaus uses Adams II without the extra 45 deg turn.
export function spilhausRaw(lambda, phi) {
  const sp = tan(0.5 * phi);
  let a = cos(asin(max(-1, min(1, sp)))) * sin(0.5 * lambda);
  const sm = (sp + a) < 0;
  const sn = (sp - a) < 0;
  const b = acos(max(-1, min(1, sp)));
  a = acos(max(-1, min(1, a)));
  return factory(a, b, sm, sn);
}

// Seed table for the inverse: forward-project a 2 degree grid, bucket it in (x,y).
let seed = null;
const NB = 48;
function buildSeed() {
  const buckets = Array.from({ length: NB * NB }, () => []);
  const span = 2 * SPILHAUS_HALF * 1.0001;
  for (let j = -45; j <= 45; j++) {
    for (let i = -90; i <= 90; i++) {
      const lam = i * 2 * RAD, phi = j * 2 * RAD;
      const p = spilhausRaw(lam, phi);
      if (!isFinite(p[0]) || !isFinite(p[1])) continue;
      const bx = min(NB - 1, max(0, ((p[0] + span / 2) / span * NB) | 0));
      const by = min(NB - 1, max(0, ((p[1] + span / 2) / span * NB) | 0));
      buckets[by * NB + bx].push(lam, phi, p[0], p[1]);
    }
  }
  seed = { buckets, span };
}
function seedGuess(x, y) {
  if (!seed) buildSeed();
  const { buckets, span } = seed;
  const bx = min(NB - 1, max(0, ((x + span / 2) / span * NB) | 0));
  const by = min(NB - 1, max(0, ((y + span / 2) / span * NB) | 0));
  let best = null, bd = Infinity;
  for (let r = 0; r < 4 && !best; r++) {
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const X = bx + dx, Y = by + dy;
      if (X < 0 || Y < 0 || X >= NB || Y >= NB) continue;
      const bk = buckets[Y * NB + X];
      for (let k = 0; k < bk.length; k += 4) {
        const d = (bk[k + 2] - x) ** 2 + (bk[k + 3] - y) ** 2;
        if (d < bd) { bd = d; best = bk.slice(k, k + 2); }
      }
    }
  }
  return best || [0, 0];
}

// Raw inverse (x, y in raw units) -> [lambda, phi] radians in the rotated frame, or null outside the square.
spilhausRaw.invert = function (x, y) {
  if (abs(x) > SPILHAUS_HALF * 1.0005 || abs(y) > SPILHAUS_HALF * 1.0005) return null;
  let [lam, phi] = seedGuess(x, y);
  let best = [lam, phi], bestErr = Infinity;
  for (let it = 0; it < 24; it++) {
    const p = spilhausRaw(lam, phi);
    const dX = p[0] - x, dY = p[1] - y;
    const err = abs(dX) + abs(dY);
    if (err < bestErr) { bestErr = err; best = [lam, phi]; }
    if (err < 1e-9) break;
    const h = 1e-6;
    const sl = lam > 0 ? -h : h, sp = phi > 0 ? -h : h;
    const q1 = spilhausRaw(lam + sl, phi), q2 = spilhausRaw(lam, phi + sp);
    const a = (q1[0] - p[0]) / sl, c = (q1[1] - p[1]) / sl;
    const b = (q2[0] - p[0]) / sp, d = (q2[1] - p[1]) / sp;
    const det = a * d - b * c;
    if (!isFinite(det) || det === 0) break;
    let dl = (d * dX - b * dY) / det, dp = (-c * dX + a * dY) / det;
    const lim = 0.2;
    dl = max(-lim, min(lim, dl)); dp = max(-lim, min(lim, dp));
    lam = max(-PI, min(PI, lam - dl));
    phi = max(-HALF_PI, min(HALF_PI, phi - dp));
  }
  return bestErr < 1e-5 ? best : null;
};

export function makeSpilhaus(d3) {
  return d3.geoProjection(spilhausRaw).rotate(SPILHAUS_ROTATE).scale(SPILHAUS_SCALE);
}
