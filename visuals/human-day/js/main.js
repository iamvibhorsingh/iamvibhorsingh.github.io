import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import * as topojson from "https://cdn.jsdelivr.net/npm/topojson-client@3/+esm";
import { loadData, RING_BINS } from "./data.js";
import { sunPosition } from "./solar.js";
import { classifySun, classifyClock, SUN_LABELS, CLOCK_LABELS } from "./classify.js";
import { zoneOffsets } from "./tz.js";
import { createRenderer } from "./globe.js";
import { PHASE_RGB } from "./palette.js";

const $ = (id) => document.getElementById(id);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DAY = 86400000;

const S = {
  lon0: 0, lat0: 46, zoom: 1, sun: sunPosition(Date.now()), time: 0, fade: 0, reduced,
  P: null, out: null, ringShare: null, mode: "sun",
};
let ringTarget = null;
const counts = new Float64Array(5), ring = new Float64Array(RING_BINS * 5);
const shown = new Float64Array(5); // smoothed counts for the readout
let offsets = null, offsetsAt = -Infinity;

// time model
const T = { live: true, playing: false, minute: 0, dayIdx: 0, baseMs: 0 };
function setBaseFromNow() {
  const now = new Date();
  const y = now.getUTCFullYear();
  let base = Date.UTC(y, 5, 21);
  if (now.getTime() < base) base = Date.UTC(y - 1, 5, 21);
  T.baseMs = base;
  const mid = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  T.dayIdx = Math.min(364, Math.round((mid - base) / DAY));
}
setBaseFromNow();
const instant = () => (T.live ? Date.now() : T.baseMs + T.dayIdx * DAY + T.minute * 60000);

// ---------- formatting ----------
const fmtInt = d3.format(",d");
function human(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + " billion";
  if (n >= 1e6) return (n / 1e6 >= 100 ? Math.round(n / 1e6) : (n / 1e6).toFixed(1)) + " million";
  if (n >= 1e3) return Math.round(n / 1e3) + " thousand";
  return Math.round(n) + "";
}
const dateFmt = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const pad = (n) => String(n).padStart(2, "0");

// ---------- classification ----------
let lastClassMs = -Infinity, lastClassWall = 0;
function reclassify(ms) {
  if (!S.P) return;
  const sun = sunPosition(ms);
  if (S.mode === "sun") classifySun(S.P, sun, S.out, counts, ring);
  else {
    if (!offsets || Math.abs(ms - offsetsAt) > 20 * 60000) {
      offsets = zoneOffsets(S.P.zones, ms, offsets); offsetsAt = ms;
    }
    classifyClock(S.P, sun.utcMin, offsets, S.out, counts, ring);
  }
  // ring shares per longitude bin; empty bins borrow from the nearest populated bin
  const bt = S.P.binTotal;
  for (let b = 0; b < RING_BINS; b++) {
    if (bt[b] > 0) for (let k = 0; k < 5; k++) ringTarget[b * 5 + k] = ring[b * 5 + k] / bt[b];
  }
  for (let b = 0; b < RING_BINS; b++) {
    if (bt[b] > 0) continue;
    let d = 1, src = -1;
    while (src < 0 && d < RING_BINS) {
      const a = (b + d) % RING_BINS, c = (b - d + RING_BINS) % RING_BINS;
      if (bt[a] > 0) src = a; else if (bt[c] > 0) src = c; else d++;
    }
    for (let k = 0; k < 5; k++) ringTarget[b * 5 + k] = src >= 0 ? ringTarget[src * 5 + k] : (k === 0 ? 1 : 0);
  }
  lastClassMs = ms; lastClassWall = performance.now();
}

// ---------- DOM readout ----------
const rowsEl = $("phaseRows");
const rowEls = [];
function buildRows() {
  rowsEl.innerHTML = "";
  for (let k = 0; k < 5; k++) {
    const tr = document.createElement("tr");
    const c = PHASE_RGB[k];
    tr.innerHTML = `<td class="l"><span class="sw" style="background:rgb(${c})"></span><span class="lab"></span></td><td class="n"></td><td class="p"></td>`;
    rowsEl.appendChild(tr);
    rowEls.push({ lab: tr.querySelector(".lab"), n: tr.children[1], p: tr.children[2] });
  }
}
buildRows();

function renderLabels() {
  const labs = S.mode === "sun" ? SUN_LABELS : CLOCK_LABELS;
  labs.forEach((t, k) => (rowEls[k].lab.textContent = t));
  const note = $("modeNote");
  note.hidden = S.mode === "sun";
  note.textContent = "Estimate: asleep means 23:00 to 07:00 on the local clock, using each place's time zone. Not measured.";
}
renderLabels();

