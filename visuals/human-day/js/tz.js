// Current UTC offset (minutes) per IANA zone via Intl, so DST is handled by the browser.
// Official-clock overrides: Xinjiang's IANA zone (Asia/Urumqi, UTC+6) is the unofficial local
// time; the official clock everywhere in China is Beijing time.
const OFFICIAL_ALIAS = { "Asia/Urumqi": "Asia/Shanghai", "Asia/Kashgar": "Asia/Shanghai" };
const fmts = new Map();

function formatter(name) {
  let f = fmts.get(name);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone: name, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
      hour: "numeric", minute: "numeric", second: "numeric",
    });
    fmts.set(name, f);
  }
  return f;
}

export function offsetMinutes(name, ms) {
  const f = formatter(OFFICIAL_ALIAS[name] || name);
  const o = {};
  for (const p of f.formatToParts(new Date(ms))) if (p.type !== "literal") o[p.type] = +p.value;
  const asUtc = Date.UTC(o.year, o.month - 1, o.day, o.hour % 24, o.minute, o.second);
  return (asUtc - Math.floor(ms / 1000) * 1000) / 60000;
}

export function zoneOffsets(names, ms, out) {
  const arr = out || new Float32Array(names.length);
  let bad = 0;
  for (let i = 0; i < names.length; i++) {
    try { arr[i] = offsetMinutes(names[i], ms); } catch { arr[i] = 0; bad++; }
  }
  arr.bad = bad;
  return arr;
}
