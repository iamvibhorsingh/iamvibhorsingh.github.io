// Map geometry: node vectors, rotations, the two views (Spilhaus square, orthographic globe).
// Both views share one interface so the renderer does not care which is active:
//   rect / win           the (zoomed) map square, and the square screen window the field image covers
//   fieldLonLat(N, out)  lon/lat (deg) of every field pixel centre in `win` (NaN = outside the map)
//   projectNodes(nodes, o) screen position (CSS px) + visibility of every grid node
//   project / invert     single-point helpers
import { spilhausRaw, SPILHAUS_ROTATE, SPILHAUS_SCALE, SPILHAUS_HALF } from './spilhaus.js';

const RAD = Math.PI / 180, DEG = 180 / Math.PI;

// Unit vectors of every grid node (original, un-rotated frame)
export function makeNodes(D) {
  const { nx, ny, meta } = D, n = nx * ny;
  const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n);
  for (let j = 0; j < ny; j++) {
    const phi = (meta.lat0 + j * meta.dlat) * RAD, cp = Math.cos(phi), sp = Math.sin(phi);
    for (let i = 0; i < nx; i++) {
      const lam = (meta.lon0 + i * meta.dlon) * RAD, p = j * nx + i;
      X[p] = cp * Math.cos(lam); Y[p] = cp * Math.sin(lam); Z[p] = sp;
    }
  }
  return { X, Y, Z, n, nx, ny };
}

// 3x3 matrix M (row-major) with [X,Y,Z] = M [x,y,z], identical to d3.geoRotation([dl, dp, dg])
export function rotationMatrix(dlDeg, dpDeg, dgDeg) {
  const f = (x, y, z) => {
    const dl = dlDeg * RAD, dp = dpDeg * RAD, dg = dgDeg * RAD;
    const x1 = x * Math.cos(dl) - y * Math.sin(dl), y1 = x * Math.sin(dl) + y * Math.cos(dl);
    const x2 = x1 * Math.cos(dp) - z * Math.sin(dp), k = z * Math.cos(dp) + x1 * Math.sin(dp);
    return [x2, y1 * Math.cos(dg) - k * Math.sin(dg), k * Math.cos(dg) + y1 * Math.sin(dg)];
  };
  const c0 = f(1, 0, 0), c1 = f(0, 1, 0), c2 = f(0, 0, 1);
  return [c0[0], c1[0], c2[0], c0[1], c1[1], c2[1], c0[2], c1[2], c2[2]];
}
export const transposed = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
export const mul3 = (a, b) => [
  a[0] * b[0] + a[1] * b[3] + a[2] * b[6], a[0] * b[1] + a[1] * b[4] + a[2] * b[7], a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
  a[3] * b[0] + a[4] * b[3] + a[5] * b[6], a[3] * b[1] + a[4] * b[4] + a[5] * b[7], a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
  a[6] * b[0] + a[7] * b[3] + a[8] * b[6], a[6] * b[1] + a[7] * b[4] + a[8] * b[7], a[6] * b[2] + a[7] * b[5] + a[8] * b[8]];

