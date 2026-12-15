// Sea-surface elevation field rendered to a small offscreen canvas, shaded like a surface.
import { buildLookup, gather } from './data.js';
import { equilibriumArgs } from './astro.js';

export const LUT_SIZE = 2048;
export const params = { soft: 0.85 };   // metres; colour = ramp(tanh(h / soft)), set from the open-ocean 95th percentile
export const FADE_FROM = 63, FADE_TO = 66; // degrees of latitude over which the field fades into the no-data sea

// Diverging ramp: deep-sea navy in the middle so amphidromes read as calm dark nodes.
export const RAMP = [
  [-1.00, '#e6fdff'], [-0.80, '#76ecff'], [-0.58, '#1f9be0'], [-0.34, '#173f9a'], [-0.12, '#0d1b4f'],
  [0.00, '#0a0f2b'],
  [0.12, '#2a0f55'], [0.34, '#7d1b78'], [0.58, '#e0405a'], [0.80, '#ff9a3c'], [1.00, '#fff0b0'],
];

export function makeLut(d3) {
  const scale = d3.scaleLinear().domain(RAMP.map((r) => r[0])).range(RAMP.map((r) => r[1])).interpolate(d3.interpolateLab).clamp(true);
  const lut = new Uint32Array(LUT_SIZE);
  for (let i = 0; i < LUT_SIZE; i++) {
    const c = d3.rgb(scale(-1 + (2 * i) / (LUT_SIZE - 1)));   // lut is indexed by u = tanh(h / soft)
    lut[i] = (255 << 24) | (c.b << 16) | (c.g << 8) | c.r;
  }
  return { lut, scale };
}

export class Field {
  constructor(D, N, lut) {
    this.D = D; this.N = N; this.n = N * N; this.lut = lut;
    const n = this.n;
    this.re = Array.from({ length: D.K }, () => new Float32Array(n));
    this.im = Array.from({ length: D.K }, () => new Float32Array(n));
    this.h = new Float32Array(n);
    this.u = new Float32Array(n);
    this.fade = new Float32Array(n); this.coast = new Float32Array(n);
    this.lonlat = { lon: new Float32Array(n), lat: new Float32Array(n), rim: new Float32Array(n).fill(1) };
    this.L = null;
    this.cv = document.createElement('canvas'); this.cv.width = this.cv.height = N;
    this.ctx = this.cv.getContext('2d');
    this.img = this.ctx.createImageData(N, N);
    this.u32 = new Uint32Array(this.img.data.buffer);
  }
  // Recompute the pixel -> grid lookup for a view (call whenever the view geometry changes)
  setView(view) {
    view.fieldLonLat(this.N, this.lonlat);
    this.L = buildLookup(this.D, this.lonlat.lon, this.lonlat.lat, this.L);
    gather(this.D, this.L, this);
    const { lat } = this.lonlat, { idx, w } = this.L, nc = this.D.nearCoast;
    for (let p = 0; p < this.n; p++) {
      const t = (FADE_TO - Math.abs(lat[p])) / (FADE_TO - FADE_FROM), c = t < 0 ? 0 : t > 1 ? 1 : t;
      this.fade[p] = c * c * (3 - 2 * c);
      const q = 4 * p; this.coast[p] = nc ? w[q] * nc[idx[q]] + w[q + 1] * nc[idx[q + 1]] + w[q + 2] * nc[idx[q + 2]] + w[q + 3] * nc[idx[q + 3]] : 0;
    }
    this.view = view; this.viewVersion = view.version;
  }
  needsUpdate(view) { return this.view !== view || this.viewVersion !== view.version; }

