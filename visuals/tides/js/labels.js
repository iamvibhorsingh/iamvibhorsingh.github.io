// Orientation labels and the amphidrome callout, drawn on the map canvas.
// Anchors are lon/lat; positions come from the active projection, so they work on both views.
export const OCEANS = [
  ['Pacific', -168, 8], ['Atlantic', -30, 5], ['Indian', 80, -18], ['Southern', -110, -62], ['Arctic', 0, 80],
];
export const CONTINENTS = [
  ['Africa', 20, 5], ['Asia', 100, 35], ['Australia', 134, -25], ['Europe', 15, 52],
  ['North America', -95, 55], ['South America', -62, -10], ['Antarctica', 0, -82],
];

const HALO = 'rgba(5,7,11,0.78)';

function halo(ctx, text, x, y, w) {
  ctx.lineJoin = 'round'; ctx.lineWidth = w; ctx.strokeStyle = HALO; ctx.strokeText(text, x, y); ctx.fillText(text, x, y);
}
const hit = (a, b) => !(a.x1 < b.x0 || a.x0 > b.x1 || a.y1 < b.y0 || a.y0 > b.y1);
const hitsCircles = (box, list) => list.some(([ax, ay, ar]) => ax > box.x0 - ar && ax < box.x1 + ar && ay > box.y0 - ar && ay < box.y1 + ar);
function boxClearance(box, list) {
  let best = Infinity;
  for (const [ax, ay, ar] of list) {
    const cx = ax < box.x0 ? box.x0 : ax > box.x1 ? box.x1 : ax;
    const cy = ay < box.y0 ? box.y0 : ay > box.y1 ? box.y1 : ay;
    const d = Math.hypot(ax - cx, ay - cy) - ar;
    if (d < best) best = d;
  }
  return best;
}

const OFFS = [
  [0, 0], [0, -18], [0, 18], [-28, 0], [28, 0],
  [-22, -20], [22, -20], [-22, 20], [22, 20],
  [0, -34], [0, 34], [-44, 0], [44, 0],
];

// Greedy placement with tiered fallback so major ocean names stay visible even near Moon/Sun or amphidromes.
export function drawLabels(ctx, view, { small, avoid = [], glyphs = [], rects = [] }) {
  const placed = rects;
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const sets = [
    { list: OCEANS, font: `italic 500 ${small ? 13 : 15}px Inter, system-ui, sans-serif`, fill: 'rgba(255,255,255,0.92)', spacing: '0.04em', up: false, isOcean: true },
  ];
  if (!small) sets.push({ list: CONTINENTS, font: '600 10px Inter, system-ui, sans-serif', fill: 'rgba(255,255,255,0.62)', spacing: '0.16em', up: true, isOcean: false });
  const inBounds = (box, cx, cy) => {
    if (view.kind === 'globe') return (cx - view.cx) ** 2 + (cy - view.cy) ** 2 <= (view.R * 0.92) ** 2;
    if (view.kind === 'spilhaus') {
      const r = view.rect;
      return box.x0 >= r.x + 8 && box.x1 <= r.x + r.w - 8 && box.y0 >= r.y + 8 && box.y1 <= r.y + r.h - 8;
    }
    return true;
  };
  for (const set of sets) {
    ctx.font = set.font; ctx.fillStyle = set.fill; if ('letterSpacing' in ctx) ctx.letterSpacing = set.spacing;
    for (const [name, lon, lat] of set.list) {
      const p = view.project(lon, lat); if (!p || !p[2]) continue;
      if (view.kind === 'globe') { const dx = p[0] - view.cx, dy = p[1] - view.cy; if (dx * dx + dy * dy > (view.R * 0.95) ** 2) continue; }
      if (view.kind === 'spilhaus') { const r = view.rect; if (p[0] < r.x || p[0] > r.x + r.w || p[1] < r.y || p[1] > r.y + r.h) continue; }
      const text = set.up ? name.toUpperCase() : name;
      const w = ctx.measureText(text).width, h = set.up ? 12 : 17;
      const cands = [];
      for (const [ox, oy] of OFFS) {
        const cx = p[0] + ox, cy = p[1] + oy;
        const box = { x0: cx - w / 2 - 4, x1: cx + w / 2 + 4, y0: cy - h / 2 - 2, y1: cy + h / 2 + 2 };
        if (!inBounds(box, cx, cy)) continue;
        if (placed.some((q) => hit(box, q))) continue;
        cands.push({ box, cx, cy });
      }
      let ok = cands.find((c) => !hitsCircles(c.box, avoid) && !hitsCircles(c.box, glyphs));
      if (!ok && set.isOcean) ok = cands.find((c) => !hitsCircles(c.box, glyphs));
      if (!ok && set.isOcean && cands.length) {
        const obstacles = glyphs.concat(avoid);
        ok = cands.reduce((best, c) => (boxClearance(c.box, obstacles) > boxClearance(best.box, obstacles) ? c : best), cands[0]);
      }
      if (!ok) continue;
      placed.push(ok.box);
      halo(ctx, text, ok.cx, ok.cy, set.up ? 3 : 3.6);
    }
  }
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  ctx.restore();
  return placed;
}