// square window (screen px) that covers the visible part of a map rect, so the field image
// only spends its pixels on what is on screen
function visibleSquare(rect, W, H) {
  const x0 = Math.max(rect.x, 0), y0 = Math.max(rect.y, 0), x1 = Math.min(rect.x + rect.w, W), y1 = Math.min(rect.y + rect.h, H);
  if (x1 <= x0 || y1 <= y0) return { x: rect.x, y: rect.y, w: rect.w, h: rect.w };
  const s = Math.max(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return { x: cx - s / 2, y: cy - s / 2, w: s, h: s };
}

// ---------------------------------------------------------------------------------------------
export class SpilhausView {
  constructor(d3) {
    this.d3 = d3; this.kind = 'spilhaus';
    this.M = rotationMatrix(...SPILHAUS_ROTATE);
    this.Mt = transposed(this.M);
    this.lattice = null; this.version = 0; this.zoom = { k: 1, x: 0, y: 0 };
  }
  resize(w, h, maxSide) {
    this.W = w; this.H = h;
    this.side = maxSide || Math.min(w, h);
    this.cx = w / 2; this.cy = h / 2;
    this.baseK = SPILHAUS_SCALE * this.side / 500;
    this.proj = this.d3.geoProjection(spilhausRaw).rotate(SPILHAUS_ROTATE);
    this.zoom = { k: 1, x: 0, y: 0 };
    this._apply();
  }
  baseRect() { return { x: this.cx - this.side / 2, y: this.cy - this.side / 2, w: this.side, h: this.side }; }
  setZoom(k, x, y) { this.zoom = { k, x, y }; this._apply(); }
  _apply() {
    const z = this.zoom;
    this.K = this.baseK * z.k; this.tx = this.cx * z.k + z.x; this.ty = this.cy * z.k + z.y;
    this.proj.scale(this.K).translate([this.tx, this.ty]);
    const s = this.side * z.k;
    this.rect = { x: this.tx - s / 2, y: this.ty - s / 2, w: s, h: s };
    this.win = visibleSquare(this.rect, this.W, this.H);
    this.version++;
  }
  project(lon, lat) { const p = this.proj([lon, lat]); return p ? [p[0], p[1], true] : null; }
  invert(x, y) { const r = this.proj.invert([x, y]); return r && isFinite(r[0]) ? r : null; }
  // lattice of raw inverses, computed once (independent of size and zoom)
  _lattice(L) {
    if (this.lattice && this.lattice.L === L) return this.lattice;
    const H = SPILHAUS_HALF, vx = new Float32Array((L + 1) ** 2), vy = new Float32Array(vx.length), vz = new Float32Array(vx.length);
    const M = this.Mt;
    for (let j = 0; j <= L; j++) for (let i = 0; i <= L; i++) {
      const x = -H + 2 * H * i / L, y = H - 2 * H * j / L;
      const r = spilhausRaw.invert(x * 0.99999, y * 0.99999), q = j * (L + 1) + i;
      if (!r) { vx[q] = NaN; continue; }
      const cl = Math.cos(r[1]), a = cl * Math.cos(r[0]), b = cl * Math.sin(r[0]), c = Math.sin(r[1]);
      vx[q] = M[0] * a + M[1] * b + M[2] * c; vy[q] = M[3] * a + M[4] * b + M[5] * c; vz[q] = M[6] * a + M[7] * b + M[8] * c;
    }
    this.lattice = { L, vx, vy, vz };
    return this.lattice;
  }
  fieldLonLat(N, out) {
    const L = 128, lat = this._lattice(L), { vx, vy, vz } = lat, S = L + 1, w = this.win, H2 = SPILHAUS_HALF;
    for (let py = 0; py < N; py++) {
      const sy = w.y + (py + 0.5) / N * w.h, ry = -(sy - this.ty) / this.K;
      const v = (H2 - ry) / (2 * H2) * L;
      for (let px = 0; px < N; px++) {
        const p = py * N + px, sx = w.x + (px + 0.5) / N * w.w, rx = (sx - this.tx) / this.K;
        const u = (rx + H2) / (2 * H2) * L;
        if (u < 0 || v < 0 || u >= L || v >= L) { out.lon[p] = NaN; continue; }
        const i = u | 0, j = v | 0, fu = u - i, fv = v - j, q = j * S + i;
        const w00 = (1 - fu) * (1 - fv), w10 = fu * (1 - fv), w01 = (1 - fu) * fv, w11 = fu * fv;
        const x = w00 * vx[q] + w10 * vx[q + 1] + w01 * vx[q + S] + w11 * vx[q + S + 1];
        if (x !== x) { out.lon[p] = NaN; continue; }
        const y = w00 * vy[q] + w10 * vy[q + 1] + w01 * vy[q + S] + w11 * vy[q + S + 1];
        const z = w00 * vz[q] + w10 * vz[q + 1] + w01 * vz[q + S] + w11 * vz[q + S + 1];
        out.lon[p] = Math.atan2(y, x) * DEG; out.lat[p] = Math.asin(Math.max(-1, Math.min(1, z / Math.hypot(x, y, z)))) * DEG;
      }
    }
    if (out.rim) out.rim.fill(1);
  }
  // Node positions: raw Spilhaus coordinates are computed once; screen = b + k * raw is applied by the consumer
  projectNodes(nodes, o) {
    if (!o.rawDone) {
      const { X, Y, Z, n } = nodes, M = this.M;
      for (let p = 0; p < n; p++) {
        const x = X[p], y = Y[p], z = Z[p];
        const a = M[0] * x + M[1] * y + M[2] * z, b = M[3] * x + M[4] * y + M[5] * z, c = M[6] * x + M[7] * y + M[8] * z;
        const r = spilhausRaw(Math.atan2(b, a), Math.asin(c > 1 ? 1 : c < -1 ? -1 : c));
        o.sx[p] = r[0]; o.sy[p] = r[1]; o.vis[p] = 1;
      }
      o.rawDone = true;
    }
    o.kx = this.K; o.bx = this.tx; o.ky = -this.K; o.by = this.ty;
    o.maxJump = this.side * this.zoom.k * 0.18; o.W = this.W; o.H = this.H; o.version = this.version;
  }
  pathContext(ctx) { return this.d3.geoPath(this.proj, ctx); }
  clipPath(ctx) { const r = this.rect; ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); }
  center() { return [this.cx, this.cy]; }
}

