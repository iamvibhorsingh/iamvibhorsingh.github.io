// Colour tables. Colour lives only in the data: night = electric blue, sunrise = gold,
// day = pale blue-white, solar noon = white-hot, sunset = crimson.
import { SUN_LUT_N, SIN_MAX, NOON_BASE, CLOCK_BASE } from "./classify.js";

export const PHASE_RGB = [
  [255, 204, 138], // 0 darkness / asleep: warm city lights
  [255, 122, 38], // 1 around sunrise / morning: orange
  [176, 150, 120], // 2 daylight / daytime: muted sand
  [255, 246, 224], // 3 solar noon / midday: white-hot
  [255, 48, 100], // 4 around sunset / evening: crimson
];

const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
const smooth = (t) => t * t * (3 - 2 * t);

// Keyframes in sun elevation (deg) for each side of the sun
const DAWN = [
  [-24, [255, 196, 120]], [-8, [255, 196, 124]], [-4, [255, 160, 84]], [-1, [255, 122, 38]],
  [1, [255, 136, 50]], [4, [255, 178, 96]], [7, [214, 164, 118]], [14, [150, 126, 100]], [24, [128, 108, 88]],
];
const DUSK = [
  [-24, [255, 196, 120]], [-8, [255, 190, 124]], [-4, [255, 120, 104]], [-1, [255, 48, 100]],
  [1, [255, 58, 92]], [4, [255, 100, 92]], [7, [224, 140, 120]], [14, [150, 126, 100]], [24, [128, 108, 88]],
];

function sample(keys, e) {
  if (e <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (e <= keys[i][0]) {
      const [e0, c0] = keys[i - 1], [e1, c1] = keys[i];
      return mix(c0, c1, smooth((e - e0) / (e1 - e0)));
    }
  }
  return keys[keys.length - 1][1];
}

const CLOCK = [
  [0, [255, 200, 128]], [6.98, [255, 190, 118]], [7.0, [255, 122, 38]], [10, [255, 186, 104]],
  [11.4, [150, 126, 100]], [12.5, [255, 246, 224]], [13.6, [150, 126, 100]], [17.4, [140, 118, 95]],
  [18, [255, 100, 60]], [20, [255, 48, 100]], [22.98, [240, 70, 100]], [23.0, [255, 200, 128]], [24, [255, 200, 128]],
];

export function buildLUT() {
  const lut = new Uint8Array(3 * (CLOCK_BASE + 1440));
  const put = (i, c) => { lut[3 * i] = c[0]; lut[3 * i + 1] = c[1]; lut[3 * i + 2] = c[2]; };
  for (let b = 0; b < SUN_LUT_N; b++) {
    const s = (b / (SUN_LUT_N - 1)) * 2 * SIN_MAX - SIN_MAX;
    const e = (Math.asin(Math.max(-1, Math.min(1, s))) * 180) / Math.PI;
    put(b, sample(DAWN, e));
    put(SUN_LUT_N + b, sample(DUSK, e));
  }
  for (let k = 0; k < 256; k++) {
    // white-hot: slightly warm at the edge of the noon window, pure white at transit
    put(NOON_BASE + k, mix([255, 226, 180], [255, 250, 236], smooth(k / 255)));
  }
  for (let m = 0; m < 1440; m++) put(CLOCK_BASE + m, sample(CLOCK, m / 60));
  return lut;
}

export const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