  draw(ms, opts = {}) {
    const { N, n, h, re, im, L, u32, lut } = this;
    const ok = L.ok, rim = this.lonlat.rim, mask = opts.mask || null;
    const V = equilibriumArgs(ms), K = this.D.K;
    const c = V.map((v, k) => (!mask || mask[k]) ? Math.cos(v) : 0);
    const s = V.map((v, k) => (!mask || mask[k]) ? Math.sin(v) : 0);
    const r0 = re[0], i0 = im[0], r1 = re[1], i1 = im[1];
    const c0 = c[0], s0 = s[0], c1 = c[1], s1 = s[1];
    const r2 = K > 2 ? re[2] : null, i2 = K > 2 ? im[2] : null, r3 = K > 3 ? re[3] : null, i3 = K > 3 ? im[3] : null;
    const c2 = c[2] || 0, s2 = s[2] || 0, c3 = c[3] || 0, s3 = s[3] || 0;
    for (let p = 0; p < n; p++) {
      let v = r0[p] * c0 + i0[p] * s0 + r1[p] * c1 + i1[p] * s1;
      if (r2) v += r2[p] * c2 + i2[p] * s2 + r3[p] * c3 + i3[p] * s3;
      h[p] = v;
    }
    const { u, fade, coast } = this, inv = 1 / params.soft, lmax = LUT_SIZE - 1, half = lmax / 2;
    // pass 1: soft-compressed colour coordinate; coasts are compressed a little more
    for (let p = 0; p < n; p++) u[p] = Math.tanh(h[p] * (1 - 0.3 * coast[p]) * inv);
    const isoStep = Math.max(0.05, Math.round(params.soft * 0.2 * 20) / 20), isoK = 1 / isoStep;
    const gk = 5.0 * (N / 320) * Math.min(3.5, 0.9 / Math.max(0.18, params.soft));
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const p = y * N + x;
        if (!ok[p]) { u32[p] = 0; continue; }
        const cf = coast[p];
        let uv = u[p];
        if (cf > 0.02 && x > 1 && y > 1 && x < N - 2 && y < N - 2) {
          // smooth the colour (not the data) near coasts: 5x5 mean over ocean pixels
          let sum = 0, cnt = 0;
          for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const q = p + dy * N + dx; if (ok[q]) { sum += u[q]; cnt++; } }
          uv += (sum / cnt - uv) * (cf > 1 ? 1 : cf) * 0.9;
        }
        const hv = h[p];
        const pl = x > 0 && ok[p - 1] ? p - 1 : p, pr = x < N - 1 && ok[p + 1] ? p + 1 : p;
        const pu = y > 0 && ok[p - N] ? p - N : p, pd = y < N - 1 && ok[p + N] ? p + N : p;
        const gx = (h[pr] - h[pl]) / ((pr - pl) || 1), gy = (h[pd] - h[pu]) / (((pd - pu) / N) || 1);
        let sh = 1 - (gx * -0.62 + gy * -0.78) * gk * (1 - 0.7 * cf);
        sh = sh < 0.62 ? 0.62 : sh > 1.5 ? 1.5 : sh;
        const t = hv * isoK, fr = t - Math.floor(t), d = fr < 0.5 ? fr : 1 - fr;
        const gm = Math.sqrt(gx * gx + gy * gy) * isoK + 1e-5;
        let line = 1 - (d / gm - 0.35) / 0.9; line = line < 0 ? 0 : line > 1 ? 1 : line;
        sh *= 1 - 0.20 * line * (1 - 0.8 * cf);
        let idx = ((uv + 1) * half) | 0; idx = idx < 0 ? 0 : idx > lmax ? lmax : idx;
        const col = lut[idx], rm = rim[p] * sh;
        let R = (col & 255) * rm, G = ((col >> 8) & 255) * rm, B = ((col >> 16) & 255) * rm;
        R = R > 255 ? 255 : R; G = G > 255 ? 255 : G; B = B > 255 ? 255 : B;
        u32[p] = (((fade[p] * 255) | 0) << 24) | ((B | 0) << 16) | ((G | 0) << 8) | (R | 0);
      }
    }
    this.ctx.putImageData(this.img, 0, 0);
    return this.cv;
  }
}
