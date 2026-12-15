// Predicted tide at one or two points, +/- 3 days or 15 days, drawn with d3 as interactive SVG.
import { tideAt } from './tide.js';

let cur = null;

export function drawChart(d3, el, opts) {
  const { sel, selB = null, tNow, width, spanDays = 6, mask = null, onScrub, onHover } = opts;
  const DAY = 86400000, half = spanDays / 2;
  let t0 = Math.floor(tNow / DAY) * DAY - Math.floor(half) * DAY;
  let t1 = t0 + spanDays * DAY;
  if (tNow < t0 + 0.5 * DAY || tNow > t1 - 0.5 * DAY) {
    t0 = Math.round((tNow - half * DAY) / 3600000) * 3600000;
    t1 = t0 + spanDays * DAY;
  }
  const step = spanDays <= 6 ? 20 * 60000 : 45 * 60000;
  const isMasked = Array.isArray(mask) && mask.some((v) => !v);
  const ptsA = [], ptsB = [], ptsRef = [];
  for (let t = t0; t <= t1; t += step) {
    ptsA.push([t, tideAt(sel.re, sel.im, t, mask) * 100]);
    if (isMasked) ptsRef.push([t, tideAt(sel.re, sel.im, t, null) * 100]);
    if (selB) ptsB.push([t, tideAt(selB.re, selB.im, t, mask) * 100]);
  }
  let ext = d3.max(ptsA, (p) => Math.abs(p[1])) || 0;
  if (ptsRef.length) ext = Math.max(ext, d3.max(ptsRef, (p) => Math.abs(p[1])) || 0);
  if (ptsB.length) ext = Math.max(ext, d3.max(ptsB, (p) => Math.abs(p[1])) || 0);
  const ymax = Math.max(20, ext * 1.12);
  const h = Math.round(Math.min(190, Math.max(140, width * 0.42))), m = { t: 8, r: 6, b: 22, l: 36 };
  const x = d3.scaleLinear([t0, t1], [m.l, width - m.r]), y = d3.scaleLinear([-ymax, ymax], [h - m.b, m.t]).nice();
  el.innerHTML = '';
  const svg = d3.select(el).append('svg').attr('viewBox', `0 0 ${width} ${h}`).attr('role', 'img')
    .attr('aria-label', `Predicted sea level over ${spanDays} days, in centimetres. Drag horizontally to scrub time.`);

  const stepDays = spanDays <= 6 ? 1 : 3;
  const firstTick = Math.ceil((t0 + 0.5 * DAY) / DAY) * DAY;
  const ticks = [];
  for (let t = firstTick; t <= t1 - 0.3 * DAY; t += stepDays * DAY) ticks.push(t);
  svg.append('g').attr('transform', `translate(0,${h - m.b})`).call(d3.axisBottom(x).tickValues(ticks).tickSize(4)
    .tickFormat((t) => d3.utcFormat('%-d %b')(new Date(t)))).call((g) => g.select('.domain').remove());
  svg.append('g').attr('transform', `translate(${m.l},0)`).call(d3.axisLeft(y).ticks(5).tickSize(-(width - m.l - m.r)))
    .call((g) => g.select('.domain').remove()).call((g) => g.selectAll('.tick line').attr('stroke-opacity', 0.5));
  svg.append('line').attr('class', 'zero').attr('x1', m.l).attr('x2', width - m.r).attr('y1', y(0)).attr('y2', y(0));
  svg.append('text').attr('x', m.l + 4).attr('y', 9).attr('dy', '0.32em').text('cm, UTC');

  const line = d3.line().x((p) => x(p[0])).y((p) => y(p[1])).curve(d3.curveBasis);
  if (ptsRef.length) svg.append('path').attr('class', 'curve-ref').attr('d', line(ptsRef));
  if (ptsB.length) svg.append('path').attr('class', 'curve-b').attr('d', line(ptsB));
  svg.append('path').attr('class', 'curve').attr('d', line(ptsA));

  const g = svg.append('g').attr('class', 'nowg');
  g.append('line').attr('class', 'now').attr('y1', m.t).attr('y2', h - m.b);
  g.append('circle').attr('class', 'nowdot-b').attr('r', 3.5).style('display', selB ? null : 'none');
  g.append('circle').attr('class', 'nowdot').attr('r', 3.5);

  const hg = svg.append('g').attr('class', 'hoverg').style('display', 'none');
  hg.append('line').attr('class', 'hover-line').attr('y1', m.t).attr('y2', h - m.b);
  hg.append('circle').attr('class', 'hoverdot-b').attr('r', 3).style('display', selB ? null : 'none');
  hg.append('circle').attr('class', 'hoverdot-a').attr('r', 3);

  const hit = svg.append('rect').attr('class', 'chart-hit')
    .attr('x', m.l).attr('y', m.t).attr('width', Math.max(1, width - m.l - m.r)).attr('height', Math.max(1, h - m.t - m.b));
  const hitNode = hit.node();
  const timeFromEvent = (e) => {
    const rect = svg.node().getBoundingClientRect();
    const vx = Math.max(m.l, Math.min(width - m.r, (e.clientX - rect.left) * (width / Math.max(1, rect.width))));
    return x.invert(vx);
  };
  const showHover = (t) => {
    const hA = tideAt(sel.re, sel.im, t, mask);
    const hB = selB ? tideAt(selB.re, selB.im, t, mask) : null;
    const xx = x(t);
    hg.style('display', null);
    hg.select('.hover-line').attr('x1', xx).attr('x2', xx);
    hg.select('.hoverdot-a').attr('cx', xx).attr('cy', y(hA * 100));
    if (selB) hg.select('.hoverdot-b').style('display', null).attr('cx', xx).attr('cy', y(hB * 100));
    else hg.select('.hoverdot-b').style('display', 'none');
    if (onHover) onHover({ t, hA, hB });
  };
  let dragging = false;
  hitNode.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    hitNode.setPointerCapture(e.pointerId);
    dragging = true;
    const t = timeFromEvent(e);
    showHover(t);
    if (onScrub) onScrub(t, true);
  });
  hitNode.addEventListener('pointermove', (e) => {
    const t = timeFromEvent(e);
    showHover(t);
    if (dragging && onScrub) onScrub(t, true);
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    const t = timeFromEvent(e);
    if (onScrub) onScrub(t, false);
  };
  hitNode.addEventListener('pointerup', endDrag);
  hitNode.addEventListener('pointercancel', endDrag);
  hitNode.addEventListener('pointerleave', () => {
    if (dragging) return;
    hg.style('display', 'none');
    if (onHover) onHover(null);
  });

  cur = { x, y, g, m };
  updateNow(tNow, sel, selB, mask);
  return [t0 + 0.25 * DAY, t1 - 0.25 * DAY];
}

export function updateNow(t, sel, selB = null, mask = null) {
  if (!cur || !sel) return;
  const xx = cur.x(t), yy = cur.y(tideAt(sel.re, sel.im, t, mask) * 100);
  cur.g.select('.now').attr('x1', xx).attr('x2', xx);
  cur.g.select('.nowdot').attr('cx', xx).attr('cy', yy);
  const dotB = cur.g.select('.nowdot-b');
  if (selB) {
    dotB.style('display', null).attr('cx', xx).attr('cy', cur.y(tideAt(selB.re, selB.im, t, mask) * 100));
  } else {
    dotB.style('display', 'none');
  }
}
