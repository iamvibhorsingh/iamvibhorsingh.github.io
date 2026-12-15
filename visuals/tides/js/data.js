// Loading, decoding and sampling the regridded EOT20 constituents (see tools/README.md).
//
// File layout: data/tides.json (metadata + amphidromes) and data/tides.bin.gz,
// a gzip'd little-endian Int16 array, planar: for each constituent [re plane, im plane],
// each plane ny rows (south -> north) x nx columns (west -> east, periodic).
// re = A cos(G), im = A sin(G) in units of 1/scale metres, G = Greenwich phase lag.
// LAND is marked with -32768 in the real plane, NODATA (model has no independent estimate) with -32767.

export const LAND = -32768, NODATA = -32767;

export function decodeTides(meta, int16) {
  const { nx, ny, constituents, scale } = meta;
  const n = nx * ny, K = constituents.length;
  const re = [], im = [];
  const kind = new Uint8Array(n); // 0 ocean, 1 land, 2 nodata
  for (let k = 0; k < K; k++) {
    const r = new Float32Array(n), m = new Float32Array(n);
    const ro = (2 * k) * n, io = (2 * k + 1) * n;
    for (let i = 0; i < n; i++) {
      const v = int16[ro + i];
      if (v === LAND || v === NODATA) {
        if (k === 0) kind[i] = v === LAND ? 1 : 2;
      } else { r[i] = v / scale; m[i] = int16[io + i] / scale; }
    }
    re.push(r); im.push(m);
  }
  const D = { meta, nx, ny, K, re, im, kind, nearCoast: null };
  D.nearCoast = coastMask(D, 3);
  return D;
}

// 1 on ocean cells within r cells of land or no-data (used to calm the colour near coasts)
function coastMask(D, r) {
  const { nx, ny, kind } = D, out = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const p = j * nx + i; if (kind[p] !== 0) continue;
    let best = r + 1;
    for (let dj = -r; dj <= r && best > 1; dj++) {
      const jj = j + dj; if (jj < 0 || jj >= ny) continue;
      for (let di = -r; di <= r; di++) if (kind[jj * nx + ((i + di + nx) % nx)] === 1) { const d = Math.max(Math.abs(di), Math.abs(dj)); if (d < best) best = d; }
    }
    out[p] = best > r ? 0 : 1 - (best - 1) / r;
  }
  return out;
}

// 95th percentile of the combined tidal amplitude over open-ocean cells (all of a 3 degree ring is ocean)
export function openOceanP95(D, mask = null) {
  const { nx, ny, kind, re, im, K } = D, vals = [];
  for (let j = 12; j < ny - 12; j += 2) for (let i = 0; i < nx; i += 2) {
    const p = j * nx + i; if (kind[p] !== 0) continue;
    let open = true;
    for (const [dj, di] of [[6, 0], [-6, 0], [0, 6], [0, -6], [4, 4], [-4, -4], [4, -4], [-4, 4]]) if (kind[(j + dj) * nx + ((i + di + nx) % nx)] !== 0) { open = false; break; }
    if (!open) continue;
    let a = 0; for (let k = 0; k < K; k++) if (!mask || mask[k]) a += Math.hypot(re[k][p], im[k][p]);
    vals.push(a);
  }
  vals.sort((x, y) => x - y);
  return vals[Math.floor(vals.length * 0.95)] || 1;
}

