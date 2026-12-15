// NOAA solar position (Meeus-based, as used in the NOAA Solar Calculator spreadsheet).
// Accurate to ~0.01 deg in declination, ~10 s in equation of time for modern dates.
const RAD = Math.PI / 180;

export function julianDay(ms) {
  return ms / 86400000 + 2440587.5;
}

/** Subsolar point and related quantities for an instant (ms since epoch, UTC). */
export function sunPosition(ms) {
  const jd = julianDay(ms);
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = (((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360) + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const Mr = M * RAD;
  const C =
    Math.sin(Mr) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * Mr) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * Mr) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const eps0 =
    23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(omega * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD)) / RAD;
  const y = Math.tan((eps * RAD) / 2) ** 2;
  const L0r = L0 * RAD;
  const eqTime =
    4 *
    (y * Math.sin(2 * L0r) -
      2 * e * Math.sin(Mr) +
      4 * e * y * Math.sin(Mr) * Math.cos(2 * L0r) -
      0.5 * y * y * Math.sin(4 * L0r) -
      1.25 * e * e * Math.sin(2 * Mr)) /
    RAD; // minutes
  const utcMin = (((ms / 60000) % 1440) + 1440) % 1440;
  let lon = (720 - eqTime - utcMin) / 4;
  lon = ((((lon + 180) % 360) + 360) % 360) - 180;
  return { lat: decl, lon, decl, eqTime, utcMin };
}

/** Sun elevation (deg) and hour angle (deg, + = afternoon) at a place. */
export function elevationAt(latDeg, lonDeg, sun) {
  let H = lonDeg - sun.lon;
  H = ((((H + 180) % 360) + 360) % 360) - 180;
  const s =
    Math.sin(latDeg * RAD) * Math.sin(sun.lat * RAD) +
    Math.cos(latDeg * RAD) * Math.cos(sun.lat * RAD) * Math.cos(H * RAD);
  return { elevation: Math.asin(Math.max(-1, Math.min(1, s))) / RAD, hourAngle: H };
}
