const WEEK = "日月火水木金土";
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

export function todayJst(now = new Date()) {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Calendar month in JST as `YYYY-MM`. Independent of the top page's 21:00 next-day switch. */
export function currentMonthJst(now = new Date()) {
  return todayJst(now).slice(0, 7);
}

/**
 * Default month for a listed `YYYY-MM` set: current month if present,
 * otherwise the latest month `<= currentMonth`, otherwise the nearest later month.
 */
export function defaultListedMonth(months: readonly string[], currentMonth = currentMonthJst()) {
  if (months.includes(currentMonth)) return currentMonth;
  const notAfter = months.filter((ym) => ym <= currentMonth);
  if (notAfter.length) return notAfter.reduce((latest, ym) => (ym > latest ? ym : latest));
  if (!months.length) return currentMonth;
  return months.reduce((earliest, ym) => (ym < earliest ? ym : earliest));
}

export function msUntilNextJstMidnight(now = new Date()) {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const nextMidnightUtc =
    Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate() + 1) - JST_OFFSET_MS;
  return Math.max(0, nextMidnightUtc - now.getTime());
}

const HOME_SWITCH_HOUR_JST = 21;

function jstHour(now: Date) {
  return new Date(now.getTime() + JST_OFFSET_MS).getUTCHours();
}

/** Top page date: JST 00:00–20:59 shows today, 21:00–23:59 shows tomorrow. */
export function homeDateJst(now = new Date()) {
  const today = todayJst(now);
  return jstHour(now) >= HOME_SWITCH_HOUR_JST ? shiftDate(today, 1) : today;
}

export function msUntilNextHomeDateSwitch(now = new Date()) {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const y = jst.getUTCFullYear();
  const m = jst.getUTCMonth();
  const d = jst.getUTCDate();
  const nextSwitchUtc =
    (jstHour(now) < HOME_SWITCH_HOUR_JST
      ? Date.UTC(y, m, d, HOME_SWITCH_HOUR_JST)
      : Date.UTC(y, m, d + 1, HOME_SWITCH_HOUR_JST)) - JST_OFFSET_MS;
  return Math.max(0, nextSwitchUtc - now.getTime());
}

export function msUntilNextHomeBoundary(now = new Date()) {
  return Math.min(msUntilNextJstMidnight(now), msUntilNextHomeDateSwitch(now));
}

export function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, date: new Date(y, m - 1, d) };
}

export function weekday(iso: string) {
  return WEEK[parseDate(iso).date.getDay()];
}

export function md(iso: string) {
  const { m, d } = parseDate(iso);
  return `${m}/${d}`;
}

export function mdw(iso: string) {
  return `${md(iso)}(${weekday(iso)})`;
}

export function monthLabel(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${y}年${m}月`;
}

export function daysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

export function startWeekday(year: number, month: number) {
  return new Date(year, month - 1, 1).getDay();
}

export function relDay(iso: string, now = new Date()) {
  const today = todayJst(now);
  if (iso === today) return "今日";
  if (iso === shiftDate(today, 1)) return "明日";
  if (iso === shiftDate(today, -1)) return "昨日";
  return "";
}

export function shiftDate(iso: string, days: number) {
  const p = parseDate(iso);
  const dt = new Date(p.y, p.m - 1, p.d + days);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function norm(s: string) {
  return s.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
}
