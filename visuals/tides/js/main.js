import * as d3 from 'https://cdn.jsdelivr.net/npm/d3@7/+esm';
import { loadTides, sampleAt, nearestOcean, fillComplex, openOceanP95 } from './data.js';
import { makeNodes, SpilhausView, GlobeView } from './geom.js';
import { Field, makeLut, params, LUT_SIZE } from './field.js';
import { Crest } from './crest.js';
import { buildContours } from './contours.js';
import {
  equilibriumArgs, moonSubpoint, sunSubpoint, springNeapState, nextSpringNeap,
  M2_PERIOD_MS, CONSTITUENTS, CONSTITUENT_INFO,
} from './astro.js';
import { tideAt, nextHigh, nextLow, tidalRegime } from './tide.js';
import { drawLabels, drawCallout } from './labels.js';
import { Morph } from './morph.js';
import { SPILHAUS_ROTATE } from './spilhaus.js';
import { drawChart, updateNow } from './chart.js';

const $ = (s) => document.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SEA = '#0f1a2a', LAND = '#06080c';
const SPEEDS = { pulse: M2_PERIOD_MS / 12000, fast: M2_PERIOD_MS / 3000, now: 1 };
const RANGE_LEVELS = [[0.5, 1, 2, 3, 4], [0.1, 0.25, 0.5, 1, 2], [0.1, 0.25, 0.5, 1, 2], [0.1, 0.25, 0.5, 1, 2]];

const state = {
  view: 'spilhaus', t: Date.now(), mode: 'pulse', playing: !reduceMotion,
  layers: { phase: true, range: false, amph: true, body: true },
  wave: 'all', mask: null, crestIdx: 0,
  sel: null, selB: null, compareArmed: false, chartDays: 6,
  followMoon: false, manualMorph: null, manualMorphRot0: null,
  pulse: null, hoverTarget: null, scrubbing: false, scrubDay0: 0,
  dragging: false, zooming: false, morph: null, intro: null, spin: false, vel: [0, 0], trans: null, tween: null,
};

const stage = $('#stage'), canvas = $('#map'), ctx = canvas.getContext('2d');
let W = 0, H = 0, dpr = 1, D = null, land = null, landParts = [], nodes = null, crest = null, lutInfo = null;
let overlayAlpha = 1, morph = null, landPartsLo = [], zoomBehavior = null, zoomIdleAt = 0;
let spil, globe, fields = {}, statics = {}, contoursGeo = null, rampMax = 2;
const filledCache = [null, null, null, null], contoursCache = [null, null, null, null];

const getFilled = (k) => filledCache[k] || (filledCache[k] = fillComplex(D, k, 28));
const getContours = (k) => contoursCache[k] || (contoursCache[k] = buildContours(d3, D, getFilled(k), RANGE_LEVELS[k]));

// ------------------------------------------------------------------------------------------
async function boot() {
  try {
    const [tides, landGeo] = await Promise.all([loadTides('./'), fetch('./data/land.json').then((r) => r.json())]);
    D = tides; land = landGeo;
  } catch (e) {
    $('#loading').hidden = true; const n = $('#errorNote'); n.hidden = false; n.textContent = 'Could not load the tide data: ' + e.message; throw e;
  }
  params.soft = Math.max(0.45, Math.min(1.2, openOceanP95(D) / 1.15));
  lutInfo = makeLut(d3);
  nodes = makeNodes(D);
  crest = new Crest(D, getFilled(0));
  spil = new SpilhausView(d3); globe = new GlobeView(d3);
  landParts = land.coordinates.map((poly) => {
    const feature = { type: 'Polygon', coordinates: poly };
    const c = d3.geoCentroid(feature);
    let r = 0; for (const p of poly[0]) r = Math.max(r, d3.geoDistance(c, p));
    return { feature, c, r };
  });
  landPartsLo = landParts.map((p) => ({ c: p.c, r: p.r, feature: { type: 'Polygon', coordinates: p.feature.coordinates.map((ring) => decimate(ring, 0.45)) } }));
  drawRamp(2); wireUI(); resize();
  if (matchMedia('(min-width: 1040px) and (min-height: 1020px)').matches) $('#options').open = true;
  new ResizeObserver(() => resize()).observe(stage);
  $('#loading').hidden = true;
  updateWaveNotes();
  const coarse = matchMedia('(pointer: coarse)').matches;
  $('#mapHint').textContent = coarse ? 'Tap ocean to inspect \u00b7 pinch to zoom' : 'Click ocean to inspect \u00b7 drag to pan \u00b7 scroll to zoom';
  last = performance.now(); requestAnimationFrame(frame);
  morph = new Morph(d3, D, lutInfo, landPartsLo, { sea: SEA, land: LAND }, globe.baseR * Math.PI / 180 >= 5 ? 1 : 1.5);
  setTimeout(() => gotoPlace('fundy', true), 400);
  let seen = false; try { seen = localStorage.getItem('tides.intro') === '1'; } catch (e) {}
  if (!seen && !reduceMotion) startIntro(false); else if (!seen) { try { localStorage.setItem('tides.intro', '1'); } catch (e) {} }
  setTimeout(() => { buildStatics(spil, 'spil'); }, 60);
  setTimeout(() => { getField(globe, 'globeHi'); }, 1800);
}

// ---------------------------------------------------------------------------------------- size
function resize() {
  const r = stage.getBoundingClientRect(); const w = Math.max(200, Math.round(r.width)), h = Math.max(200, Math.round(r.height));
  dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  if (w === W && h === H && canvas.width === Math.round(w * dpr)) return;
  W = w; H = h;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  const gutter = parseFloat(getComputedStyle(stage).getPropertyValue('--gutter')) || 0;
  spil.resize(W, H, W >= 1040 ? Math.min(H, W - 2 * gutter) : Math.min(W, H)); globe.resize(W, H);
  fields = {}; statics = {};
  setupZoom(true);
  if (contoursGeo) buildStatics(spil, 'spil');
}

function fieldRes(view) {
  const side = view.kind === 'globe' ? view.R * 2 : view.side;
  const cap = W < 700 ? 420 : 512;
  return Math.max(200, Math.min(cap, Math.round(side * Math.min(dpr, 2) / 1.5)));
}
function getField(view, key) {
  let f = fields[key];
  if (!f) {
    const N = key.endsWith('Lo') ? Math.round(fieldRes(view) * 0.6) : fieldRes(view);
    f = fields[key] = new Field(D, N, lutInfo.lut);
  }
  if (f.needsUpdate(view) && !(state.spin && f.L && performance.now() - (f.lastSet || 0) < 110)) { f.setView(view); f.lastSet = performance.now(); }
  return f;
}