// ---------------------------------------------------------------------------------------------
export class GlobeView {
  constructor(d3) {
    this.d3 = d3; this.kind = 'globe';
    this.rot = [30, -22, 0];
    this.version = 0; this.zk = 1;
  }
  resize(w, h) {
    this.W = w; this.H = h;
    this.cx = w / 2; this.cy = h / 2; this.baseR = Math.min(w, h) * 0.455; this.zk = 1;
    this._sync();
  }
  setZoom(k) { this.zk = k; this._sync(); }
  setRotation(r) { this.rot = r; this._sync(); }
  _sync() {
    this.R = this.baseR * this.zk;
    this.rect = { x: this.cx - this.R, y: this.cy - this.R, w: 2 * this.R, h: 2 * this.R };
    this.win = visibleSquare(this.rect, this.W, this.H);
    this.proj = this.d3.geoOrthographic().scale(this.R).translate([this.cx, this.cy]).clipAngle(90).precision(0.4).rotate(this.rot);
    this.M = rotationMatrix(this.rot[0], this.rot[1], this.rot[2] || 0);
    this.Mt = transposed(this.M);
    this.version++;
  }
  project(lon, lat) {
    const p = this.proj([lon, lat]);
    const cl = Math.cos(lat * RAD), M = this.M;
    const X = M[0] * cl * Math.cos(lon * RAD) + M[1] * cl * Math.sin(lon * RAD) + M[2] * Math.sin(lat * RAD);
    return [p[0], p[1], X > 0.0];
  }
  invert(x, y) {
    const dx = (x - this.cx) / this.R, dy = (this.cy - y) / this.R;
    if (dx * dx + dy * dy > 1) return null;
    const r = this.proj.invert([x, y]); return r && isFinite(r[0]) ? r : null;
  }
  fieldLonLat(N, out) {
    const Mt = this.Mt, w = this.win, R = this.R;
    for (let py = 0; py < N; py++) {
      const Z = (this.cy - (w.y + (py + 0.5) / N * w.h)) / R;
      for (let px = 0; px < N; px++) {
        const Y = (w.x + (px + 0.5) / N * w.w - this.cx) / R, p = py * N + px, r2 = Y * Y + Z * Z;
        if (r2 >= 1) { out.lon[p] = NaN; if (out.rim) out.rim[p] = 0; continue; }
        const X = Math.sqrt(1 - r2);
        const x = Mt[0] * X + Mt[1] * Y + Mt[2] * Z, y = Mt[3] * X + Mt[4] * Y + Mt[5] * Z, z = Mt[6] * X + Mt[7] * Y + Mt[8] * Z;
        out.lon[p] = Math.atan2(y, x) * DEG; out.lat[p] = Math.asin(z > 1 ? 1 : z < -1 ? -1 : z) * DEG;
        if (out.rim) out.rim[p] = 0.42 + 0.58 * Math.pow(X, 0.45);
      }
    }
  }
  projectNodes(nodes, o) {
    const { X, Y, Z, n } = nodes, M = this.M, R = this.R, cx = this.cx, cy = this.cy;
    for (let p = 0; p < n; p++) {
      const x = X[p], y = Y[p], z = Z[p];
      const a = M[0] * x + M[1] * y + M[2] * z;
      o.sx[p] = cx + R * (M[3] * x + M[4] * y + M[5] * z);
      o.sy[p] = cy - R * (M[6] * x + M[7] * y + M[8] * z);
      o.vis[p] = a > 0.02 ? 1 : 0;
    }
    o.kx = 1; o.bx = 0; o.ky = 1; o.by = 0;
    o.version = this.version; o.maxJump = R * 0.5; o.W = this.W; o.H = this.H;
  }
  pathContext(ctx) { return this.d3.geoPath(this.proj, ctx); }
  clipPath(ctx) { ctx.beginPath(); ctx.arc(this.cx, this.cy, this.R, 0, Math.PI * 2); }
  center() { return [this.cx, this.cy]; }
}
