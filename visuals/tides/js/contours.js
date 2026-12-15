// Static co-tidal (M2 phase) and co-range (M2 amplitude) lines, built with d3.contours on the grid
// and returned as GeoJSON lines so that d3.geoPath can project them into either view.
const PAD = 3; // periodic padding columns so lines cross the dateline seam

function gridFrom(D, fn) {
  const { nx, ny } = D, W = nx + 2 * PAD, H = ny, v = new Float64Array(W * H);
  for (let j = 0; j < ny; j++) for (let i = 0; i < W; i++) {
    const s = j * nx + ((((i - PAD) % nx) + nx) % nx);
    v[j * W + i] = fn(s);
  }
  return { v, W, H };
}

function toLines(D, polys, W, H) {
  const m = D.meta, lines = [];
  const lon = (x) => m.lon0 + m.dlon * (x - 0.5 - PAD), lat = (y) => m.lat0 + m.dlat * (y - 0.5);
  const onB = (p) => p[0] <= 1e-9 || p[0] >= W - 1e-9 || p[1] <= 1e-9 || p[1] >= H - 1e-9;
  const kindAt = (x, y) => {
    const i = ((Math.round(x - 0.5 - PAD) % D.nx) + D.nx) % D.nx, j = Math.max(0, Math.min(D.ny - 1, Math.round(y - 0.5)));
    return D.kind[j * D.nx + i];
  };
  for (const poly of polys) for (const ring of poly) {
    let cur = [];
    const flush = () => { if (cur.length > 1) lines.push(cur); cur = []; };
    for (let k = 0; k < ring.length - 1; k++) {
      const a = ring[k], b = ring[k + 1];
      const drop = (onB(a) && onB(b)) || kindAt(a[0], a[1]) === 2 || kindAt(b[0], b[1]) === 2;
      const lo = lon(a[0]), lo2 = lon(b[0]);
      const outside = (lo < m.lon0 - m.dlon * 1.5 && lo2 < m.lon0 - m.dlon * 1.5) || (lo > 180 + m.dlon * 1.5 && lo2 > 180 + m.dlon * 1.5);
      if (drop || outside) { flush(); continue; }
      if (!cur.length) cur.push([+lon(a[0]).toFixed(3), +lat(a[1]).toFixed(3)]);
      cur.push([+lon(b[0]).toFixed(3), +lat(b[1]).toFixed(3)]);
    }
    flush();
  }
  return { type: 'MultiLineString', coordinates: lines };
}

export function buildContours(d3, D, filled, levels = [0.5, 1, 2, 3, 4]) {
  const out = { phase: [], range: [] };
  for (let a = 0; a < 180; a += 30) {
    const ca = Math.cos(a * Math.PI / 180), sa = Math.sin(a * Math.PI / 180);
    const { v, W, H } = gridFrom(D, (s) => filled.im[s] * ca - filled.re[s] * sa);
    const c = d3.contours().size([W, H]).thresholds([0]).smooth(true)(v)[0];
    out.phase.push({ deg: a, geo: toLines(D, c.coordinates, W, H) });
  }
  const { v, W, H } = gridFrom(D, (s) => Math.hypot(filled.re[s], filled.im[s]));
  const cs = d3.contours().size([W, H]).thresholds(levels).smooth(true)(v);
  cs.forEach((c, i) => out.range.push({ level: levels[i], geo: toLines(D, c.coordinates, W, H) }));
  return out;
}