// ------------------------------------------------------------------------------ static layers
function layerCanvas() {
  const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
  const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return [c, g];
}
function geomKey(view) { return view.kind === 'spilhaus' ? `${view.K.toFixed(3)}|${view.tx.toFixed(1)}|${view.ty.toFixed(1)}` : String(view.version); }
function buildStatics(view, key) {
  if (!contoursGeo) contoursGeo = getContours(state.crestIdx);
  const [pc, pg] = layerCanvas(), [rc, rg] = layerCanvas();
  const prec = view.proj.precision();
  view.proj.precision(30);
  if (view.kind === 'spilhaus') view.proj.clipExtent([[-12, -12], [W + 12, H + 12]]);
  const path = view.pathContext(pg);
  pg.lineJoin = 'round'; pg.strokeStyle = 'rgba(255,255,255,0.24)'; pg.lineWidth = 0.7;
  for (const p of contoursGeo.phase) { pg.beginPath(); path(p.geo); pg.stroke(); }
  const rpath = view.pathContext(rg);
  rg.strokeStyle = 'rgba(255,225,170,0.55)'; rg.lineWidth = 0.8; rg.setLineDash([1.5, 3]);
  for (const r of contoursGeo.range) { rg.beginPath(); rpath(r.geo); rg.stroke(); }
  view.proj.precision(prec);
  const entry = { phase: pc, range: rc, version: view.version, gk: geomKey(view), K: view.K, tx: view.tx, ty: view.ty, land: null };
  if (view.kind === 'spilhaus') {
    const [lc, lg] = layerCanvas();
    // the dateline cut of the Spilhaus sphere runs along the square's edge: clip it so no frame line is stroked
    drawLand(lg, view, false, [view.rect.x + 1.5, view.rect.y + 1.5, view.rect.w - 3, view.rect.h - 3]);
    entry.land = lc;
    view.proj.clipExtent(null);
    if (view.zoom.k === 1 && view.zoom.x === 0 && view.zoom.y === 0) statics.spilBase = entry;
  }
  statics[key] = entry;
}
function decimate(ring, step) {
  const out = [ring[0]]; let lx = ring[0][0], ly = ring[0][1];
  for (let i = 1; i < ring.length - 1; i++) { if (Math.hypot(ring[i][0] - lx, ring[i][1] - ly) >= step) { out.push(ring[i]); lx = ring[i][0]; ly = ring[i][1]; } }
  out.push(ring[ring.length - 1]);
  return out.length >= 4 ? out : ring;
}
function drawLand(g, view, lo, strokeRect) {
  const centre = view.kind === 'globe' ? [-view.rot[0], -view.rot[1]] : null;
  const lp = new Path2D(), path = d3.geoPath(view.proj, lp);
  for (const part of (lo ? landPartsLo : landParts)) {
    if (centre && d3.geoDistance(centre, part.c) - part.r > Math.PI / 2) continue;
    path(part.feature);
  }
  g.fillStyle = LAND; g.fill(lp);
  g.lineWidth = 0.8; g.lineJoin = 'round'; g.strokeStyle = 'rgba(214,224,240,0.42)';
  if (strokeRect) { g.save(); g.beginPath(); g.rect(...strokeRect); g.clip(); g.stroke(lp); g.restore(); } else g.stroke(lp);
}
function drawOutline(g, view) {
  g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,0.16)';
  if (view.kind === 'globe') { g.beginPath(); g.arc(view.cx, view.cy, view.R, 0, Math.PI * 2); g.stroke(); }
}

// ------------------------------------------------------------------------------------- drawing
function drawView(view, alpha, scale, now) {
  const key = view.kind === 'spilhaus' ? 'spil' : 'globe';
  ctx.save();
  ctx.globalAlpha = alpha;
  if (scale !== 1) { ctx.translate(view.cx, view.cy); ctx.scale(scale, scale); ctx.translate(-view.cx, -view.cy); }
  const interacting = state.zooming || performance.now() < zoomIdleAt;
  const lo = (view.kind === 'globe' && (isMoving() || state.spin)) || interacting;
  const fastGlobe = lo;
  const field = getField(view, view.kind === 'spilhaus' ? (interacting ? 'spilLo' : 'spil') : (lo ? 'globeLo' : 'globeHi'));
  const cv = field.draw(state.t, { mask: state.mask });
  ctx.save(); view.clipPath(ctx); ctx.clip();
  ctx.fillStyle = SEA; ctx.fillRect(view.rect.x, view.rect.y, view.rect.w, view.rect.h);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const r = view.win; ctx.drawImage(cv, r.x, r.y, r.w, r.h);
  ctx.restore();

  const theta = equilibriumArgs(state.t)[state.crestIdx];
  let st = statics[key];
  if (view.kind === 'spilhaus' && statics.spilBase && geomKey(view) === statics.spilBase.gk) st = statics.spilBase;
  const fresh = !!st && st.gk === geomKey(view);
  let stale = false;
  if (st && !fresh && view.kind === 'spilhaus') stale = true;
  if (!fresh && contoursGeo && !interacting && !(view.kind === 'globe' && fastGlobe)) { buildStatics(view, key); st = statics[key]; stale = false; }
  const withStatic = (fn) => {
    if (!stale) return fn();
    const r0 = view.K / st.K; ctx.save(); ctx.translate(view.tx - r0 * st.tx, view.ty - r0 * st.ty); ctx.scale(r0, r0); fn(); ctx.restore();
  };
  const baseAlpha = ctx.globalAlpha;
  if (st && (fresh || stale)) {
    ctx.globalAlpha = baseAlpha * overlayAlpha;
    withStatic(() => {
      if (state.layers.range) ctx.drawImage(st.range, 0, 0, W, H);
      if (state.layers.phase) ctx.drawImage(st.phase, 0, 0, W, H);
    });
  }
  ctx.globalAlpha = baseAlpha * overlayAlpha;
  if (state.layers.phase && overlayAlpha > 0.01) {
    ctx.save(); view.clipPath(ctx); ctx.clip();
    crest.update(view, nodes, theta); crest.stroke(ctx, 1);
    ctx.restore();
  }
  ctx.globalAlpha = baseAlpha;
  if (view.kind === 'globe') {
    ctx.save(); view.clipPath(ctx); ctx.clip(); drawLand(ctx, view, lo); ctx.restore();
    drawOutline(ctx, view);
  } else if (st && st.land) withStatic(() => ctx.drawImage(st.land, 0, 0, W, H));
  const avoid = [];
  if (state.layers.body) for (const ll of [moonSubpoint(state.t), sunSubpoint(state.t)]) { const p = view.project(ll[0], ll[1]); if (p && p[2]) avoid.push([p[0], p[1], 26]); }
  const small = W < 600;
  ctx.globalAlpha = baseAlpha * overlayAlpha;
  const showAmph = state.layers.amph && state.crestIdx === 0;
  const glyphs = [];
  if (showAmph) for (const a of D.meta.amphidromes) { if (!a.major) continue; const p = view.project(a.lon, a.lat); if (p && p[2]) glyphs.push([p[0], p[1], 14]); }
  const rects = drawLabels(ctx, view, { small, avoid, glyphs });
  if (showAmph) { drawAmphidromes(view, theta); if (!lo) drawCallout(ctx, view, D.meta.amphidromes, { small, rects, avoid, theta, W, H }); }
  ctx.globalAlpha = baseAlpha;
  if (state.layers.body) drawBodies(view);
  ctx.globalAlpha = baseAlpha * overlayAlpha;
  drawHoverTarget(view);
  drawPulse(view, now);
  drawSelection(view);
  ctx.restore();
}

function drawAmphidromes(view, theta) {
  const r0 = Math.max(6, Math.min(9.5, (view.side || view.R * 2) / 80));
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const a of D.meta.amphidromes) {
    if (!a.major) continue;
    const p = view.project(a.lon, a.lat); if (!p || !p[2]) continue;
    const [x, y] = p;
    const ang = -a.dir * theta;
    ctx.strokeStyle = 'rgba(5,7,11,0.55)'; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(x, y, r0, ang + 1.9 * a.dir, ang, a.dir > 0); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,1)'; ctx.fillStyle = 'rgba(255,255,255,1)'; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(x, y, r0, ang + 1.9 * a.dir, ang, a.dir > 0);
    ctx.stroke();
    const tip = ang, hx = x + r0 * Math.cos(tip), hy = y + r0 * Math.sin(tip);
    const tx = -Math.sin(tip) * -a.dir, ty = Math.cos(tip) * -a.dir;
    ctx.beginPath();
    ctx.moveTo(hx + tx * 5, hy + ty * 5);
    ctx.lineTo(hx - tx * 2.5 + Math.cos(tip) * 4, hy - ty * 2.5 + Math.sin(tip) * 4);
    ctx.lineTo(hx - tx * 2.5 - Math.cos(tip) * 4, hy - ty * 2.5 - Math.sin(tip) * 4);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 2.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawBodies(view) {
  const items = [['Moon', moonSubpoint(state.t), '#e9edf5'], ['Sun', sunSubpoint(state.t), '#ffc94d']];
  ctx.save(); ctx.font = '600 11.5px Inter, system-ui, sans-serif'; ctx.textBaseline = 'middle';
  for (const [name, ll, col] of items) {
    const p = view.project(ll[0], ll[1]); if (!p || !p[2]) continue;
    ctx.fillStyle = col; ctx.strokeStyle = 'rgba(5,7,11,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(p[0], p[1], name === 'Sun' ? 6.5 : 5.5, 0, Math.PI * 2); ctx.stroke(); ctx.fill();
    ctx.fillStyle = col; ctx.strokeStyle = 'rgba(5,7,11,0.85)'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.strokeText(name, p[0] + 11, p[1]); ctx.fillText(name, p[0] + 11, p[1]);
  }
  ctx.restore();
}

