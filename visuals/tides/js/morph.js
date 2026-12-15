// A geometric morph from the orthographic globe to the Spilhaus map:
//   p(t) = (1 - t) * ortho(lon, lat) + t * spilhaus(lon, lat)
// The tide field is drawn as forward-projected 2-degree cells (grouped by colour so it stays fast),
// the land as polygons through a blended d3 projection. The far side of the globe is "folded out"
// around the rim (orthographic position pushed radially outward by how far behind the limb it is),
// and everything is clipped to an outline that morphs from the disc to the square.
import { spilhausRaw, SPILHAUS_ROTATE } from './spilhaus.js';
import { rotationMatrix, transposed, mul3 } from './geom.js';
import { sampleAt } from './data.js';
import { equilibriumArgs } from './astro.js';
import { LUT_SIZE, params } from './field.js';

const RAD = Math.PI / 180;
const NB = 64;

export class Morph {
  constructor(d3, D, lutInfo, landParts, colours, step = 1.5) {
    const STEP = step; this.step = step;
    this.d3 = d3; this.D = D; this.lut = lutInfo.lut; this.landParts = landParts; this.colours = colours;
    this.Ms = rotationMatrix(...SPILHAUS_ROTATE); this.Mst = transposed(this.Ms);
    const ni = 360 / STEP + 1, nj = 180 / STEP + 1;
    this.ni = ni; this.nj = nj;
    const n = ni * nj;
    this.va = new Float32Array(n); this.vb = new Float32Array(n); this.vc = new Float32Array(n);   // rotated-frame unit vectors
    this.srx = new Float32Array(n); this.sry = new Float32Array(n);
    this.px = new Float32Array(n); this.py = new Float32Array(n); this.pX = new Float32Array(n);
    for (let j = 0; j < nj; j++) for (let i = 0; i < ni; i++) {
      const q = j * ni + i, lon = (-180 + i * STEP) * RAD, lat = (-90 + j * STEP) * RAD;
      const x = Math.cos(lat) * Math.cos(lon), y = Math.cos(lat) * Math.sin(lon), z = Math.sin(lat), M = this.Ms;
      const a = M[0] * x + M[1] * y + M[2] * z, b = M[3] * x + M[4] * y + M[5] * z, c = M[6] * x + M[7] * y + M[8] * z;
      this.va[q] = a; this.vb[q] = b; this.vc[q] = c;
      const r = spilhausRaw(Math.atan2(b, a), Math.asin(Math.max(-1, Math.min(1, c))));
      this.srx[q] = r[0]; this.sry[q] = r[1];
    }
    // cells: tide coefficients at the cell centre (ocean only); null = sea tone
    const nc = (ni - 1) * (nj - 1), K = D.K;
    this.re = Array.from({ length: K }, () => new Float32Array(nc)); this.im = Array.from({ length: K }, () => new Float32Array(nc));
    this.ocean = new Uint8Array(nc); this.landCell = new Uint8Array(nc);
    for (let j = 0; j < nj - 1; j++) for (let i = 0; i < ni - 1; i++) {
      const cidx = j * (ni - 1) + i, lat = -90 + (j + 0.5) * STEP;
      let lc = 0, tot = 0;   // land if at least half of the 0.5 degree nodes inside the cell are land
      const sub = STEP * 2;
      for (let a = 0; a < sub; a++) for (let b = 0; b < sub; b++) {
        const jj = Math.round((lat - STEP / 2 + 0.25 + a * 0.5 + 90) / 0.5), ii = Math.round((-180 + i * STEP + 0.25 + b * 0.5 + 180) / 0.5) % D.nx;
        if (jj >= 0 && jj < D.ny) { tot++; if (D.kind[jj * D.nx + ii] === 1) lc++; }
      }
      if (tot && lc >= tot / 2) { this.landCell[cidx] = 1; continue; }
      if (Math.abs(lat) > 65.5) continue;
      const s = sampleAt(D, -180 + (i + 0.5) * STEP, lat); if (!s) continue;
      this.ocean[cidx] = 1; for (let k = 0; k < K; k++) { this.re[k][cidx] = s.re[k]; this.im[k][cidx] = s.im[k]; }
    }
    // coastlines: decimated land rings as rotated-frame unit vectors (a, b, c), stroked with the blended mapping
    let tot = 0; for (const p of landParts) for (const r of p.feature.coordinates) tot += r.length;
    this.coast = { a: new Float32Array(tot), b: new Float32Array(tot), c: new Float32Array(tot), sx: new Float32Array(tot), sy: new Float32Array(tot), start: new Uint8Array(tot), n: tot };
    let q0 = 0;
    for (const p of landParts) for (const ring of p.feature.coordinates) {
      ring.forEach((pt, k) => {
        const l = pt[0] * RAD, f = pt[1] * RAD, x = Math.cos(f) * Math.cos(l), y = Math.cos(f) * Math.sin(l), z = Math.sin(f), M = this.Ms;
        const a = M[0] * x + M[1] * y + M[2] * z, b = M[3] * x + M[4] * y + M[5] * z, c = M[6] * x + M[7] * y + M[8] * z;
        const r = spilhausRaw(Math.atan2(b, a), Math.asin(Math.max(-1, Math.min(1, c))));
        this.coast.a[q0] = a; this.coast.b[q0] = b; this.coast.c[q0] = c; this.coast.sx[q0] = r[0]; this.coast.sy[q0] = r[1]; this.coast.start[q0] = k === 0 ? 1 : 0; q0++;
      });
    }
    this.bucket = new Uint8Array(nc); this.order = new Int32Array(nc);
    this.bucketCol = Array.from({ length: NB }, (_, b) => { const c = this.lut[Math.min(LUT_SIZE - 1, b * (LUT_SIZE / NB) + (LUT_SIZE / NB) / 2 | 0)]; return `rgb(${c & 255},${(c >> 8) & 255},${(c >> 16) & 255})`; });
    this.cur = { t: 0, C: [1, 0, 0, 0, 1, 0, 0, 0, 1], R: 100, cx: 0, cy: 0, K: 1, tx: 0, ty: 0 };
    const cur = this.cur;
    this.proj = d3.geoProjection((lam, phi) => {
      const cp = Math.cos(phi), a = cp * Math.cos(lam), b = cp * Math.sin(lam), c = Math.sin(phi), C = cur.C;
      const X = C[0] * a + C[1] * b + C[2] * c, Y = C[3] * a + C[4] * b + C[5] * c, Z = C[6] * a + C[7] * b + C[8] * c;
      const o = this.ortho(X, Y, Z, cur), r = spilhausRaw(lam, phi), t = cur.t;
      return [o[0] * (1 - t) + (cur.tx + cur.K * r[0]) * t, -(o[1] * (1 - t) + (cur.ty - cur.K * r[1]) * t)];
    }).rotate(SPILHAUS_ROTATE).scale(1).translate([0, 0]).precision(2);
    this.view = { kind: 'morph', side: 400, R: 200, cx: 0, cy: 0, project: (lon, lat) => this.project(lon, lat) };
  }
  ortho(X, Y, Z, c) {
    if (X >= 0) return [c.cx + c.R * Y, c.cy - c.R * Z];
    const rho = Math.hypot(Y, Z) || 1e-6, f = c.R * (1 + 1.5 * -X) / rho;
    return [c.cx + f * Y, c.cy - f * Z];
  }
  project(lon, lat) {
    const cur = this.cur, l = lon * RAD, p = lat * RAD, x = Math.cos(p) * Math.cos(l), y = Math.cos(p) * Math.sin(l), z = Math.sin(p), M = this.Ms;
    const a = M[0] * x + M[1] * y + M[2] * z, b = M[3] * x + M[4] * y + M[5] * z, c = M[6] * x + M[7] * y + M[8] * z, C = cur.C;
    const o = this.ortho(C[0] * a + C[1] * b + C[2] * c, C[3] * a + C[4] * b + C[5] * c, C[6] * a + C[7] * b + C[8] * c, cur);
    const r = spilhausRaw(Math.atan2(b, a), Math.asin(Math.max(-1, Math.min(1, c)))), t = cur.t;
    return [o[0] * (1 - t) + (cur.tx + cur.K * r[0]) * t, o[1] * (1 - t) + (cur.ty - cur.K * r[1]) * t, true];
  }