// One annotation with a thin leader line, attached to the clearest visible amphidromic point.
// The placement is sticky (kept while it does not collide with a label) so the text does not jump around.
let sticky = null;
export function drawCallout(ctx, view, amphidromes, { small, rects, avoid, W, H }) {
  const pref = [[-40.25, 49.25], [-137.75, 27.75], [5.25, 55.25], [-19.25, -29.25], [111.25, -32.75]];
  const major = amphidromes.filter((a) => a.major);
  const order = pref.map(([lo, la]) => major.find((a) => Math.abs(a.lon - lo) < 1 && Math.abs(a.lat - la) < 1)).filter(Boolean);
  const fs = small ? 11.5 : 13, lh = fs * 1.3, maxW = small ? 112 : 158;
  ctx.save(); ctx.font = `500 ${fs}px Inter, system-ui, sans-serif`; ctx.textBaseline = 'top';
  const words = 'The tide barely rises here. High tide circles around this point twice a day.'.split(' ');
  const lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur);
  const bw = Math.max(...lines.map((l) => ctx.measureText(l).width)), bh = lines.length * lh;
  const offs = [[54, -58], [54, 58], [-54, -58], [-54, 58], [20, -80], [20, 80], [-20, -80], [-20, 80], [80, -30], [80, 30], [-80, -30], [-80, 30], [40, -120], [40, 120]];
  const tryPlace = (a, [dx, dy], markers) => {
    const p = view.project(a.lon, a.lat); if (!p || !p[2]) return null;
    if (view.kind === 'globe') { const ex = p[0] - view.cx, ey = p[1] - view.cy; if (ex * ex + ey * ey > (view.R * 0.8) ** 2) return null; }
    const x = p[0] + dx, y = p[1] + dy;
    const box = { x0: dx > 0 ? x : x - bw, x1: dx > 0 ? x + bw : x, y0: dy > 0 ? y : y - bh, y1: dy > 0 ? y + bh : y };
    const r = view.kind === 'spilhaus' ? view.rect : { x: 0, y: 0, w: W, h: H };
    const vx0 = Math.max(6, r.x + 6), vx1 = Math.min(W - 6, r.x + r.w - 6), vy0 = Math.max(6, r.y + 6), vy1 = Math.min(H - 6, r.y + r.h - 6);
    if (box.x0 < vx0 || box.x1 > vx1 || box.y0 < vy0 || box.y1 > vy1) return null;
    if (rects.some((q) => hit({ x0: box.x0 - 4, x1: box.x1 + 4, y0: box.y0 - 4, y1: box.y1 + 4 }, q))) return null;
    if (markers && avoid.some(([ax, ay, ar]) => ax > box.x0 - ar && ax < box.x1 + ar && ay > box.y0 - ar && ay < box.y1 + ar)) return null;
    return { p, x, y, dx, dy, box };
  };
  const key = view.kind + ':' + view.version + ':' + small;
  let best = null;
  if (sticky && sticky.key === key) best = tryPlace(order[sticky.i], offs[sticky.j], false);
  if (!best) {
    sticky = null;
    search: for (const markers of [true, false]) for (let i = 0; i < order.length; i++) for (let j = 0; j < offs.length; j++) {
      const r = tryPlace(order[i], offs[j], markers); if (r) { best = r; sticky = { key, i, j }; break search; }
    }
  }
  if (!best) { ctx.restore(); return; }
  const { p: pt, x, y, dx, dy } = best;
  const ex = x, ey = dy > 0 ? y - 3 : y + 3;
  const sx = pt[0] + Math.sign(dx) * 9, sy = pt[1] + Math.sign(dy) * 6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = HALO; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.textAlign = dx > 0 ? 'left' : 'right';
  lines.forEach((l, i) => { const ty = (dy > 0 ? y : y - bh) + i * lh; ctx.lineJoin = 'round'; ctx.lineWidth = 3.4; ctx.strokeStyle = HALO; ctx.strokeText(l, x, ty); ctx.fillText(l, x, ty); });
  ctx.restore();
  rects.push(best.box);
}