function drawHoverTarget(view) {
  const ht = state.hoverTarget;
  if (!ht) return;
  const p = view.project(ht.lon, ht.lat);
  if (!p || !p[2]) return;
  ctx.save();
  ctx.strokeStyle = ht.kind === 'sun' ? 'rgba(255,201,77,0.85)' : 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(p[0], p[1], ht.kind === 'amph' ? 14 : 11, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function triggerPulse(lon, lat, isB = false) {
  if (reduceMotion) return;
  state.pulse = { lon, lat, t0: performance.now(), dur: 700, color: isB ? '#5ef2b8' : '#ffffff' };
}
function drawPulse(view, now) {
  const pl = state.pulse;
  if (!pl) return;
  const k = (now - pl.t0) / pl.dur;
  if (k >= 1) { state.pulse = null; return; }
  const p = view.project(pl.lon, pl.lat);
  if (!p || !p[2]) return;
  const e = 1 - (1 - k) * (1 - k);
  ctx.save();
  ctx.globalAlpha = (1 - k) * 0.75;
  ctx.strokeStyle = pl.color;
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(p[0], p[1], 5 + 24 * e, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawPin(view, pt, fill) {
  if (!pt) return;
  const p = view.project(pt.lon, pt.lat); if (!p || !p[2]) return;
  const [x, y] = p;
  ctx.save(); ctx.lineJoin = 'round';
  const pin = () => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y - 10); ctx.lineTo(x + 5, y - 10); ctx.closePath(); ctx.moveTo(x + 6.5, y - 13); ctx.arc(x, y - 13, 6.5, 0, Math.PI * 2); };
  pin(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(5,7,11,0.8)'; ctx.stroke();
  ctx.fillStyle = fill; pin(); ctx.fill();
  ctx.fillStyle = '#10161f'; ctx.beginPath(); ctx.arc(x, y - 13, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
function drawSelection(view) {
  drawPin(view, state.selB, '#5ef2b8');
  drawPin(view, state.sel, '#ffffff');
}

// ------------------------------------------------------------------------------------ main loop
let last = 0, lastClock = '', lastSpring = '', lastTitle = 0;
const fmtClock = d3.utcFormat('%a %-d %b %Y, %H:%M UTC');
const fmtHoverTime = d3.utcFormat('%a %-d %b %H:%M UTC');
function frame(now) {
  const dt = Math.min(now - last, 60); last = now;
  if (state.mode === 'now') { if (state.playing) state.t = Date.now(); }
  else if (state.playing) state.t += dt * SPEEDS[state.mode];
  stepGlobe(dt, now);
  let tr = null;
  if (state.trans) {
    tr = (now - state.trans.t0) / state.trans.dur;
    if (tr >= 1) { state.view = state.trans.to; state.trans = null; tr = null; }
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  if (state.manualMorph !== null) {
    drawManualMorphFrame(now);
  } else if (state.morph) {
    drawMorphFrame(now, dt);
  } else if (tr === null) {
    drawView(state.view === 'spilhaus' ? spil : globe, 1, 1, now);
    if (state.swap) {
      const f = (now - state.swap.t0) / 420;
      if (f >= 1) { state.swap = null; overlayAlpha = 1; }
      else { overlayAlpha = smooth(f); ctx.save(); ctx.globalAlpha = 1 - smooth(f); morph.draw(ctx, 1, state.swap.g, state.t, W, H, state.mask); ctx.restore(); }
    }
  } else {
    const e = d3.easeCubicInOut(tr), toGlobe = state.trans.to === 'globe';
    const a = toGlobe ? spil : globe, b = toGlobe ? globe : spil;
    drawView(a, 1 - e, toGlobe ? 1 + 0.14 * e : 1 - 0.2 * e, now);
    drawView(b, e, toGlobe ? 0.82 + 0.18 * e : 1.16 - 0.16 * e, now);
  }
  const s = fmtClock(new Date(state.t));
  if (s !== lastClock) { lastClock = s; $('#clock').textContent = s; }
  const sp = springNeapState(state.t).label;
  if (sp !== lastSpring) { lastSpring = sp; $('#springState').textContent = sp; }

  const ts = $('#timeScrub');
  if (ts && !state.scrubbing && document.activeElement !== ts) {
    const mins = Math.floor((((state.t % 86400000) + 86400000) % 86400000) / 60000);
    if (Number(ts.value) !== mins) ts.value = String(mins);
  }
  const ur = $('#unfoldRange');
  if (ur && state.manualMorph === null && document.activeElement !== ur) {
    let uv = state.view === 'spilhaus' ? 1000 : 0;
    if (state.morph) uv = Math.round(d3.easeCubicInOut(Math.min(1, (now - state.morph.t0) / state.morph.dur)) * 1000);
    else if (tr !== null) {
      const e = d3.easeCubicInOut(tr);
      uv = Math.round((state.trans.to === 'spilhaus' ? e : 1 - e) * 1000);
    }
    if (Number(ur.value) !== uv) ur.value = String(uv);
  }

  updateTip(now);
  if (state.sel) {
    if (now - lastTitle > 250) { lastTitle = now; updateTitle(); }
    if (!state.scrubbing && (state.t < chartRange[0] || state.t > chartRange[1])) renderChart();
    else updateNow(state.t, state.sel, state.selB, state.mask);
  }
  requestAnimationFrame(frame);
}

function stepGlobe(dt, now) {
  state.spin = false;
  if (state.intro && state.intro.phase === 'spin' && !state.morph) {
    const k = (now - state.intro.t0) / 1000, r0 = state.intro.rot0;
    globe.setRotation([r0[0] + 4.5 * k, r0[1], r0[2]]); state.spin = true;
    if (k >= 2.5) startMorph(now);
    return;
  }
  if (state.tween) {
    const k = state.tween.dur <= 0 ? 1 : Math.min(1, (now - state.tween.t0) / state.tween.dur);
    const e = d3.easeCubicInOut(k);
    const f = state.tween.from, t = state.tween.to;
    globe.setRotation([f[0] + (t[0] - f[0]) * e, f[1] + (t[1] - f[1]) * e, 0]);
    if (k >= 1) state.tween = null;
    return;
  }
  if (state.followMoon && !state.dragging && !state.morph && state.manualMorph === null) {
    const [mlon, mlat] = moonSubpoint(state.t);
    let targetLon = -mlon;
    const curLon = globe.rot[0];
    while (targetLon - curLon > 180) targetLon -= 360;
    while (targetLon - curLon < -180) targetLon += 360;
    const targetLat = clampLat(-mlat);
    const alpha = reduceMotion ? 1 : 1 - Math.exp(-dt * 0.008);
    globe.setRotation([curLon + (targetLon - curLon) * alpha, globe.rot[1] + (targetLat - globe.rot[1]) * alpha, 0]);
    return;
  }
  if (!state.dragging && (Math.abs(state.vel[0]) + Math.abs(state.vel[1]) > 0.002)) {
    const r = globe.rot;
    globe.setRotation([r[0] + state.vel[0] * dt, clampLat(r[1] + state.vel[1] * dt), 0]);
    const d = Math.pow(0.0025, dt / 1000); state.vel[0] *= d; state.vel[1] *= d;
    if (Math.abs(state.vel[0]) + Math.abs(state.vel[1]) <= 0.002) state.vel = [0, 0];
  }
}
const isMoving = () => state.dragging || !!state.tween || Math.abs(state.vel[0]) + Math.abs(state.vel[1]) > 0.002;
const clampLat = (v) => Math.max(-88, Math.min(88, v));

// ------------------------------------------------------------------------------------ UI
function setView(kind) {
  if (state.intro) { state.intro = null; setCaption(''); $('#unfoldBtn').hidden = true; try { localStorage.setItem('tides.intro', '1'); } catch (e) {} $('#mapHint').classList.remove('gone'); }
  state.manualMorph = null; state.manualMorphRot0 = null; overlayAlpha = 1;
  if (kind === 'spilhaus' && state.followMoon) setFollowMoon(false);
  if (kind === state.view && !state.trans) return;
  const to = kind;
  setViewButtons(to);
  setupZoom(true, to);
  canvas.style.cursor = to === 'globe' ? 'grab' : 'crosshair';
  if (reduceMotion) { state.view = to; state.trans = null; return; }
  state.trans = { from: state.view, to, t0: performance.now(), dur: 900 };
  if (to === 'globe') getField(globe, 'globeHi');
}
function setFollowMoon(on) {
  state.followMoon = on;
  $('#followMoonBtn').setAttribute('aria-pressed', String(on));
  if (on) {
    state.manualMorph = null; state.manualMorphRot0 = null;
    state.vel = [0, 0]; state.tween = null;
    if (state.view !== 'globe') setView('globe');
  }
}
function setSpeed(mode) {
  state.mode = mode;
  document.querySelectorAll('[data-speed]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.speed === mode)));
  if (mode === 'now') state.t = Date.now();
}
function setPlaying(p) {
  state.playing = p; $('#playBtn').textContent = p ? 'Pause' : 'Play';
}
function stepTime(mins) {
  setPlaying(false);
  state.t += mins * 60000;
  lastTitle = 0;
}
function setWave(key) {
  const idx = CONSTITUENTS.indexOf(key);
  const nextWave = idx >= 0 ? CONSTITUENTS[idx] : 'all';
  if (nextWave === state.wave) return;
  state.wave = nextWave;
  state.crestIdx = idx >= 0 ? idx : 0;
  state.mask = idx >= 0 ? CONSTITUENTS.map((_, k) => (k === idx ? 1 : 0)) : null;
  document.querySelectorAll('[data-wave]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wave === nextWave)));
  if (D) {
    params.soft = Math.max(0.18, Math.min(1.2, openOceanP95(D, state.mask) / 1.15));
    const maxR = params.soft >= 0.8 ? 2 : params.soft >= 0.55 ? 1.5 : params.soft >= 0.24 ? 0.6 : 0.5;
    drawRamp(maxR);
    crest.setFilled(getFilled(state.crestIdx));
    contoursGeo = getContours(state.crestIdx);
    statics = {};
    if (state.view === 'spilhaus' && state.manualMorph === null && !state.morph) buildStatics(spil, 'spil');
    updateWaveNotes();
    refreshPointReadouts();
  }
}
function updateWaveNotes() {
  $('#waveNote').textContent = state.wave === 'all'
    ? 'All four major constituents combined.'
    : CONSTITUENT_INFO[state.wave].desc;
  const am = D.meta.amphidromes, wrong = am.filter((a) => a.against_rule), shown = am.filter((a) => a.major);
  $('#amphNote').textContent = state.crestIdx === 0
    ? `${am.length} amphidromic points found in the M2 tide, the ${shown.length} clearest drawn. ${wrong.length} of the ${am.length} turn against the usual hemisphere rule (counter-clockwise in the north, clockwise in the south).`
    : `Amphidromic arrows mark the M2 lunar tide and are hidden while viewing ${state.wave} alone.`;
}

// ------------------------------------------------------------------------------- intro and morph
const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function setCaption(text) { $('#caption').textContent = text; $('#mapHint').style.visibility = text ? 'hidden' : ''; }
function setViewButtons(kind) { document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === kind))); }
function startIntro(replay) {
  if (state.morph) return;
  state.manualMorph = null; state.manualMorphRot0 = null; overlayAlpha = 1;
  if (state.followMoon) setFollowMoon(false);
  setupZoom(true, 'globe');
  state.view = 'globe'; setViewButtons('globe');
  const r0 = [SPILHAUS_ROTATE[0] - 14, SPILHAUS_ROTATE[1], SPILHAUS_ROTATE[2]];
  globe.setRotation(r0);
  state.intro = { phase: 'spin', t0: performance.now(), rot0: r0, replay };
  setCaption("Earth's oceans, right now");
  $('#unfoldBtn').hidden = false; $('#mapHint').classList.add('gone');
  canvas.style.cursor = 'grab';
}
function startMorph(now) {
  if (state.morph) return;
  state.manualMorph = null; state.manualMorphRot0 = null;
  setupZoom(true, 'globe');
  state.morph = { t0: now, dur: 2500, rot0: globe.rot.slice(), dts: [] };
  if (state.intro) state.intro.phase = 'morph';
  setCaption('Unfolding the Earth around its oceans: this map cuts through the continents instead of the seas, so all the oceans join into one.');
  $('#unfoldBtn').hidden = true;
}
function finishIntro(now, g) {
  if (now) { state.swap = { t0: now, g }; overlayAlpha = 0; }
  state.morph = null; state.intro = null; state.view = 'spilhaus'; setViewButtons('spilhaus');
  setupZoom(true, 'spilhaus');
  setTimeout(() => { if (!state.morph && !state.intro) setCaption(''); }, 1800);
  setTimeout(() => { if (!state.intro && !state.interacted) $('#mapHint').classList.remove('gone'); }, 2000);
  canvas.style.cursor = 'crosshair';
  try { localStorage.setItem('tides.intro', '1'); } catch (e) {}
}
function drawMorphFrame(now, dt) {
  const m = state.morph, k = Math.min(1, (now - m.t0) / m.dur), t = d3.easeCubicInOut(k);
  const s = smooth(k / 0.45), tg = SPILHAUS_ROTATE;
  const rot = [m.rot0[0] + (tg[0] - m.rot0[0]) * s, m.rot0[1] + (tg[1] - m.rot0[1]) * s, (m.rot0[2] || 0) + (tg[2] - (m.rot0[2] || 0)) * s];
  globe.setRotation(rot);
  m.dts.push(dt); state.lastMorphDts = m.dts;
  if (m.dts.length === 12 && m.dts.slice(3).reduce((a, b) => a + b, 0) / 9 > 40) {
    state.morphPath = 'crossfade'; state.morph = null; globe.setRotation(m.rot0);
    if (state.intro) state.intro.phase = 'fade'; state.view = 'globe';
    state.trans = { from: 'globe', to: 'spilhaus', t0: now, dur: 1400 }; getField(spil, 'spil');
    setTimeout(finishIntro, 1500);
    return;
  }
  state.morphPath = 'geometric';
  const g = { globeRot: rot, R: globe.baseR, cx: globe.cx, cy: globe.cy, K: spil.baseK, tx: spil.cx, ty: spil.cy, side: spil.side };
  morph.draw(ctx, t, g, state.t, W, H, state.mask);
  ctx.save(); morph.outline(ctx, g, t); ctx.clip();
  if (state.layers.body) drawBodies(morph.view);
  drawSelection(morph.view);
  ctx.restore();
  if (k >= 1) finishIntro(now, g);
}
function beginManualMorph() {
  if (state.intro) { state.intro = null; setCaption(''); $('#unfoldBtn').hidden = true; try { localStorage.setItem('tides.intro', '1'); } catch (e) {} $('#mapHint').classList.remove('gone'); }
  state.trans = null; state.morph = null; state.swap = null; overlayAlpha = 1;
  if (state.followMoon) setFollowMoon(false);
  if (spil.zoom.k !== 1 || spil.zoom.x !== 0 || spil.zoom.y !== 0 || globe.zk !== 1) setupZoom(true, state.view);
  if (!state.manualMorphRot0) {
    state.manualMorphRot0 = state.view === 'globe' ? globe.rot.slice() : [SPILHAUS_ROTATE[0], clampLat(SPILHAUS_ROTATE[1]), 0];
  }
}
function drawManualMorphFrame(now) {
  const u = state.manualMorph;
  const r0 = state.manualMorphRot0 || [SPILHAUS_ROTATE[0], clampLat(SPILHAUS_ROTATE[1]), 0];
  const s = smooth(u / 0.45), tg = SPILHAUS_ROTATE;
  const rot = [r0[0] + (tg[0] - r0[0]) * s, r0[1] + (tg[1] - r0[1]) * s, (r0[2] || 0) + (tg[2] - (r0[2] || 0)) * s];
  globe.setRotation(rot);
  const g = { globeRot: rot, R: globe.baseR, cx: globe.cx, cy: globe.cy, K: spil.baseK, tx: spil.cx, ty: spil.cy, side: spil.side };
  morph.draw(ctx, u, g, state.t, W, H, state.mask);
  ctx.save(); morph.outline(ctx, g, u); ctx.clip();
  if (state.layers.body) drawBodies(morph.view);
  drawPulse(morph.view, now);
  drawSelection(morph.view);
  ctx.restore();
}

// ------------------------------------------------------------------------------------ zoom and pan
function zoomFilter(event) {
  if (state.trans || state.morph || state.manualMorph !== null) return false;
  if (event.type === 'wheel' || event.type === 'dblclick') return !event.button;
  if (event.type.startsWith('touch')) return state.view === 'globe' ? event.touches.length >= 2 : true;
  return state.view === 'spilhaus' && !event.button;
}
function onZoom(T) {
  if (state.view === 'spilhaus') spil.setZoom(T.k, T.x, T.y); else globe.setZoom(T.k);
  canvas.style.touchAction = state.view === 'globe' || T.k > 1 ? 'none' : 'pan-y';
}
function setupZoom(reset, kind = state.view) {
  if (!zoomBehavior) {
    zoomBehavior = d3.zoom().scaleExtent([1, 8]).filter(zoomFilter)
      .on('start', () => { state.zooming = true; })
      .on('zoom', (e) => {
        onZoom(e.transform); zoomIdleAt = performance.now() + 120;
        if (state.view === 'spilhaus' && e.sourceEvent && e.sourceEvent.type === 'mousemove') canvas.style.cursor = 'grabbing';
      })
      .on('end', () => {
        state.zooming = false;
        zoomIdleAt = performance.now() + 120;
        canvas.style.cursor = state.view === 'globe' ? 'grab' : 'crosshair';
      });
    d3.select(canvas).call(zoomBehavior);
  }
  const r = spil.baseRect();
  if (kind === 'globe') {
    zoomBehavior.extent([[0, 0], [W, H]]).translateExtent([[0, 0], [W, H]]);
  } else {
    zoomBehavior.extent([[r.x, r.y], [r.x + r.w, r.y + r.h]])
      .translateExtent([[r.x - r.w * 0.45, r.y - r.h * 0.45], [r.x + r.w * 1.45, r.y + r.h * 1.45]]);
  }
  if (reset) { d3.select(canvas).call(zoomBehavior.transform, d3.zoomIdentity); canvas.style.touchAction = kind === 'globe' ? 'none' : 'pan-y'; }
}
function zoomBy(f) { d3.select(canvas).transition().duration(reduceMotion ? 0 : 240).call(zoomBehavior.scaleBy, f); }

function focusOn(lon, lat, zoomK = 2.6) {
  if (state.morph || state.manualMorph !== null) return;
  if (state.followMoon) setFollowMoon(false);
  if (state.view === 'globe') {
    const f = globe.rot.slice();
    let tl = -lon;
    while (tl - f[0] > 180) tl -= 360;
    while (tl - f[0] < -180) tl += 360;
    state.tween = { from: f, to: [tl, clampLat(-lat), 0], t0: performance.now(), dur: reduceMotion ? 0 : 850 };
    state.vel = [0, 0];
    if (zoomK && Math.abs(zoomK - globe.zk) > 0.1) {
      d3.select(canvas).transition().duration(reduceMotion ? 0 : 500).call(zoomBehavior.scaleTo, zoomK);
    }
    return;
  }
  const p = spil.project(lon, lat);
  if (!p) return;
  const sx0 = (p[0] - spil.zoom.x) / spil.zoom.k;
  const sy0 = (p[1] - spil.zoom.y) / spil.zoom.k;
  const k = Math.max(1, Math.min(8, zoomK));
  const target = d3.zoomIdentity.translate(spil.cx - k * sx0, spil.cy - k * sy0).scale(k);
  d3.select(canvas).transition().duration(reduceMotion ? 0 : 650).call(zoomBehavior.transform, target);
}

// ------------------------------------------------------------------------------------ wire UI
function wireUI() {
  $('#unfoldBtn').addEventListener('click', () => startMorph(performance.now()));
  $('#infoBtn').addEventListener('click', (e) => { const o = $('#mapInfo').hidden; $('#mapInfo').hidden = !o; e.currentTarget.setAttribute('aria-expanded', String(o)); });
  $('#replayBtn').addEventListener('click', () => { if (state.trans || state.morph) return; startIntro(true); });
  $('#zIn').addEventListener('click', () => zoomBy(1.6));
  $('#zOut').addEventListener('click', () => zoomBy(1 / 1.6));
  $('#zReset').addEventListener('click', () => d3.select(canvas).transition().duration(reduceMotion ? 0 : 300).call(zoomBehavior.transform, d3.zoomIdentity));
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $('#followMoonBtn').addEventListener('click', () => setFollowMoon(!state.followMoon));

  const ur = $('#unfoldRange');
  ur.addEventListener('pointerdown', beginManualMorph);
  ur.addEventListener('focus', beginManualMorph);
  ur.addEventListener('input', (e) => {
    beginManualMorph();
    const u = Number(e.target.value) / 1000;
    if (u <= 0.005) {
      const r0 = state.manualMorphRot0 || [SPILHAUS_ROTATE[0], clampLat(SPILHAUS_ROTATE[1]), 0];
      state.manualMorph = null; state.view = 'globe';
      globe.setRotation([r0[0], clampLat(r0[1]), 0]);
      setViewButtons('globe'); setupZoom(true, 'globe'); canvas.style.cursor = 'grab';
    } else if (u >= 0.995) {
      state.manualMorph = null; state.view = 'spilhaus';
      setViewButtons('spilhaus'); setupZoom(true, 'spilhaus'); canvas.style.cursor = 'crosshair';
    } else {
      state.manualMorph = u;
    }
  });
  const endUnfold = () => { if (state.manualMorph === null) state.manualMorphRot0 = null; };
  ur.addEventListener('change', endUnfold);
  ur.addEventListener('blur', endUnfold);

  document.querySelectorAll('[data-speed]').forEach((b) => b.addEventListener('click', () => { setSpeed(b.dataset.speed); setPlaying(true); }));
  $('#playBtn').addEventListener('click', () => setPlaying(!state.playing));
  setPlaying(state.playing);
  if (reduceMotion) setSpeed('pulse');

  const ts = $('#timeScrub');
  const startScrub = () => { state.scrubDay0 = Math.floor(state.t / 86400000) * 86400000; };
  ts.addEventListener('pointerdown', startScrub);
  ts.addEventListener('focus', startScrub);
  ts.addEventListener('input', (e) => {
    state.scrubbing = true;
    if (state.playing) setPlaying(false);
    state.t = state.scrubDay0 + Number(e.target.value) * 60000;
    lastTitle = 0;
  });
  const stopScrub = () => { state.scrubbing = false; };
  ts.addEventListener('change', stopScrub);
  ts.addEventListener('pointerup', stopScrub);
  ts.addEventListener('blur', stopScrub);

  document.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => stepTime(Number(b.dataset.step))));
  $('#jumpSpring').addEventListener('click', () => { setPlaying(false); state.t = nextSpringNeap(state.t, 'spring'); lastTitle = 0; });
  $('#jumpNeap').addEventListener('click', () => { setPlaying(false); state.t = nextSpringNeap(state.t, 'neap'); lastTitle = 0; });
  $('#jumpNow').addEventListener('click', () => { state.t = Date.now(); lastTitle = 0; });

  document.querySelectorAll('[data-wave]').forEach((b) => b.addEventListener('click', () => setWave(b.dataset.wave)));

  for (const [id, key] of [['lyPhase', 'phase'], ['lyRange', 'range'], ['lyAmph', 'amph'], ['lyBody', 'body']]) {
    $('#' + id).addEventListener('change', (e) => { state.layers[key] = e.target.checked; });
  }
  $('#aboutBtn').addEventListener('click', (e) => {
    const open = $('#about').hidden; $('#about').hidden = !open; e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('[data-place]').forEach((b) => b.addEventListener('click', () => gotoPlace(b.dataset.place)));
  $('#nearMeBtn').addEventListener('click', findNearMe);
  $('#nextHighBtn').addEventListener('click', () => jumpExtremum(true));
  $('#nextLowBtn').addEventListener('click', () => jumpExtremum(false));
  $('#compareBtn').addEventListener('click', () => setCompareArmed(!state.compareArmed));
  $('#focusBtn').addEventListener('click', () => { if (state.sel) { focusOn(state.sel.lon, state.sel.lat, state.view === 'spilhaus' ? 2.8 : 1.8); triggerPulse(state.sel.lon, state.sel.lat); } });
  $('#swapCompareBtn').addEventListener('click', swapCompare);
  $('#clearCompareBtn').addEventListener('click', clearCompare);
  document.querySelectorAll('[data-span]').forEach((b) => b.addEventListener('click', () => {
    state.chartDays = Number(b.dataset.span);
    document.querySelectorAll('[data-span]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderChart();
  }));

  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === ' ') { e.preventDefault(); setPlaying(!state.playing); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); stepTime(e.shiftKey ? -360 : -60); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepTime(e.shiftKey ? 360 : 60); }
    else if (e.key === 'v' || e.key === 'V') setView(state.view === 'spilhaus' ? 'globe' : 'spilhaus');
    else if (e.key === 'f' || e.key === 'F') setFollowMoon(!state.followMoon);
    else if (e.key === '+' || e.key === '=') zoomBy(1.6);
    else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.6);
    else if (e.key === 'r' || e.key === 'R') d3.select(canvas).transition().duration(reduceMotion ? 0 : 300).call(zoomBehavior.transform, d3.zoomIdentity);
    else if (e.key === 'Escape') {
      if (state.compareArmed) setCompareArmed(false);
      else if (state.selB) clearCompare();
    }
  });

  // pointer handling: tap selects, drag rotates the globe
  let down = null, lastMove = null;
  canvas.style.cursor = 'crosshair';
  canvas.addEventListener('pointerdown', (e) => {
    $('#mapHint').classList.add('gone');
    state.interacted = true;
    if (state.view === 'globe') canvas.setPointerCapture(e.pointerId);
    down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    lastMove = { x: e.clientX, y: e.clientY, t: performance.now() };
    state.vel = [0, 0]; state.tween = null;
  });
  canvas.addEventListener('pointerleave', () => { hover = null; state.hoverTarget = null; $('#tip').hidden = true; });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') { const rc = canvas.getBoundingClientRect(); hover = { x: e.clientX - rc.left, y: e.clientY - rc.top, cx: e.clientX, cy: e.clientY }; }
    if (!down) return;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) down.moved = true;
    if (down.moved && state.view === 'globe' && !state.trans && state.manualMorph === null) {
      if (state.followMoon) setFollowMoon(false);
      state.dragging = true; canvas.style.cursor = 'grabbing';
      const dx = e.clientX - lastMove.x, dy = e.clientY - lastMove.y, now = performance.now(), dtm = Math.max(1, now - lastMove.t);
      const k = 180 / (Math.PI * globe.R);
      const r = globe.rot;
      globe.setRotation([r[0] + dx * k, clampLat(r[1] - dy * k), 0]);
      state.vel = [dx * k / dtm * 0.6 + state.vel[0] * 0.4, -dy * k / dtm * 0.6 + state.vel[1] * 0.4];
      lastMove = { x: e.clientX, y: e.clientY, t: now };
    }
  });
  const end = (e) => {
    if (!down) return;
    const wasMoved = down.moved; const rect = canvas.getBoundingClientRect();
    if (!wasMoved) handleTap(e.clientX - rect.left, e.clientY - rect.top, e.pointerType === 'touch', e.shiftKey);
    state.dragging = false; canvas.style.cursor = state.view === 'globe' ? 'grab' : 'crosshair';
    if (performance.now() - lastMove.t > 80 || reduceMotion) state.vel = [0, 0];
    down = null;
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', () => { down = null; state.dragging = false; });
}