  // geom: { globeRot, R, cx, cy, K, tx, ty, side }   t in 0..1 (already eased)
  setup(t, g) {
    const cur = this.cur, Mg = rotationMatrix(g.globeRot[0], g.globeRot[1], g.globeRot[2] || 0);
    cur.t = t; cur.C = mul3(Mg, this.Mst); cur.R = g.R; cur.cx = g.cx; cur.cy = g.cy; cur.K = g.K; cur.tx = g.tx; cur.ty = g.ty;
    Object.assign(this.view, { side: g.side, R: g.R, cx: g.cx, cy: g.cy });
  }

  outline(ctx, g, t) {
    const h = g.side / 2; ctx.beginPath();
    for (let k = 0; k < 160; k++) {
      const th = (k / 160) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), m = Math.max(Math.abs(c), Math.abs(s));
      const x = (1 - t) * g.R * c + t * h * c / m, y = (1 - t) * g.R * s + t * h * s / m;
      if (k) ctx.lineTo(g.cx + x, g.cy + y); else ctx.moveTo(g.cx + x, g.cy + y);
    }
    ctx.closePath();
  }

  draw(ctx, t, g, tideMs, W, H, mask = null) {
    const T0 = performance.now(); this.setup(t, g);
    const { ni, nj, va, vb, vc, px, py, pX, srx, sry, cur } = this, C = cur.C;
    const n = ni * nj;
    for (let q = 0; q < n; q++) {
      const a = va[q], b = vb[q], c = vc[q];
      const X = C[0] * a + C[1] * b + C[2] * c, Y = C[3] * a + C[4] * b + C[5] * c, Z = C[6] * a + C[7] * b + C[8] * c;
      let ox, oy;
      if (X >= 0) { ox = cur.cx + cur.R * Y; oy = cur.cy - cur.R * Z; }
      else { const rho = Math.hypot(Y, Z) || 1e-6, f = cur.R * (1 + 1.5 * -X) / rho; ox = cur.cx + f * Y; oy = cur.cy - f * Z; }
      px[q] = ox * (1 - t) + (cur.tx + cur.K * srx[q]) * t; py[q] = oy * (1 - t) + (cur.ty - cur.K * sry[q]) * t; pX[q] = X;
    }
    const T1 = performance.now();
    ctx.save();
    this.outline(ctx, g, t); ctx.clip();
    ctx.fillStyle = this.colours.sea; ctx.fillRect(0, 0, W, H);
    // cell colours -> buckets
    const V = equilibriumArgs(tideMs), K = this.D.K, nc = (ni - 1) * (nj - 1), inv = 1 / params.soft;
    const cs = V.map((v, k) => (!mask || mask[k]) ? Math.cos(v) : 0);
    const sn = V.map((v, k) => (!mask || mask[k]) ? Math.sin(v) : 0);
    const bucket = this.bucket, counts = new Int32Array(2 * (NB + 2) + 1);
    const maxEdge = g.side * 0.3;
    const keep = this.keep || (this.keep = new Uint8Array(nc));
    for (let j = 0; j < nj - 1; j++) for (let i = 0; i < ni - 1; i++) {
      const cidx = j * (ni - 1) + i, q = j * ni + i;
      const x0 = px[q], x1 = px[q + 1], x2 = px[q + ni + 1], x3 = px[q + ni], y0 = py[q], y1 = py[q + 1], y2 = py[q + ni + 1], y3 = py[q + ni];
      const minx = Math.min(x0, x1, x2, x3), maxx = Math.max(x0, x1, x2, x3), miny = Math.min(y0, y1, y2, y3), maxy = Math.max(y0, y1, y2, y3);
      if (maxx - minx > maxEdge || maxy - miny > maxEdge || maxx < -20 || minx > W + 20 || maxy < -20 || miny > H + 20) { keep[cidx] = 0; continue; }
      keep[cidx] = 1;
      let b = this.landCell[cidx] ? NB + 1 : NB;
      if (this.ocean[cidx]) {
        let h = 0; for (let k = 0; k < K; k++) h += this.re[k][cidx] * cs[k] + this.im[k][cidx] * sn[k];
        b = Math.min(NB - 1, Math.max(0, ((Math.tanh(h * inv) + 1) * 0.5 * NB) | 0));
      }
      const hemi = (pX[q] + pX[q + ni + 1]) > 0 ? 1 : 0;
      const key = hemi * (NB + 2) + b; bucket[cidx] = key; counts[key + 1]++;
    }
    for (let k = 1; k < counts.length; k++) counts[k] += counts[k - 1];
    const fillp = counts.slice(), order = this.order;
    for (let cidx = 0; cidx < nc; cidx++) if (keep[cidx]) order[fillp[bucket[cidx]]++] = cidx;
    const T2 = performance.now();
    ctx.lineJoin = 'round'; ctx.lineWidth = 0.9;
    for (let key = 0; key < 2 * (NB + 2); key++) {
      const s0 = counts[key], s1 = counts[key + 1]; if (s1 === s0) continue;
      const b = key % (NB + 2), col = b === NB ? this.colours.sea : b === NB + 1 ? this.colours.land : this.bucketCol[b];
      ctx.beginPath();
      for (let o = s0; o < s1; o++) {
        const cidx = order[o], j = (cidx / (ni - 1)) | 0, i = cidx - j * (ni - 1), q = j * ni + i;
        ctx.moveTo(px[q], py[q]); ctx.lineTo(px[q + 1], py[q + 1]); ctx.lineTo(px[q + ni + 1], py[q + ni + 1]); ctx.lineTo(px[q + ni], py[q + ni]); ctx.closePath();
      }
      ctx.fillStyle = col; ctx.fill();
    }
    // land through the blended projection
    const T3 = performance.now();
    const cs2 = this.coast, cur2 = this.cur, tt = t, jump = g.side * 0.16;
    ctx.beginPath();
    let lx = 0, ly = 0, lsx = 0, lsy = 0;
    for (let q = 0; q < cs2.n; q++) {
      const a = cs2.a[q], b = cs2.b[q], c = cs2.c[q];
      const X = C[0] * a + C[1] * b + C[2] * c, Y = C[3] * a + C[4] * b + C[5] * c, Z = C[6] * a + C[7] * b + C[8] * c;
      let ox, oy;
      if (X >= 0) { ox = cur2.cx + cur2.R * Y; oy = cur2.cy - cur2.R * Z; }
      else { const rho = Math.hypot(Y, Z) || 1e-6, f = cur2.R * (1 + 1.5 * -X) / rho; ox = cur2.cx + f * Y; oy = cur2.cy - f * Z; }
      const x = ox * (1 - tt) + (cur2.tx + cur2.K * cs2.sx[q]) * tt, y = oy * (1 - tt) + (cur2.ty - cur2.K * cs2.sy[q]) * tt;
      if (cs2.start[q] || Math.abs(x - lx) > jump || Math.abs(y - ly) > jump || Math.abs(cs2.sx[q] - lsx) > 0.6 || Math.abs(cs2.sy[q] - lsy) > 0.6) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      lx = x; ly = y; lsx = cs2.sx[q]; lsy = cs2.sy[q];
    }
    ctx.lineWidth = 0.8; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(214,224,240,0.42)'; ctx.stroke();
    ctx.restore();
    const T4 = performance.now(); this.prof = { nodes: T1 - T0, cells: T2 - T1, fill: T3 - T2, land: T4 - T3 };
  }
}
