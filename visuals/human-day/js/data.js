// Loads the compact binary grid (see tools/build_data.py) and derives typed arrays.
export const RING_BINS = 120; // 3 degrees of longitude per ring bin

export async function loadData(base = "data/") {
  const [buf, zones] = await Promise.all([
    fetch(base + "population.bin").then((r) => r.arrayBuffer()),
    fetch(base + "zones.json").then((r) => r.json()),
  ]);
  const head = new Uint32Array(buf, 0, 4);
  const [nx, ny, n] = head;
  const idx = new Uint32Array(buf, 16, n);
  const pop = new Float32Array(buf, 16 + 4 * n, n);
  const tz = new Uint16Array(buf, 16 + 8 * n, n);
  const step = 360 / nx;
  const D = Math.PI / 180;
  const P = {
    n, nx, ny, step, zones, pop, tz,
    lat: new Float32Array(n), lon: new Float32Array(n),
    sinLat: new Float32Array(n), cosLat: new Float32Array(n),
    sinLon: new Float32Array(n), cosLon: new Float32Array(n),
    lonBin: new Uint8Array(n), bright: new Float32Array(n), size: new Uint8Array(n),
    total: 0,
    binTotal: new Float64Array(RING_BINS),
  };
  let maxPop = 0;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(idx[i] / nx), col = idx[i] - row * nx;
    const lat = 90 - (row + 0.5) * step, lon = -180 + (col + 0.5) * step;
    P.lat[i] = lat; P.lon[i] = lon;
    P.sinLat[i] = Math.sin(lat * D); P.cosLat[i] = Math.cos(lat * D);
    P.sinLon[i] = Math.sin(lon * D); P.cosLon[i] = Math.cos(lon * D);
    const b = Math.min(RING_BINS - 1, Math.floor(((lon + 180) / 360) * RING_BINS));
    P.lonBin[i] = b;
    P.total += pop[i];
    P.binTotal[b] += pop[i];
    if (pop[i] > maxPop) maxPop = pop[i];
    // Light intensity from population per cell: log-scaled so that villages glow and cities blaze.
    const w = Math.log1p(pop[i] / 6) / Math.log1p(900000 / 6);
    P.bright[i] = Math.min(1, Math.pow(Math.max(w, 0), 1.45));
    P.size[i] = pop[i] > 600000 ? 3 : pop[i] > 150000 ? 2 : 1;
  }
  P.maxPop = maxPop;
  // smoothed per-bin totals for the ring (two passes of a 5-tap kernel, wrapping)
  let s = Float64Array.from(P.binTotal);
  for (let pass = 0; pass < 2; pass++) {
    const t = new Float64Array(RING_BINS);
    for (let b = 0; b < RING_BINS; b++) {
      let a = 0;
      for (let k = -2; k <= 2; k++) a += s[(b + k + RING_BINS) % RING_BINS] * (3 - Math.abs(k));
      t[b] = a / 9;
    }
    s = t;
  }
  P.binSmooth = s;
  P.maxBin = Math.max(...s);
  return P;
}