function drawRamp(maxR = rampMax) {
  rampMax = maxR;
  const c = $('#ramp'), g = c.getContext('2d'), img = g.createImageData(c.width, 1);
  for (let x = 0; x < c.width; x++) {
    const h = -maxR + (2 * maxR * x) / (c.width - 1), idx = Math.round(((Math.tanh(h / params.soft) + 1) / 2) * (LUT_SIZE - 1));
    const col = lutInfo.lut[idx]; img.data.set([col & 255, (col >> 8) & 255, (col >> 16) & 255, 255], x * 4);
  }
  for (let y = 0; y < c.height; y++) g.putImageData(img, 0, y);
  const lbl = maxR >= 1 && Number.isInteger(maxR) ? `${maxR} m` : `${maxR.toFixed(1)} m`;
  $('#rampMin').textContent = `\u2212${lbl}`;
  $('#rampMax').textContent = `+${lbl}`;
}

// -------------------------------------------------------------------------- hit testing & selection
let chartRange = [0, 0];
let hover = null;

function hitTest(x, y, view, isTouch) {
  if (!view || !D) return null;
  const rBody = isTouch ? 22 : 16, rAmph = isTouch ? 20 : 15;
  let best = null, bestD = Infinity;
  if (state.layers.body) {
    for (const [kind, ll] of [['moon', moonSubpoint(state.t)], ['sun', sunSubpoint(state.t)]]) {
      const p = view.project(ll[0], ll[1]);
      if (!p || !p[2]) continue;
      const d = Math.hypot(x - p[0], y - p[1]);
      if (d <= rBody && d < bestD) { bestD = d; best = { kind, lon: ll[0], lat: ll[1], x: p[0], y: p[1] }; }
    }
    if (best) return best;
  }
  if (state.layers.amph && state.crestIdx === 0) {
    for (const a of D.meta.amphidromes) {
      if (!a.major) continue;
      const p = view.project(a.lon, a.lat);
      if (!p || !p[2]) continue;
      const d = Math.hypot(x - p[0], y - p[1]);
      if (d <= rAmph && d < bestD) { bestD = d; best = { kind: 'amph', amph: a, lon: a.lon, lat: a.lat, x: p[0], y: p[1] }; }
    }
    if (best) return best;
  }
  const ll = view.invert ? view.invert(x, y) : null;
  const s = ll && sampleAt(D, ll[0], ll[1]);
  if (!s) return null;
  return { kind: 'ocean', lon: ll[0], lat: ll[1], sample: s };
}