let lastText = 0;
function renderReadout(dt, force) {
  const total = S.P ? S.P.total : 0;
  if (!total) return;
  const k = force || reduced ? 1 : 1 - Math.exp(-dt * 6);
  for (let i = 0; i < 5; i++) {
    shown[i] += (counts[i] - shown[i]) * k;
    rowEls[i].n.textContent = fmtInt(Math.round(shown[i]));
    rowEls[i].p.textContent = (100 * shown[i] / total).toFixed(1) + "%";
  }
  const now = performance.now();
  if (force || now - lastText > 500) {
    lastText = now;
    const t = human(total);
    if (S.mode === "sun") {
      $("standfirst").innerHTML =
        `<strong>${human(counts[0])}</strong> of ${t} people are in darkness right now. ` +
        `<strong>${human(counts[1])}</strong> are seeing dawn or sunrise and <strong>${human(counts[4])}</strong> are seeing dusk or sunset; ` +
        `<strong>${human(counts[3])}</strong> are near solar noon.`;
    } else {
      $("standfirst").innerHTML =
        `About <strong>${human(counts[0])}</strong> of ${t} people are asleep right now, by local clock time. ` +
        `<strong>${human(counts[3])}</strong> are around midday and <strong>${human(counts[4])}</strong> in the evening.`;
    }
  }
}

function renderClock(ms) {
  const d = new Date(ms);
  const hh = pad(d.getUTCHours()), mm = pad(d.getUTCMinutes()), ss = pad(d.getUTCSeconds());
  $("clockLine").textContent = `${T.live ? "Live" : "Replay"} · ${dateFmt.format(d)} · ${hh}:${mm}:${ss} UTC`;
  $("tOut").textContent = `${hh}:${mm} UTC`;
  $("dOut").textContent = shortDate.format(d);
}

// ---------- scrubber sparkline ----------
let sparkToken = 0;
function drawSpark() {
  if (!S.P) return;
  const token = ++sparkToken;
  const dayStart = Math.floor(instant() / DAY) * DAY;
  const out = { phase: new Uint8Array(S.P.n), cidx: new Uint16Array(S.P.n) };
  const c = new Float64Array(5), r = new Float64Array(RING_BINS * 5);
  const vals = [];
  const N = 96;
  let s = 0;
  const off = S.mode === "clock" ? zoneOffsets(S.P.zones, dayStart + DAY / 2) : null;
  function step() {
    if (token !== sparkToken) return;
    for (let q = 0; q < 6 && s <= N; q++, s++) {
      const ms = dayStart + (s * DAY) / N;
      if (S.mode === "sun") classifySun(S.P, sunPosition(ms), out, c, r);
      else classifyClock(S.P, (s * 1440) / N % 1440, off, out, c, r);
      vals.push(c[0] / S.P.total);
    }
    if (s <= N) setTimeout(step, 0); else paintSpark(vals);
  }
  step();
}
function paintSpark(vals) {
  const svg = d3.select("#spark");
  const w = 1000, h = 100;
  svg.attr("viewBox", `0 0 ${w} ${h}`);
  const x = d3.scaleLinear([0, vals.length - 1], [0, w]);
  const y = d3.scaleLinear([0, 1], [h, 0]);
  const area = d3.area().x((d, i) => x(i)).y0(h).y1((d) => y(d)).curve(d3.curveBasis);
  let p = svg.selectAll("path").data([vals]);
  p = p.enter().append("path").merge(p);
  p.attr("d", area);
}

// ---------- interaction ----------
const canvas = $("globe");
const stage = $("stage");
let autoRotate = !reduced;
let vel = 0, velLat = 0;
function interacted() {
  autoRotate = false;
  $("hint").classList.add("gone");
}
const pts = new Map();
let pinch0 = 0, zoom0 = 1;
canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  vel = velLat = 0;
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); zoom0 = S.zoom; }
  interacted();
});
canvas.addEventListener("pointermove", (e) => {
  const p = pts.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (pts.size === 1) {
    const kx = 57.3 / Rpx() * 0.9 / Math.max(0.4, Math.cos(S.lat0 * Math.PI / 180));
    const ky = 57.3 / Rpx() * 0.9;
    S.lon0 -= dx * kx; S.lat0 += dy * ky;
    vel = -dx * kx * 60; velLat = dy * ky * 60;
    clampView();
  } else if (pts.size === 2) {
    const [a, b] = [...pts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch0 > 0) S.zoom = Math.min(3, Math.max(0.75, (zoom0 * d) / pinch0));
  }
});
const up = (e) => { pts.delete(e.pointerId); };
canvas.addEventListener("pointerup", up);
canvas.addEventListener("pointercancel", up);
canvas.addEventListener("wheel", (e) => {
  e.preventDefault(); interacted();
  S.zoom = Math.min(3, Math.max(0.75, S.zoom * Math.exp(-e.deltaY * 0.0015)));
}, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const k = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] }[e.key];
  if (k) { e.preventDefault(); interacted(); S.lon0 += k[0]; S.lat0 += k[1]; clampView(); }
  else if (e.key === "+" || e.key === "=") { S.zoom = Math.min(3, S.zoom * 1.12); interacted(); }
  else if (e.key === "-") { S.zoom = Math.max(0.75, S.zoom / 1.12); interacted(); }
});
function clampView() {
  S.lat0 = Math.min(90, Math.max(8, S.lat0));
  S.lon0 = ((((S.lon0 + 180) % 360) + 360) % 360) - 180;
}
let Rcss = 200;
const Rpx = () => Rcss;

