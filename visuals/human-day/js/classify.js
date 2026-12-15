// Phase-of-day classification. Phases are indexed 0..4.
// Sun mode (by sun elevation, rising/setting, hour angle):
//   0 darkness  : elevation < -6 deg (below civil twilight)
//   1 around sunrise: rising,  -6 <= elevation < +6   (civil twilight + golden hour)
//   2 daylight  : elevation >= +6
//   3 solar noon: elevation >= +6 and |hour angle| <= 7.5 deg (30 min of solar noon)
//   4 around sunset : setting, -6 <= elevation < +6
// Clock mode (local civil clock time via IANA zones, ESTIMATE):
//   0 asleep 23:00-07:00, 1 morning 07:00-10:00, 2 daytime, 3 midday 11:30-13:30, 4 evening 18:00-23:00
export const SUN_LABELS = ["In darkness", "Around sunrise", "In daylight", "Near solar noon", "Around sunset"];
export const CLOCK_LABELS = ["Asleep (estimate)", "Morning", "Daytime", "Midday", "Evening"];
export const T_DARK = -6;
export const T_BAND = 6;
export const NOON_HALF_WIDTH_DEG = 7.5;

const RAD = Math.PI / 180;
export const SIN_DARK = Math.sin(T_DARK * RAD);
export const SIN_BAND = Math.sin(T_BAND * RAD);
export const COS_NOON = Math.cos(NOON_HALF_WIDTH_DEG * RAD);
export const SIN_MAX = 0.4067; // sin(24 deg), range of the elevation colour LUT
export const SUN_LUT_N = 1024;
export const NOON_BASE = 2048;
export const CLOCK_BASE = 4096;

export function phaseOfSun(elevationDeg, hourAngleDeg) {
  if (elevationDeg < T_DARK) return 0;
  if (elevationDeg < T_BAND) return hourAngleDeg < 0 ? 1 : 4;
  return Math.abs(hourAngleDeg) <= NOON_HALF_WIDTH_DEG ? 3 : 2;
}

export function phaseOfClock(minuteOfDay) {
  const h = minuteOfDay / 60;
  if (h >= 23 || h < 7) return 0;
  if (h < 10) return 1;
  if (h >= 18) return 4;
  if (h >= 11.5 && h < 13.5) return 3;
  return 2;
}

export function lonBinOf(lonDeg, bins) {
  return Math.min(bins - 1, Math.floor(((lonDeg + 180) / 360) * bins));
}

/**
 * Bulk sun-mode classification. P: {n, sinLat, cosLat, sinLon, cosLon, pop}
 * out: {phase:Uint8Array, cidx:Uint16Array}
 * counts: Float64Array(5); ring: Float64Array(bins*5) with P.lonBin.
 */
export function classifySun(P, sun, out, counts, ring) {
  const { n, sinLat, cosLat, sinLon, cosLon, pop, lonBin } = P;
  const sd = Math.sin(sun.lat * RAD), cd = Math.cos(sun.lat * RAD);
  const sl = Math.sin(sun.lon * RAD), cl = Math.cos(sun.lon * RAD);
  const { phase, cidx } = out;
  counts.fill(0);
  ring.fill(0);
  const lutScale = (SUN_LUT_N - 1) / (2 * SIN_MAX);
  for (let i = 0; i < n; i++) {
    const cosH = cosLon[i] * cl + sinLon[i] * sl;
    const sinH = sinLon[i] * cl - cosLon[i] * sl; // > 0 afternoon
    const se = sinLat[i] * sd + cosLat[i] * cd * cosH;
    let p, c;
    if (se < SIN_DARK) {
      p = 0;
    } else if (se < SIN_BAND) {
      p = sinH < 0 ? 1 : 4;
    } else {
      p = cosH >= COS_NOON ? 3 : 2;
    }
    let b = ((se + SIN_MAX) * lutScale) | 0;
    b = b < 0 ? 0 : b > SUN_LUT_N - 1 ? SUN_LUT_N - 1 : b;
    if (p === 3) {
      // white-hot, strongest at exact transit
      c = NOON_BASE + (((cosH - COS_NOON) / (1 - COS_NOON)) * 255 | 0);
    } else {
      c = (sinH < 0 ? 0 : SUN_LUT_N) + b;
    }
    phase[i] = p;
    cidx[i] = c;
    const w = pop[i];
    counts[p] += w;
    ring[lonBin[i] * 5 + p] += w;
  }
}

/** Bulk clock-mode classification. zoneOffsetMin: Float32Array indexed by zone id. */
export function classifyClock(P, utcMinOfDay, zoneOffsetMin, out, counts, ring) {
  const { n, pop, lonBin, tz } = P;
  const { phase, cidx } = out;
  counts.fill(0);
  ring.fill(0);
  for (let i = 0; i < n; i++) {
    let m = (utcMinOfDay + zoneOffsetMin[tz[i]]) % 1440;
    if (m < 0) m += 1440;
    const mi = m | 0;
    const h = mi / 60;
    let p;
    if (h >= 23 || h < 7) p = 0;
    else if (h < 10) p = 1;
    else if (h >= 18) p = 4;
    else if (h >= 11.5 && h < 13.5) p = 3;
    else p = 2;
    phase[i] = p;
    cidx[i] = CLOCK_BASE + mi;
    const w = pop[i];
    counts[p] += w;
    ring[lonBin[i] * 5 + p] += w;
  }
}