function amphPreset(a) {
  const hemi = a.lat >= 0 ? 'northern' : 'southern';
  const sense = a.dir > 0 ? 'counter-clockwise' : 'clockwise';
  const expected = a.lat >= 0 ? 'counter-clockwise' : 'clockwise';
  const ruleText = a.against_rule
    ? `turns ${sense}, breaking the usual ${hemi}-hemisphere rule (${expected})`
    : `turns ${sense}, following the usual ${hemi}-hemisphere Coriolis rule`;
  return {
    short: `${Math.abs(a.lat).toFixed(0)}\u00b0${a.lat >= 0 ? 'N' : 'S'} amphidrome`,
    note: () => `M2 amphidromic point (${ruleText}). Near the node the lunar amplitude drops to ${(a.amp_min_m * 100).toFixed(1)} cm while the surrounding ocean rises to ${(a.ring_amp_m * 100).toFixed(0)} cm.`,
  };
}

function bodyPreset(kind) {
  return kind === 'moon'
    ? { short: 'Under the Moon', note: () => 'Sea level directly under the Moon is rarely at high tide. Friction, continents, and Earth\u2019s spin bend the wave into rotating basin systems.' }
    : { short: 'Under the Sun', note: () => 'Solar gravity drives the S2 tide (12.00 h period). Every 14.8 days the Sun aligns with or opposes the Moon to make spring and neap tides.' };
}

