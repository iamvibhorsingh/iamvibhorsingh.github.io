// Low-precision astronomy: Moon/Sun sub-points and tidal equilibrium arguments (no dependencies).
// Moon/Sun positions: truncated series from the Astronomical Almanac "low precision" formulae
// (about 0.3 deg for the Moon, 0.01 deg for the Sun) -- plenty for a marker on a world map.
const D2R = Math.PI / 180;
const J2000_MS = 946728000000; // 2000-01-01T12:00:00Z

const wrap180 = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const mod360 = (d) => ((d % 360) + 360) % 360;

function toSubpoint(lonEclDeg, latEclDeg, d, T) {
  const eps = (23.4393 - 0.0130042 * T) * D2R;
  const l = lonEclDeg * D2R, b = latEclDeg * D2R;
  const x = Math.cos(b) * Math.cos(l);
  const y = Math.cos(b) * Math.sin(l) * Math.cos(eps) - Math.sin(b) * Math.sin(eps);
  const z = Math.cos(b) * Math.sin(l) * Math.sin(eps) + Math.sin(b) * Math.cos(eps);
  const ra = Math.atan2(y, x) / D2R;
  const dec = Math.asin(z) / D2R;
  const gmst = 280.46061837 + 360.98564736629 * d;
  return [wrap180(ra - gmst), dec];
}

export function moonSubpoint(ms) {
  const d = (ms - J2000_MS) / 86400000, T = d / 36525;
  const s = (a, b) => Math.sin((a + b * T) * D2R);
  const lon = 218.32 + 481267.881 * T + 6.29 * s(135.0, 477198.87) - 1.27 * s(259.3, -413335.36)
    + 0.66 * s(235.7, 890534.22) + 0.21 * s(269.9, 954397.74) - 0.19 * s(357.5, 35999.05) - 0.11 * s(186.5, 966404.03);
  const lat = 5.13 * s(93.3, 483202.02) + 0.28 * s(228.2, 960400.89) - 0.28 * s(318.3, 6003.15) - 0.17 * s(217.6, -407332.21);
  return toSubpoint(lon, lat, d, T);
}

export function sunSubpoint(ms) {
  const d = (ms - J2000_MS) / 86400000, T = d / 36525;
  const L = 280.460 + 36000.771 * T, g = (357.528 + 35999.050 * T) * D2R;
  const lon = L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g);
  return toSubpoint(lon, 0, d, T);
}

// Equilibrium (astronomical) arguments V0 at Greenwich, radians (Schureman convention).
// T = hour angle of the mean Sun (15 deg per UT hour), s / h = mean longitudes of Moon / Sun.
// Tide model phases are Greenwich phase lags G:  elevation = sum A cos(V0(t) - G).
export const CONSTITUENTS = ['M2', 'S2', 'K1', 'O1'];

export const CONSTITUENT_INFO = {
  M2: { id: 'M2', name: 'Lunar twice-daily', periodH: 12.4206, desc: 'M2 · Principal lunar twice-daily tide (12 h 25 m)' },
  S2: { id: 'S2', name: 'Solar twice-daily', periodH: 12.0000, desc: 'S2 · Principal solar twice-daily tide (12 h 00 m)' },
  K1: { id: 'K1', name: 'Lunisolar daily', periodH: 23.9345, desc: 'K1 · Lunisolar once-daily tide (23 h 56 m)' },
  O1: { id: 'O1', name: 'Lunar daily', periodH: 25.8193, desc: 'O1 · Lunar once-daily tide (25 h 49 m)' },
};

const SYNODIC_DEG_PER_DAY = (481267.88123421 - 36000.76983) / 36525;

function meanLongitudes(ms) {
  const d = (ms - J2000_MS) / 86400000, T = d / 36525;
  const s = 218.3164477 + 481267.88123421 * T;
  const h = 280.46646 + 36000.76983 * T;
  return { s, h };
}

export function equilibriumArgs(ms) {
  const { s, h } = meanLongitudes(ms);
  const hourAngle = 15 * (((ms / 3600000) % 24 + 24) % 24);
  return [
    mod360(2 * hourAngle - 2 * s + 2 * h) * D2R,          // M2
    mod360(2 * hourAngle) * D2R,                          // S2
    mod360(hourAngle + h - 90) * D2R,                     // K1
    mod360(hourAngle - 2 * s + h + 90) * D2R,             // O1
  ];
}

export function springNeapState(ms) {
  const { s, h } = meanLongitudes(ms);
  const elong = mod360(s - h);
  const phase2 = 2 * elong * D2R;
  const factor = (1 + Math.cos(phase2)) / 2;
  let label;
  if (factor >= 0.85) label = 'Spring tide · Moon & Sun aligned';
  else if (factor <= 0.15) label = 'Neap tide · Moon & Sun at 90\u00b0';
  else label = Math.sin(phase2) < 0 ? 'Building toward spring' : 'Easing toward neap';
  return { factor, elongDeg: elong, label };
}

export function nextSpringNeap(ms, kind) {
  const { s, h } = meanLongitudes(ms);
  const target = kind === 'neap' ? 180 : 0;
  const cur = mod360(2 * (s - h));
  let delta = mod360(target - cur);
  if (delta < 1) delta += 360;
  return ms + (delta / (2 * SYNODIC_DEG_PER_DAY)) * 86400000;
}

// Angular speeds in radians per millisecond (for animation / sanity checks)
export const SPEED_RAD_PER_MS = [28.9841042, 30.0, 15.0410686, 13.9430356].map((deg) => (deg * D2R) / 3600000);
export const M2_PERIOD_MS = 360 / 28.9841042 * 3600000;
