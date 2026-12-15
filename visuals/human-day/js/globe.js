// Canvas renderer: globe, population lights, terminators, atmosphere and the longitude ring.
import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";
import { buildLUT, PHASE_RGB, rgba } from "./palette.js";
import { RING_BINS } from "./data.js";

const D = Math.PI / 180;
const GOLD = [255, 190, 74];
const CRIMSON = [255, 48, 88];
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const RING = { base: 1.12, max: 0.1, label: 1.31, extent: 1.225 };

export function createRenderer(canvas, landFeature) {
  const ctx = canvas.getContext("2d", { alpha: false });
  const lut = buildLUT();
  const proj = d3.geoOrthographic().clipAngle(90).precision(0.4);
  const path = d3.geoPath(proj, ctx);
  const graticule = d3.geoGraticule10();
  const sphere = { type: "Sphere" };

  // offscreen buffers
  const mk = () => document.createElement("canvas");
  const pop = mk(), popCtx = pop.getContext("2d");
  const b1 = mk(), b2 = mk(), b3 = mk();
  const bc = [b1, b2, b3].map((c) => c.getContext("2d"));
  let popImg = null, acc = null;
  const TONE = new Uint8ClampedArray(4096);
  for (let i = 0; i < 4096; i++) TONE[i] = 255 * (1 - Math.exp(-i / 210));
  let stars = null;
  let W = 0, H = 0, dpr = 1, bufScale = 1;

  const ringRows = Array.from({ length: RING_BINS }, () => [0, 0, 0, 0, 0]);
  const ringArea = d3.areaRadial().curve(d3.curveCatmullRomClosed.alpha(0.5)).context(ctx);

  function resize(w, h, devicePixelRatio) {
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2.5);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    stars = makeStars(w, h);
  }

  function makeStars(w, h) {
    const c = mk(); c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    const g = c.getContext("2d"); g.scale(dpr, dpr);
    let s = 1234567;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const count = Math.round((w * h) / 4200);
    for (let i = 0; i < count; i++) {
      const a = 0.08 + rnd() * rnd() * 0.5, r = 0.35 + rnd() * 0.65;
      g.fillStyle = `rgba(${200 + (rnd() * 55) | 0},${210 + (rnd() * 45) | 0},255,${a})`;
      g.beginPath(); g.arc(rnd() * w, rnd() * h, r, 0, 6.2832); g.fill();
    }
    return c;
  }

  function circleGeom(sun, radius) {
    return d3.geoCircle().center([sun.lon, sun.lat]).radius(radius).precision(2)();
  }

  // Split a sun-elevation circle into its dawn (west of the sun) and dusk (east) arcs.
  function terminatorArcs(sun, elevation) {
    const ring = circleGeom(sun, 90 - elevation).coordinates[0];
    const dawn = [], dusk = [];
    let cur = [], kind = null;
    for (const pt of ring) {
      let h = pt[0] - sun.lon; h = ((((h + 180) % 360) + 360) % 360) - 180;
      const k = h < 0 ? "dawn" : "dusk";
      if (kind === null) kind = k;
      if (k !== kind) {
        cur.push(pt);
        (kind === "dawn" ? dawn : dusk).push(cur);
        cur = [pt]; kind = k;
      } else cur.push(pt);
    }
    if (cur.length > 1) (kind === "dawn" ? dawn : dusk).push(cur);
    return { dawn, dusk };
  }

  function drawPopulation(S, cx, cy, R, fade) {
    const { P, out } = S;
    const rb = Math.round(R * dpr * bufScale);
    const size = 2 * rb + 8, c = rb + 4;
    if (pop.width !== size) { pop.width = size; pop.height = size; popImg = null; }
    if (!popImg) { popImg = popCtx.createImageData(size, size); acc = new Float32Array(size * size * 4); }
    const data = acc;
    data.fill(0);
    const lat0 = S.lat0 * D, lon0 = S.lon0 * D;
    const sl0 = Math.sin(lat0), cl0 = Math.cos(lat0), sL = Math.sin(lon0), cL = Math.cos(lon0);
    const { n, sinLat, cosLat, sinLon, cosLon, bright, size: sz } = P;
    const cidx = out.cidx;
    // density gain: more lights per pixel on small globes -> keep headroom
    const gain = fade * Math.min(1.25, Math.max(0.5, 1.15 * Math.pow(R / 320, 1.1)));
    const big = 0;
    for (let i = 0; i < n; i++) {
      const cosd = cosLon[i] * cL + sinLon[i] * sL;
      const cosc = sl0 * sinLat[i] + cl0 * cosLat[i] * cosd;
      if (cosc <= 0.015) continue;
      const sind = sinLon[i] * cL - cosLon[i] * sL;
      const xf = c + rb * cosLat[i] * sind - 0.5;
      const yf = c - rb * (cl0 * sinLat[i] - sl0 * cosLat[i] * cosd) - 0.5;
      const x = xf | 0, y = yf | 0, fx = xf - x, fy = yf - y;
      let f = cosc * 2.6; if (f > 1) f = 1;
      const v = bright[i] * f * gain * (1 + 0.6 * (sz[i] - 1)) * 255;
      const k = 3 * cidx[i];
      const r = (lut[k] * v) / 255, g = (lut[k + 1] * v) / 255, b = (lut[k + 2] * v) / 255;
      const o = (y * size + x) * 4, o2 = o + size * 4;
      const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      data[o] += r * w00; data[o + 1] += g * w00; data[o + 2] += b * w00;
      data[o + 4] += r * w10; data[o + 5] += g * w10; data[o + 6] += b * w10;
      data[o2] += r * w01; data[o2 + 1] += g * w01; data[o2 + 2] += b * w01;
      data[o2 + 4] += r * w11; data[o2 + 5] += g * w11; data[o2 + 6] += b * w11;
    }
    const px = popImg.data;
    for (let o = 0, m = size * size * 4; o < m; o += 4) {
      let a = data[o], b2 = data[o + 1], c2 = data[o + 2];
      px[o] = TONE[a > 4095 ? 4095 : a | 0]; px[o + 1] = TONE[b2 > 4095 ? 4095 : b2 | 0];
      px[o + 2] = TONE[c2 > 4095 ? 4095 : c2 | 0]; px[o + 3] = 255;
    }
    popCtx.putImageData(popImg, 0, 0);
    const ox = cx - c / (dpr * bufScale), oy = cy - c / (dpr * bufScale);
    const dw = size / (dpr * bufScale);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(pop, ox, oy, dw, dw);
    // bloom chain
    let src = pop, sw = size;
    const levels = [[b1, bc[0], 0.5, 0.9], [b2, bc[1], 0.5, 0.0], [b3, bc[2], 0.5, 0.0]];
    const alphas = [0, 0.7, 0.6];
    for (let l = 0; l < 3; l++) {
      const dst = levels[l][0], dctx = levels[l][1];
      sw = Math.max(8, Math.round(sw / 2.2));
      dst.width = sw; dst.height = sw;
      dctx.imageSmoothingEnabled = true;
      dctx.globalCompositeOperation = "copy";
      dctx.drawImage(src, 0, 0, sw, sw);
      src = dst;
      if (l > 0) { ctx.globalAlpha = alphas[l]; ctx.drawImage(dst, ox, oy, dw, dw); }
    }
    ctx.restore();
  }

  const smooth01 = (t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
  const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  // Twilight: light falls off smoothly from -18 deg (astronomical) to +10 deg of sun elevation, peaking just
  // above the horizon, warm at the peak and desaturating towards both sides. Rendered per pixel from the
  // sun elevation (analytic inverse of the orthographic projection), so there is no edge anywhere.
  const TW = {
    dawn: [[88, 78, 150], [255, 132, 44], [255, 208, 160]],
    dusk: [[96, 66, 150], [255, 48, 104], [255, 172, 164]],
  };
  const PEAK = 1.8, TW_PEAK_A = 0.3, DAY_RGB = [96, 146, 214];
  const SMIN = -0.32, SMAX = 1, TLN = 2048;
  const twLUT = { dawn: new Float32Array(TLN * 3), dusk: new Float32Array(TLN * 3) };
  for (const key of ["dawn", "dusk"]) {
    const [night, peak, day] = TW[key];
    for (let i = 0; i < TLN; i++) {
      const s = SMIN + ((SMAX - SMIN) * i) / (TLN - 1);
      const e = Math.asin(Math.min(1, s)) / D;
      const w = e < -18 || e > 10 ? 0 : e < PEAK ? smooth01((e + 18) / (18 + PEAK)) : 1 - smooth01((e - PEAK) / (10 - PEAK));
      const col = e < PEAK ? mixc(night, peak, Math.pow(w, 0.8)) : mixc(day, peak, Math.pow(w, 0.8));
      const a = TW_PEAK_A * Math.pow(w, 1.4);
      const dayA = 0.3 * Math.pow(smooth01((e + 4) / 60), 0.8);
      for (let c = 0; c < 3; c++) twLUT[key][i * 3 + c] = col[c] * a + DAY_RGB[c] * dayA;
    }
  }
  const twCanvas = mk(), twCtx = twCanvas.getContext("2d");
  let twImg = null;
  function drawTwilight(S, cx, cy, R) {
    const k = 0.5, Rs = Math.max(40, Math.round(R * k)), n = 2 * Rs;
    if (twCanvas.width !== n) { twCanvas.width = n; twCanvas.height = n; twImg = twCtx.createImageData(n, n); }
    const px = twImg.data, sun = S.sun;
    const lat0 = S.lat0 * D, cph = Math.cos(lat0), sph = Math.sin(lat0);
    const sd = Math.sin(sun.lat * D), cd = Math.cos(sun.lat * D);
    const eps = (S.lon0 - sun.lon) * D, ce = Math.cos(eps), se = Math.sin(eps);
    const sc = (TLN - 1) / (SMAX - SMIN);
    for (let j = 0; j < n; j++) {
      const v = -((j + 0.5) - Rs) / Rs;
      for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) - Rs) / Rs, o = (j * n + i) * 4, r2 = u * u + v * v;
        if (r2 >= 1) { px[o + 3] = 0; continue; }
        const z = Math.sqrt(1 - r2);
        const b = cph * z - sph * v, sPhi = cph * v + sph * z;
        const sinEl = sPhi * sd + cd * (b * ce - u * se);
        const sinH = u * ce + b * se; // > 0 afternoon (dusk side)
        let idx = ((sinEl - SMIN) * sc) | 0;
        idx = idx < 0 ? 0 : idx > TLN - 1 ? TLN - 1 : idx;
        const L = sinH < 0 ? twLUT.dawn : twLUT.dusk;
        px[o] = L[idx * 3]; px[o + 1] = L[idx * 3 + 1]; px[o + 2] = L[idx * 3 + 2]; px[o + 3] = 255;
      }
    }
    twCtx.putImageData(twImg, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
    ctx.drawImage(twCanvas, cx - R, cy - R, 2 * R, 2 * R);
    ctx.restore();
  }
  function drawTerminators(S, cx, cy, R) {
    // a faint 1px hint of the exact horizon line (<= 15% opacity)
    ctx.save();
    ctx.beginPath(); path(sphere); ctx.clip();
    ctx.globalCompositeOperation = "lighter";
    const edge = terminatorArcs(S.sun, -0.833);
    for (const [segs, col] of [[edge.dawn, [255, 214, 150]], [edge.dusk, [255, 130, 160]]]) {
      if (!segs.length) continue;
      ctx.beginPath(); path({ type: "MultiLineString", coordinates: segs });
      ctx.lineWidth = 1; ctx.strokeStyle = rgba(col, 0.12); ctx.stroke();
    }
    ctx.restore();
  }

  const smoothShares = new Float64Array(RING_BINS * 5);
  function drawRing(S, cx, cy, R) {
    const { P } = S;
    const rB = RING.base * R, Hmax = RING.max * R;
    const breathe = S.reduced ? 0 : 0.03 * Math.sin(S.time * 0.9);
    // smooth the shares along longitude so the stream is a river, not a bar chart
    const sh = S.ringShare;
    for (let b = 0; b < RING_BINS; b++) {
      for (let k = 0; k < 5; k++) {
        let a = 0;
        for (let j = -2; j <= 2; j++) a += sh[((b + j + RING_BINS) % RING_BINS) * 5 + k] * (3 - Math.abs(j));
        smoothShares[b * 5 + k] = a / 9;
      }
      const th = Hmax * (0.035 + 0.965 * (P.binSmooth[b] / P.maxBin)) * (1 + breathe);
      let tot = 0;
      for (let k = 0; k < 5; k++) tot += smoothShares[b * 5 + k];
      for (let k = 0; k < 5; k++) ringRows[b][k] = (smoothShares[b * 5 + k] / (tot || 1)) * th;
    }
    const series = d3.stack().keys([0, 1, 2, 3, 4])(ringRows);
    // Ring angle of a longitude = screen direction (from the globe centre) of that meridian, sampled at
    // latitude psi = 0.6 x camera latitude. The sampled parallel is an ellipse containing the centre,
    // so the angle is continuous and monotonic over the full circle, far-side meridians included.
    const lat0r = S.lat0 * D, psi = 0.6 * lat0r;
    const cps = Math.cos(psi), sps = Math.sin(psi), cph = Math.cos(lat0r), sph = Math.sin(lat0r);
    const dirOf = (lon) => {
      const dl = (lon - S.lon0) * D;
      return [cps * Math.sin(dl), cph * sps - sph * cps * Math.cos(dl)]; // [x right, y up]
    };
    const ang = (b) => { const [x, yu] = dirOf(-180 + (b + 0.5) * (360 / RING_BINS)); return Math.atan2(x, yu); };
    const pos = (lon, r) => { const [x, yu] = dirOf(lon); const m = Math.hypot(x, yu) || 1; return [(r * x) / m, (-r * yu) / m]; };
    ctx.save();
    ctx.translate(cx, cy);
    // clean baseline and a dotted reference arc (a round number of people per 3 degrees of longitude)
    const nice = [5e6, 1e7, 2e7, 5e7, 1e8, 2e8];
    let ref = nice[0];
    for (const v of nice) if (v <= P.maxBin * 0.7) ref = v;
    const rRef = rB + Hmax * (0.035 + 0.965 * (ref / P.maxBin));
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,0.38)";
    ctx.beginPath(); ctx.arc(0, 0, rB, 0, 6.2832); ctx.stroke();
    ctx.setLineDash([1.5, 4]); ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath(); ctx.arc(0, 0, rRef, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
    ringArea.angle((d, i) => ang(i));
    ringArea.innerRadius((d) => rB + d[0]).outerRadius((d) => rB + d[1]);
    for (let k = 0; k < 5; k++) {
      ctx.beginPath(); ringArea(series[k]);
      ctx.fillStyle = rgba(PHASE_RGB[k], 1); ctx.fill();
    }
    // solar-hour ticks (inside the gap) and labels (outside), anchored to the sun
    const sunLon = S.sun.lon;
    for (let h = 0; h < 24; h++) {
      const lon = sunLon + 15 * (h - 12), major = h % 6 === 0;
      const [x1, y1] = pos(lon, rB - 4), [x2, y2] = pos(lon, rB - 4 - (major ? 3 : 4));
      ctx.strokeStyle = major ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    const fs = Math.max(9, Math.min(12.5, R * 0.05));
    ctx.font = `500 ${fs}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    for (const [h, txt] of [[12, "12"], [18, "18"], [0, "00"], [6, "06"]]) {
      const [x, y] = pos(sunLon + 15 * (h - 12), rB * 0.935);
      ctx.lineWidth = 3; ctx.strokeStyle = "#04060a"; ctx.strokeText(txt, x, y);
      ctx.fillStyle = h === 12 ? "rgba(255,244,214,0.95)" : "rgba(185,192,208,0.85)";
      ctx.fillText(txt, x, y);
    }
    // crisp sun marker on the ring at the subsolar longitude
    const [sx, sy] = pos(sunLon, rB);
    ctx.fillStyle = "#fff"; ctx.strokeStyle = "#04060a"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 4, 0, 6.2832); ctx.stroke(); ctx.fill();
    ctx.restore();
  }

  function draw(S) {
    const prof = S.prof, tn = () => performance.now();
    let t0 = tn();
    const mark = (k) => { if (prof) { const t = tn(); prof[k] = (prof[k] || 0) * 0.9 + (t - t0) * 0.1; t0 = t; } };
    const w = W, h = H;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ctx.fillStyle = "#04060a"; ctx.fillRect(0, 0, w, h);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (stars) ctx.drawImage(stars, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const R = (Math.min(w, h) / 2 / RING.extent) * S.zoom;
    const cx = w / 2, cy = h / 2;
    bufScale = 1;
    proj.scale(R).translate([cx, cy]).rotate([-S.lon0, -S.lat0]);
    const sun = S.sun;

    // atmosphere (outside the limb)
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    let g = ctx.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.2);
    g.addColorStop(0, "rgba(120,176,255,0.55)");
    g.addColorStop(0.1, "rgba(80,130,255,0.26)");
    g.addColorStop(0.4, "rgba(50,80,220,0.08)");
    g.addColorStop(1, "rgba(20,30,120,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, 6.2832); ctx.fill();
    // sunward limb: warm
    ctx.restore();

    mark('bg+atmo');
    // sphere body
    g = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R);
    g.addColorStop(0, "#070d1c"); g.addColorStop(1, "#020409");
    ctx.fillStyle = g; ctx.beginPath(); path(sphere); ctx.fill();

    drawTwilight(S, cx, cy, R);

    // graticule + land
    ctx.beginPath(); path(graticule);
    ctx.strokeStyle = "rgba(130,160,230,0.025)"; ctx.lineWidth = 0.5; ctx.stroke();
    if (landFeature) {
      const lp = new Path2D();
      d3.geoPath(proj, lp)(landFeature);
      ctx.fillStyle = "rgba(120,150,210,0.05)"; ctx.fill(lp);
      ctx.strokeStyle = "rgba(150,180,240,0.22)"; ctx.lineWidth = 0.6; ctx.stroke(lp);
      ctx.save();
      ctx.beginPath(); path(circleGeom(sun, 91));
      ctx.clip();
      ctx.fillStyle = "rgba(255,236,196,0.06)"; ctx.fill(lp);
      ctx.strokeStyle = "rgba(255,240,210,0.34)"; ctx.lineWidth = 0.7; ctx.stroke(lp);
      ctx.restore();
    }
    mark('land');
    // population lights
    if (S.P && S.fade > 0.01) drawPopulation(S, cx, cy, R, S.fade);

    mark('pop');
    drawTerminators(S, cx, cy, R);
    mark('term');

    // limb darkening + rim light
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    g = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R);
    g.addColorStop(0, "rgba(90,140,255,0)"); g.addColorStop(0.8, "rgba(90,140,255,0.05)");
    g.addColorStop(1, "rgba(150,200,255,0.26)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill();
    ctx.lineWidth = 1.1; ctx.strokeStyle = "rgba(170,205,255,0.5)";
    ctx.beginPath(); ctx.arc(cx, cy, R - 0.4, 0, 6.2832); ctx.stroke();
    ctx.restore();

    mark('limb');
    if (S.P && S.ringShare) drawRing(S, cx, cy, R);
    mark('ring');
    return { R, cx, cy };
  }

  return { resize, draw };
}