function handleTap(x, y, isTouch = false, shiftKey = false) {
  if (state.morph || state.manualMorph !== null) return;
  const view = state.view === 'spilhaus' ? spil : globe;
  const hit = hitTest(x, y, view, isTouch);
  if (!hit) {
    const ll = view.invert(x, y);
    if (ll) $('#pointHint').textContent = 'That is land, or too close to a coast for the model. Try a point in open water.';
    return;
  }
  $('#mapHint').classList.add('gone');
  const asB = (shiftKey || state.compareArmed) && !!state.sel;
  if (hit.kind === 'moon' || hit.kind === 'sun') {
    if (state.view === 'globe') focusOn(hit.lon, hit.lat, globe.zk);
    const s = sampleAt(D, hit.lon, hit.lat);
    if (s) {
      selectPoint(hit.lon, hit.lat, bodyPreset(hit.kind), asB);
      triggerPulse(hit.lon, hit.lat, asB);
    } else {
      $('#pointHint').textContent = hit.kind === 'moon'
        ? 'The Moon is currently over land or high latitude \u2014 notice high water rotates away from it in the oceans.'
        : 'The Sun is currently over land or high latitude \u2014 solar tide S2 still drives spring/neap cycles.';
    }
    return;
  }
  if (hit.kind === 'amph') {
    selectPoint(hit.amph.lon, hit.amph.lat, amphPreset(hit.amph), asB);
    triggerPulse(hit.amph.lon, hit.amph.lat, asB);
    return;
  }
  selectPoint(hit.lon, hit.lat, null, asB);
  triggerPulse(hit.lon, hit.lat, asB);
}