export async function loadTides(base = './') {
  const meta = await (await fetch(base + 'data/tides.json')).json();
  const res = await fetch(base + 'data/tides.bin.gz');
  if (!res.ok) throw new Error('tides.bin.gz: ' + res.status);
  let buf = await res.arrayBuffer();
  // Some hosts/CDNs serve .gz with Content-Encoding: gzip, in which case the browser has already
  // unpacked it. Only decompress if the bytes still start with the gzip magic number.
  const head = new Uint8Array(buf, 0, 2);
  if (head[0] === 0x1f && head[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('This browser lacks DecompressionStream (needed to unpack the tide grid).');
    }
    buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  return decodeTides(meta, new Int16Array(buf));
}

// ---- sampling -------------------------------------------------------------------------------
const wrapLon = (lon) => ((lon + 540) % 360) - 180;

// Bilinear weights over the four surrounding cells, using only ocean cells (land / no-data excluded).
// Writes up to 4 (index, weight) pairs; returns number of ocean corners used (0 = none).
export function cornerWeights(D, lon, lat, idxOut, wOut, o = 0) {
  const nx = D.nx, ny = D.ny, kind = D.kind, m = D.meta;
  const fx = (wrapLon(lon) - m.lon0) / m.dlon;
  let fy = (lat - m.lat0) / m.dlat;
  fy = fy < 0 ? 0 : (fy > ny - 1 - 1e-6 ? ny - 1 - 1e-6 : fy);
  let i0f = Math.floor(fx); const tx = fx - i0f;
  let i0 = i0f % nx; if (i0 < 0) i0 += nx;
  const i1 = i0 + 1 === nx ? 0 : i0 + 1;
  const j0 = Math.floor(fy), j1 = j0 + 1 < ny ? j0 + 1 : ny - 1, ty = fy - j0;
  const c0 = j0 * nx + i0, c1 = j0 * nx + i1, c2 = j1 * nx + i0, c3 = j1 * nx + i1;
  let w0 = (1 - tx) * (1 - ty), w1 = tx * (1 - ty), w2 = (1 - tx) * ty, w3 = tx * ty;
  const k0 = kind[c0] === 0, k1 = kind[c1] === 0, k2 = kind[c2] === 0, k3 = kind[c3] === 0;
  const cnt = (k0 ? 1 : 0) + (k1 ? 1 : 0) + (k2 ? 1 : 0) + (k3 ? 1 : 0);
  idxOut[o] = c0; idxOut[o + 1] = c1; idxOut[o + 2] = c2; idxOut[o + 3] = c3;
  if (!cnt) { wOut[o] = wOut[o + 1] = wOut[o + 2] = wOut[o + 3] = 0; return 0; }
  w0 = k0 ? w0 : 0; w1 = k1 ? w1 : 0; w2 = k2 ? w2 : 0; w3 = k3 ? w3 : 0;
  const sum = w0 + w1 + w2 + w3;
  if (sum > 1e-9) { wOut[o] = w0 / sum; wOut[o + 1] = w1 / sum; wOut[o + 2] = w2 / sum; wOut[o + 3] = w3 / sum; }
  else { const e = 1 / cnt; wOut[o] = k0 ? e : 0; wOut[o + 1] = k1 ? e : 0; wOut[o + 2] = k2 ? e : 0; wOut[o + 3] = k3 ? e : 0; }
  return cnt;
}

const _i = new Int32Array(4), _w = new Float32Array(4);
// Complex coefficients at an arbitrary point, or null if there is no ocean around it.
export function sampleAt(D, lon, lat) {
  if (!cornerWeights(D, lon, lat, _i, _w)) return null;
  const re = new Float64Array(D.K), im = new Float64Array(D.K);
  for (let k = 0; k < D.K; k++) for (let q = 0; q < 4; q++) {
    re[k] += _w[q] * D.re[k][_i[q]]; im[k] += _w[q] * D.im[k][_i[q]];
  }
  return { re, im };
}

// Nearest ocean grid cell within maxDeg (ring search); returns [lon, lat] of cell centre or null.
export function nearestOcean(D, lon, lat, maxDeg = 2) {
  const m = D.meta;
  const ci = Math.round((wrapLon(lon) - m.lon0) / m.dlon), cj = Math.round((lat - m.lat0) / m.dlat);
  const R = Math.ceil(maxDeg / m.dlat);
  let best = null, bd = Infinity;
  for (let dj = -R; dj <= R; dj++) for (let di = -R * 2; di <= R * 2; di++) {
    const j = cj + dj; if (j < 0 || j >= D.ny) continue;
    const i = (((ci + di) % D.nx) + D.nx) % D.nx;
    if (D.kind[j * D.nx + i] !== 0) continue;
    const dlat = dj * m.dlat, dlon = di * m.dlon * Math.cos(((m.lat0 + j * m.dlat) * Math.PI) / 180);
    const d = dlat * dlat + dlon * dlon;
    if (d < bd) { bd = d; best = [m.lon0 + i * m.dlon, m.lat0 + j * m.dlat]; }
  }
  return best && Math.sqrt(bd) <= maxDeg ? best : null;
}

// Per-pixel lookup from arrays of lon/lat (degrees); NaN lon => pixel outside the map.
export function buildLookup(D, lon, lat, into) {
  const n = lon.length;
  const L = into || { n, idx: new Int32Array(4 * n), w: new Float32Array(4 * n), ok: new Uint8Array(n) };
  const { idx, w, ok } = L;
  for (let p = 0; p < n; p++) {
    if (lon[p] !== lon[p]) { ok[p] = 0; continue; }
    ok[p] = cornerWeights(D, lon[p], lat[p], idx, w, 4 * p) ? 1 : 0;
  }
  return L;
}

// Gather interpolated coefficients for every pixel: out re[k], im[k] Float32Array(n)
export function gather(D, L, out) {
  const { n, idx, w } = L;
  for (let k = 0; k < D.K; k++) {
    const R = D.re[k], I = D.im[k], ro = out.re[k], io = out.im[k];
    for (let p = 0, q = 0; p < n; p++, q += 4) {
      ro[p] = w[q] * R[idx[q]] + w[q + 1] * R[idx[q + 1]] + w[q + 2] * R[idx[q + 2]] + w[q + 3] * R[idx[q + 3]];
      io[p] = w[q] * I[idx[q]] + w[q + 1] * I[idx[q + 1]] + w[q + 2] * I[idx[q + 2]] + w[q + 3] * I[idx[q + 3]];
    }
  }
}

// Diffuse ocean values into land / no-data cells so contouring stays well behaved at coasts.
export function fillComplex(D, k, iterations = 24) {
  const { nx, ny, kind } = D;
  const re = Float32Array.from(D.re[k]), im = Float32Array.from(D.im[k]);
  const known = new Uint8Array(nx * ny);
  for (let i = 0; i < known.length; i++) known[i] = kind[i] === 0 ? 1 : 0;
  for (let it = 0; it < iterations; it++) {
    const nk = Uint8Array.from(known), nr = Float32Array.from(re), ni = Float32Array.from(im);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const p = j * nx + i; if (known[p]) continue;
      let s = 0, a = 0, b = 0;
      const nb = [j * nx + (i + 1) % nx, j * nx + (i + nx - 1) % nx, j > 0 ? p - nx : -1, j < ny - 1 ? p + nx : -1];
      for (const q of nb) if (q >= 0 && known[q]) { s++; a += re[q]; b += im[q]; }
      if (s) { nr[p] = a / s; ni[p] = b / s; nk[p] = 1; }
    }
    re.set(nr); im.set(ni); known.set(nk);
  }
  return { re, im };
}