// controls
document.querySelectorAll("[data-mode]").forEach((b) =>
  b.addEventListener("click", () => {
    S.mode = b.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderLabels();
    reclassify(instant());
    renderReadout(0, true);
    drawSpark();
  })
);
function leaveLive() {
  if (!T.live) return;
  const d = new Date();
  T.live = false;
  T.minute = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
  setBaseFromNow();
}
$("tRange").addEventListener("input", (e) => {
  interacted(); leaveLive(); T.playing = false; $("play").textContent = "Play the day";
  T.minute = +e.target.value;
});
$("dRange").addEventListener("input", (e) => {
  interacted(); leaveLive(); T.dayIdx = +e.target.value;
});
$("dRange").addEventListener("change", drawSpark);
$("play").addEventListener("click", () => {
  interacted(); leaveLive(); T.playing = !T.playing;
  $("play").textContent = T.playing ? "Pause" : "Play the day";
});
$("now").addEventListener("click", () => {
  T.live = true; T.playing = false; $("play").textContent = "Play the day";
  setBaseFromNow(); drawSpark();
});
$("aboutBtn").addEventListener("click", () => $("about").showModal());
$("about").addEventListener("click", (e) => { if (e.target === $("about")) $("about").close(); });

// ---------- boot ----------
let renderer;
function sizeStage() {
  const r = stage.getBoundingClientRect();
  const w = Math.max(200, Math.floor(r.width)), h = Math.max(200, Math.floor(r.height));
  renderer.resize(w, h, window.devicePixelRatio || 1);
  Rcss = (Math.min(w, h) / 2 / 1.225) * S.zoom;
}
async function boot() {
  const landP = fetch("data/land-110m.json").then((r) => r.json());
  const topo = await landP;
  const land = topojson.feature(topo, topo.objects.land);
  renderer = createRenderer(canvas, land);
  sizeStage();
  new ResizeObserver(sizeStage).observe(stage);
  requestAnimationFrame(frame);

  const P = await loadData("data/");
  S.P = P;
  S.out = { phase: new Uint8Array(P.n), cidx: new Uint16Array(P.n) };
  S.ringShare = new Float32Array(RING_BINS * 5);
  ringTarget = new Float32Array(RING_BINS * 5);
  reclassify(instant());
  // open on the people currently crossing sunrise: population-weighted circular mean longitude
  { let sx = 0, sy = 0;
    for (let i = 0; i < P.n; i++) if (S.out.phase[i] === 1) { sx += P.cosLon[i] * P.pop[i]; sy += P.sinLon[i] * P.pop[i]; }
    if (sx || sy) S.lon0 = Math.atan2(sy, sx) * 180 / Math.PI + 30; // dawn sits left of centre, ring wedge points at it
    S.lat0 = 24; }
  S.ringShare.set(ringTarget);
  shown.set(counts);
  $("aboutTotal").textContent = fmtInt(Math.round(P.total));
  renderLabels(); renderReadout(0, true);
  setTimeout(drawSpark, 300);
  window.humanDay = { S, T, counts, P };
  if (location.hash === '#prof') S.prof = {};
}

let last = performance.now(), lastClk = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now; S.time += dt;
  if (autoRotate) S.lon0 -= 2.4 * dt;
  if (Math.abs(vel) > 0.05 || Math.abs(velLat) > 0.05) {
    if (!pts.size) { S.lon0 += vel * dt; S.lat0 += velLat * dt; const f = Math.exp(-dt * 3.2); vel *= f; velLat *= f; clampView(); }
  }
  if (T.playing) { T.minute += dt * 24; if (T.minute >= 1440) { T.minute -= 1440; T.dayIdx = (T.dayIdx + 1) % 365; } }
  const ms = instant();
  S.sun = sunPosition(ms);
  if (T.live) {
    const d = new Date(ms);
    T.minute = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
  }
  if (S.P) {
    const need = T.live ? now - lastClassWall > 1000 : Math.abs(ms - lastClassMs) > 20000;
    if (need) reclassify(ms);
    const k = reduced ? 1 : 1 - Math.exp(-dt * 7);
    const a = S.ringShare, b = ringTarget;
    for (let i = 0; i < a.length; i++) a[i] += (b[i] - a[i]) * k;
    S.fade = Math.min(1, S.fade + dt / 1.6);
    renderReadout(dt, false);
  }
  // keep sliders in step
  $("tRange").value = Math.floor(T.minute) % 1440;
  $("dRange").value = T.dayIdx;
  if (now - lastClk > 200) { lastClk = now; renderClock(ms); }
  const g = renderer.draw(S);
  Rcss = g.R;
  requestAnimationFrame(frame);
}
setTimeout(() => $("hint").classList.add("gone"), 4000);
boot();