const fmtH = (h) => (Math.abs(h) < 0.1 ? `${h >= 0 ? '+' : '\u2212'}${Math.abs(h * 100).toFixed(0)} cm` : `${h >= 0 ? '+' : '\u2212'}${Math.abs(h).toFixed(1)} m`);
const fmtCoord = (lat, lon) => `${Math.abs(lat).toFixed(1)}\u00b0${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(1)}\u00b0${lon >= 0 ? 'E' : 'W'}`;

function updateTitle() {
  const sel = state.sel; if (!sel) return;
  const name = sel.preset ? sel.preset.short : 'This spot';
  if (state.selB) {
    const nameB = state.selB.preset ? state.selB.preset.short : fmtCoord(state.selB.lat, state.selB.lon);
    const hA = tideAt(sel.re, sel.im, state.t, state.mask);
    const hB = tideAt(state.selB.re, state.selB.im, state.t, state.mask);
    $('#pointTitle').textContent = `${name}: ${fmtH(hA)} vs ${nameB}: ${fmtH(hB)}`;
    return;
  }
  const nh = nextHigh(sel.re, sel.im, state.t, state.mask);
  if (!nh) { $('#pointTitle').textContent = name; return; }
  const mins = Math.round(nh.dt / 60000), hh = Math.floor(mins / 60), mm = mins % 60;
  $('#pointTitle').textContent = `${name}: next high tide in ${hh ? hh + ' h ' : ''}${mm} min, ${fmtH(nh.h)}`;
}

function setCompareArmed(on) {
  state.compareArmed = on;
  const btn = $('#compareBtn');
  btn.setAttribute('aria-pressed', String(on));
  btn.textContent = on ? 'Pick B\u2026' : 'Compare';
  updatePointHint();
}
function swapCompare() {
  if (!state.sel || !state.selB) return;
  const tmp = state.sel; state.sel = state.selB; state.selB = tmp;
  refreshPointReadouts();
}
function clearCompare() {
  state.selB = null;
  setCompareArmed(false);
  if (state.sel) refreshPointReadouts();
}
function updatePointHint() {
  if (state.compareArmed) $('#pointHint').textContent = 'Click the ocean or pick a place for comparison B\u2026';
  else if (state.selB) $('#pointHint').textContent = 'Comparing two spots. Shift+click to update B.';
  else if (state.sel) $('#pointHint').textContent = 'Tap or click elsewhere, or Shift+click to compare.';
  else $('#pointHint').textContent = 'Tap or click the ocean, or pick a place:';
}

function selectPoint(lon, lat, preset, asB = false) {
  const s = sampleAt(D, lon, lat); if (!s) return;
  const pt = { lon, lat, re: s.re, im: s.im, preset };
  if (asB && state.sel) {
    state.selB = pt;
    setCompareArmed(false);
  } else {
    state.sel = pt;
    if (asB) setCompareArmed(false);
  }
  refreshPointReadouts();
}

function refreshPointReadouts() {
  const sel = state.sel; if (!sel) return;
  $('#pointBody').hidden = false;
  updatePointHint();
  updateTitle();

  const cmpBar = $('#compareBar');
  cmpBar.hidden = !state.selB;
  if (state.selB) {
    $('#cmpNameA').textContent = sel.preset ? sel.preset.short : fmtCoord(sel.lat, sel.lon);
    $('#cmpNameB').textContent = state.selB.preset ? state.selB.preset.short : fmtCoord(state.selB.lat, state.selB.lon);
  }

  const a = CONSTITUENTS.map((_, k) => Math.hypot(sel.re[k], sel.im[k]) * 100);
  const reg = tidalRegime(a);
  const spring = 2 * (a[0] + a[1]), neap = 2 * Math.abs(a[0] - a[1]);
  if (state.selB) {
    const b = CONSTITUENTS.map((_, k) => Math.hypot(state.selB.re[k], state.selB.im[k]) * 100);
    const regB = tidalRegime(b);
    $('#pointText').textContent = `A (${fmtCoord(sel.lat, sel.lon)}): ${reg.label} \u00b7 spring ~${spring.toFixed(0)} cm. B (${fmtCoord(state.selB.lat, state.selB.lon)}): ${regB.label} \u00b7 spring ~${(2 * (b[0] + b[1])).toFixed(0)} cm.`;
    $('#pointNote').textContent = reg.desc;
  } else {
    $('#pointText').textContent = `${fmtCoord(sel.lat, sel.lon)} \u00b7 ${reg.label}. Spring range ~${spring.toFixed(0)} cm, neap ~${neap.toFixed(0)} cm.`;
    $('#pointNote').textContent = sel.preset ? sel.preset.note(a, sel) : `${reg.desc} M2 and S2 beat every 14.8 days to make spring and neap tides.`;
  }
  renderSpectrum(a);
  renderChart();
}

function renderSpectrum(ampsA) {
  const box = $('#spectrum');
  const ampsB = state.selB ? CONSTITUENTS.map((_, k) => Math.hypot(state.selB.re[k], state.selB.im[k]) * 100) : null;
  const maxAmp = Math.max(10, ...ampsA, ...(ampsB || []));
  box.innerHTML = '';
  CONSTITUENTS.forEach((c, k) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'spec-btn';
    btn.setAttribute('aria-pressed', String(state.wave === c));
    btn.title = `${CONSTITUENT_INFO[c].desc} \u2014 click to isolate`;
    const wA = Math.max(2, Math.round((ampsA[k] / maxAmp) * 100));
    const trackB = ampsB
      ? `<span class="spec-track"><span class="spec-fill b" style="width:${Math.max(2, Math.round((ampsB[k] / maxAmp) * 100))}%"></span></span>`
      : '';
    const val = ampsB ? `${ampsA[k].toFixed(0)} / ${ampsB[k].toFixed(0)} cm` : `${ampsA[k].toFixed(0)} cm`;
    btn.innerHTML = `<span class="spec-id">${c}</span><span class="spec-tracks"><span class="spec-track"><span class="spec-fill" style="width:${wA}%"></span></span>${trackB}</span><span class="spec-val num">${val}</span>`;
    btn.addEventListener('click', () => setWave(state.wave === c ? 'all' : c));
    box.appendChild(btn);
  });
}

function jumpExtremum(wantHigh) {
  if (!state.sel) return;
  const fn = wantHigh ? nextHigh : nextLow;
  const res = fn(state.sel.re, state.sel.im, state.t, state.mask);
  if (!res) {
    $('#pointHint').textContent = 'No tidal peak for the active wave at this spot.';
    return;
  }
  setPlaying(false);
  state.t += res.dt;
  lastTitle = 0;
  triggerPulse(state.sel.lon, state.sel.lat);
}

// live tooltip under the mouse: height/direction, amphidrome, or Moon/Sun
function updateTip() {
  const tip = $('#tip');
  if (!hover || state.dragging || state.zooming || state.trans || state.morph || state.manualMorph !== null) {
    state.hoverTarget = null; tip.hidden = true; return;
  }
  const view = state.view === 'spilhaus' ? spil : globe;
  const hit = hitTest(hover.x, hover.y, view, false);
  state.hoverTarget = hit && hit.kind !== 'ocean' ? hit : null;
  if (!hit) { tip.hidden = true; canvas.style.cursor = state.view === 'globe' ? 'grab' : 'default'; return; }

  if (hit.kind === 'amph') {
    const a = hit.amph;
    canvas.style.cursor = 'pointer';
    tip.textContent = `Amphidrome \u00b7 ${a.dir > 0 ? 'CCW' : 'CW'}${a.against_rule ? ' (breaks rule)' : ''} \u00b7 M2 ${(a.amp_min_m * 100).toFixed(1)} cm \u00b7 click`;
  } else if (hit.kind === 'moon') {
    canvas.style.cursor = 'pointer';
    tip.textContent = `Moon overhead \u00b7 ${springNeapState(state.t).label.split(' \u00b7 ')[0]} \u00b7 click`;
  } else if (hit.kind === 'sun') {
    canvas.style.cursor = 'pointer';
    tip.textContent = 'Sun overhead \u00b7 solar S2 tide \u00b7 click';
  } else {
    canvas.style.cursor = 'crosshair';
    const h = tideAt(hit.sample.re, hit.sample.im, state.t, state.mask);
    const h2 = tideAt(hit.sample.re, hit.sample.im, state.t + 600000, state.mask);
    tip.textContent = `${fmtH(h)} \u00b7 ${h2 > h ? 'rising' : 'falling'}`;
  }

  tip.hidden = false;
  const r = stage.getBoundingClientRect();
  const tw = tip.offsetWidth || 120, th = tip.offsetHeight || 20;
  const left = Math.max(8, Math.min(r.width - tw - 8, hover.cx - r.left + 14));
  const rawTop = hover.cy - r.top - 26;
  const top = rawTop < 8 ? Math.min(r.height - th - 8, hover.cy - r.top + 18) : rawTop;
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}

