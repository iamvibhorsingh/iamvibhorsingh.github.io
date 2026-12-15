// Harmonic synthesis helpers (pure functions, no dependencies).
import { equilibriumArgs } from './astro.js';

// h(t) in metres from complex coefficients re[k] = A cos G, im[k] = A sin G
export function tideAt(re, im, ms, mask = null) {
  const v = equilibriumArgs(ms);
  let h = 0;
  for (let k = 0; k < re.length; k++) {
    if (mask && !mask[k]) continue;
    h += re[k] * Math.cos(v[k]) + im[k] * Math.sin(v[k]);
  }
  return h;
}

export function series(re, im, t0, t1, stepMs, mask = null) {
  const out = [];
  for (let t = t0; t <= t1; t += stepMs) out.push([t, tideAt(re, im, t, mask)]);
  return out;
}

export const ampOf = (re, im) => Math.hypot(re, im);
export const phaseDeg = (re, im) => ((Math.atan2(im, re) * 180 / Math.PI) + 360) % 360;

// Next local extremum of sea level after t0 (ms). Returns { dt (ms), h (m) } or null.
function nextExtremum(re, im, t0, wantHigh, mask = null) {
  let maxA = 0;
  for (let k = 0; k < re.length; k++) {
    if (mask && !mask[k]) continue;
    maxA += Math.hypot(re[k], im[k]);
  }
  if (maxA < 1e-6) return null;
  const step = 5 * 60000, n = 6 * 24 * 12;
  let prev2 = tideAt(re, im, t0 - step, mask), prev = tideAt(re, im, t0, mask);
  for (let i = 1; i < n; i++) {
    const cur = tideAt(re, im, t0 + i * step, mask);
    const hit = wantHigh ? (prev > prev2 && prev >= cur) : (prev < prev2 && prev <= cur);
    if (hit) {
      const d = prev2 - 2 * prev + cur, off = d !== 0 ? 0.5 * (prev2 - cur) / d : 0;
      const dt = (i - 1 + off) * step;
      if (dt > 120000) return { dt, h: prev - 0.25 * (prev2 - cur) * off };
    }
    prev2 = prev; prev = cur;
  }
  return null;
}

export const nextHigh = (re, im, t0, mask = null) => nextExtremum(re, im, t0, true, mask);
export const nextLow = (re, im, t0, mask = null) => nextExtremum(re, im, t0, false, mask);

// Tidal regime classification by form number F = (K1 + O1) / (M2 + S2)
export function tidalRegime(amps) {
  const semi = (amps[0] || 0) + (amps[1] || 0);
  const diurnal = (amps[2] || 0) + (amps[3] || 0);
  const F = semi > 1e-6 ? diurnal / semi : Infinity;
  if (F < 0.25) return { F, label: 'Semidiurnal', desc: 'Two roughly equal high and low tides each day.' };
  if (F < 1.5) return { F, label: 'Mixed semidiurnal', desc: 'Two high and two low tides each day of noticeably different heights.' };
  if (F < 3.0) return { F, label: 'Mixed diurnal', desc: 'Strong daily inequality; many days have only one clear high tide.' };
  return { F, label: 'Diurnal', desc: 'One high tide and one low tide each day, driven mostly by K1 and O1.' };
}
