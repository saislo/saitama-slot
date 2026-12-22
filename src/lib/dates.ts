const WEEK = "日月火水木金土";
const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

export function todayJst(now = new Date()) {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function msUntilNextJstMidnight(now = new Date()) {
  const jst = new Date(now.getTime() + JST_OFFSET_MS);
  const nextMidnightUtc =
    Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate() + 1) - JST_OFFSET_MS;
  return Math.max(0, nextMidnightUtc - now.getTime());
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