function renderChart() {
  if (!state.sel) return;
  if (!state.scrubbing) $('#chartReadout').textContent = 'Drag curve to scrub';
  const w = Math.max(200, $('#chart').clientWidth || 320);
  chartRange = drawChart(d3, $('#chart'), {
    sel: state.sel,
    selB: state.selB,
    tNow: state.t,
    width: w,
    spanDays: state.chartDays,
    mask: state.mask,
    onScrub: (t, dragging) => {
      state.scrubbing = dragging;
      if (state.playing) setPlaying(false);
      state.t = t;
      lastTitle = 0;
    },
    onHover: (info) => {
      const el = $('#chartReadout');
      if (!info) { el.textContent = 'Drag curve to scrub'; return; }
      const tStr = fmtHoverTime(new Date(info.t));
      el.textContent = info.hB !== null
        ? `${tStr} \u00b7 ${fmtH(info.hA)} / ${fmtH(info.hB)}`
        : `${tStr} \u00b7 ${fmtH(info.hA)}`;
    },
  });
}

function gotoPlace(id, silent) {
  let lon, lat, preset;
  if (id === 'fundy') {
    [lon, lat] = [-66.6, 44.3];
    preset = { short: 'Bay of Fundy', note: (a) => `The Bay of Fundy and the Gulf of Maine form a basin whose natural sloshing period is close to the 12.4 hours of the lunar tide, so it resonates and the tide piles up. Here the model, on a 0.5 degree grid, sees about ${a[0].toFixed(0)} cm of M2; inside the bay itself ranges exceed 12 m.` };
  } else if (id === 'tahiti') {
    [lon, lat] = [-149.6, -17.5];
    const near = D.meta.amphidromes.filter((p) => p.against_rule && p.lat < 0).sort((p, q) => Math.hypot(p.lon + 149.6, p.lat + 17.5) - Math.hypot(q.lon + 149.6, q.lat + 17.5))[0];
    const extra = near ? ` The model also puts an amphidromic point at ${Math.abs(near.lat).toFixed(0)}\u00b0S, ${Math.abs(near.lon).toFixed(0)}\u00b0W that turns counter-clockwise, against the usual southern-hemisphere rule.` : '';
    preset = { short: 'Tahiti', note: (a) => (Math.abs(a[1] - a[0]) < 2
      ? `Tahiti lies near an amphidromic region of the lunar tide, so M2 is only ${a[0].toFixed(0)} cm, no bigger than the Sun's S2 at ${a[1].toFixed(0)} cm. With the two equal, the tide partly keeps solar time, and the spring-neap swing is strong.`
      : a[1] > a[0]
      ? `Tahiti lies near an amphidromic region of the lunar tide: M2 is only ${a[0].toFixed(0)} cm, smaller than the Sun's S2 at ${a[1].toFixed(0)} cm. With S2 in charge, the tide keeps solar time, with high water close to noon and midnight.`
      : `Tahiti has a very small lunar tide (M2 ${a[0].toFixed(0)} cm) because it lies near an amphidromic region. S2 is ${a[1].toFixed(0)} cm here, so the Sun's tide is a large part of the signal.`) + extra };
  } else if (id === 'gulf') {
    [lon, lat] = [-90.0, 25.0];
    preset = { short: 'Gulf of Mexico', note: (a) => `Here the once-daily K1 (${a[2].toFixed(0)} cm) and O1 (${a[3].toFixed(0)} cm) waves dominate over M2 (${a[0].toFixed(0)} cm), so the Gulf gets one high and one low tide a day instead of two.` };
  } else if (id === 'channel') {
    [lon, lat] = [-2.0, 49.5];
    preset = { short: 'English Channel', note: (a) => `Funneled between France and England, M2 (${a[0].toFixed(0)} cm) and S2 (${a[1].toFixed(0)} cm) amplify dramatically. Twice-daily swings can exceed ${((2 * (a[0] + a[1])) / 100).toFixed(1)} m at springs.` };
  } else if (id === 'satlantic') {
    const c = D.meta.amphidromes.filter((p) => p.against_rule && p.lat < 0 && p.lon > -45 && p.lon < 10).sort((p, q) => Math.hypot(p.lon + 19.25, p.lat + 29.25) - Math.hypot(q.lon + 19.25, q.lat + 29.25))[0];
    lon = c ? c.lon : -19.25; lat = c ? c.lat : -29.25;
    preset = { short: 'South Atlantic anomaly', note: () => 'Normally Southern Hemisphere amphidromes turn clockwise, but basin geometry makes this South Atlantic node turn counter-clockwise while M2 nearly vanishes at the centre.' };
  } else {
    const c = D.meta.amphidromes.filter((p) => p.lon > -4 && p.lon < 12 && p.lat > 50 && p.lat < 62).sort((p, q) => Math.hypot(p.lon - 4, p.lat - 55) - Math.hypot(q.lon - 4, q.lat - 55))[0];
    lon = c ? c.lon : 4; lat = c ? c.lat : 55;
    const sense = c ? (c.dir > 0 ? 'counter-clockwise' : 'clockwise') : 'counter-clockwise';
    preset = { short: 'North Sea amphidrome', note: () => `The tidal wave enters the North Sea from the Atlantic and, bent by the Earth's rotation, circles this point ${sense} (as computed from the model's phases). At the centre the lunar tide almost vanishes, while the coasts around it have ranges of a few metres.` };
  }
  const snap = nearestOcean(D, lon, lat, 2.5); if (snap) { lon = snap[0]; lat = snap[1]; }
  const asB = !silent && state.compareArmed && !!state.sel;
  selectPoint(lon, lat, preset, asB);
  if (!silent) {
    $('#mapHint').classList.add('gone');
    triggerPulse(lon, lat, asB);
    if (state.view === 'globe' && !state.trans) focusOn(lon, lat, globe.zk);
    else if (state.view === 'spilhaus' && spil.zoom.k > 1.05) focusOn(lon, lat, spil.zoom.k);
    document.querySelector('#point').scrollIntoView?.({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}

function findNearMe() {
  if (!navigator.geolocation) {
    $('#pointHint').textContent = 'Geolocation is not available in this browser.';
    return;
  }
  const btn = $('#nearMeBtn');
  btn.textContent = 'Locating\u2026';
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      btn.textContent = 'Near me';
      const { longitude: lon, latitude: lat } = pos.coords;
      const snap = nearestOcean(D, lon, lat, 20);
      if (!snap) {
        $('#pointHint').textContent = 'No open-ocean grid cell found near your location.';
        return;
      }
      const asB = state.compareArmed && !!state.sel;
      selectPoint(snap[0], snap[1], {
        short: 'Nearest coast',
        note: () => 'Closest ocean cell in the 0.5\u00b0 model to your location. Narrow bays and estuaries can amplify ranges further.',
      }, asB);
      focusOn(snap[0], snap[1], state.view === 'spilhaus' ? 2.4 : globe.zk);
      triggerPulse(snap[0], snap[1], asB);
    },
    () => {
      btn.textContent = 'Near me';
      $('#pointHint').textContent = 'Location permission was declined or unavailable.';
    },
    { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
  );
}

window.__tides = {
  get morph() { return morph; },
  freezeMorph(k) {
    if (!state.intro) startIntro(false);
    state.intro.phase = 'manual';
    state.morph = { t0: performance.now() - k * 1e9, dur: 1e9, rot0: globe.rot.slice(), dts: [] };
    setCaption('Unfolding the Earth around its oceans: this map cuts through the continents instead of the seas, so all the oceans join into one.');
    $('#unfoldBtn').hidden = true;
  },
  state, get D() { return D; }, setView, setSpeed, selectPoint, gotoPlace, setWave, setFollowMoon, focusOn,
};
boot();
