import { shops } from "../data/shops";
import type { Shop } from "../data/types";
import { md, norm } from "./dates";

/** FormSubmit AJAX endpoint. Hash only — never put a raw email address in source. */
export const SUBMIT_ENDPOINT = "https://formsubmit.co/ajax/a78e544a094612f0a9bdfa7f4e12a504";

export const STAFF_SUBMIT_TIMEOUT_MS = 120_000;

export const STAFF_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1UjDIqM2ilhBcHYs8T5jWJPM6PMIVLoRrmP5GhSPme4g/edit";

/** Direct link to the かんたん入力 tab. */
export const STAFF_SIMPLE_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1UjDIqM2ilhBcHYs8T5jWJPM6PMIVLoRrmP5GhSPme4g/edit#gid=765349473";

export const STAFF_KEY_STORAGE = "saitama_staff_key";
export const STAFF_AUTHOR_KEY = "saitama_staff_author";
export const STAFF_HISTORY_KEY = "saitama_staff_history";

export const STAFF_TABS = [
  { id: "kakutei", label: "確定報告" },
  { id: "event", label: "イベント・抽選人数" },
  { id: "shop", label: "店舗情報" },
] as const;

export type StaffTabId = (typeof STAFF_TABS)[number]["id"];
export type StaffHistoryTabId = StaffTabId | "simple";

export const KAKUTEI_INSERTS = ["🌈", "🦒", "🏆", "🥉", "×1", "×2", "×3", "×4", "×5", "（全）", "/"] as const;

export const SIMPLE_INSERTS = ["🌈", "🦒", "🏆", "🥉", "×1", "×2", "×3", "×4", "×5", "（全）", "抽選 "] as const;

export const SHOP_UPDATE_CHIPS = ["特定日", "周年日", "設置台数", "営業時間", "公式LINE", "その他"] as const;

export type StaffHistoryItem = {
  id: string;
  tab: StaffHistoryTabId;
  tabLabel: string;
  tsv: string;
  line: string;
  createdAt: string;
  submitted?: boolean;
};

export type SimpleDraft = {
  submittedAt: string;
  author: string;
  content: string;
};

export type KakuteiDraft = {
  date: string;
  hall: string;
  content: string;
  author: string;
  note: string;
};

export type EventDraft = {
  date: string;
  hall: string;
  event: string;
  lottery: string;
  author: string;
  note: string;
};

export type ShopDraft = {
  hall: string;
  field: string;
  content: string;
  author: string;
  note: string;
};

export function formatStaffDate(iso: string) {
  return md(iso);
}

/** JST stamp for the かんたん入力 sheet, e.g. `12/28 08:30`. */
export function formatJstStamp(now = new Date()) {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const m = jst.getUTCMonth() + 1;
  const d = jst.getUTCDate();
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  const mm = String(jst.getUTCMinutes()).padStart(2, "0");
  return `${m}/${d} ${hh}:${mm}`;
}

/** JST timestamp for FormSubmit, e.g. `2026/12/28 08:50`. */
export function formatJstDateTime(now = new Date()) {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  const mm = String(jst.getUTCMinutes()).padStart(2, "0");
  return `${y}/${m}/${d} ${hh}:${mm}`;
}

export function staffAuthorName(author: string) {
  return author.trim() || "匿名";
}

export function simpleDateToken(iso: string) {
  return `${md(iso)} `;
}

export function normalizeHallName(name: string) {
  return name.trim().replace(/^新！/, "");
}

export function searchShops(query: string, limit = 12): Shop[] {
  const nq = norm(query);
  if (!nq) return shops.slice(0, limit);
  return shops
    .filter((shop) => {
      const hay = `${shop.name} ${shop.area} ${shop.city} ${(shop.aliases ?? []).join(" ")}`;
      return norm(hay).includes(nq);
    })
    .slice(0, limit);
}

function tsvCell(value: string) {
  return value.replace(/\t/g, " ").replace(/\r\n/g, "\n").replace(/\n/g, " / ").trim();
}

/** Quote a TSV cell so Google Sheets keeps internal newlines on paste. */
export function quoteTsvCell(value: string) {
  const text = value.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (/[\t\n"]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

export function toTsv(cells: string[]) {
  return cells.map(tsvCell).join("\t");
}

export function simpleTsv(draft: SimpleDraft) {
  const content = draft.content.trim().replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  return [quoteTsvCell(draft.submittedAt), quoteTsvCell(draft.author.trim()), `"${content.replace(/"/g, '""')}"`].join("\t");
}

export function simpleLine(draft: SimpleDraft) {
  return draft.content.trim();
}

export function kakuteiTsv(draft: KakuteiDraft) {
  return toTsv([
    formatStaffDate(draft.date),
    normalizeHallName(draft.hall),
    draft.content,
    draft.author,
    draft.note,
    "",
    "",
  ]);
}

export function eventTsv(draft: EventDraft) {
  return toTsv([
    formatStaffDate(draft.date),
    normalizeHallName(draft.hall),
    draft.event,
    draft.lottery,
    draft.author,
    draft.note,
    "",
    "",
  ]);
}

export function shopTsv(draft: ShopDraft) {
  return toTsv([normalizeHallName(draft.hall), draft.field, draft.content, draft.author, draft.note, "", ""]);
}

function reporterLine(author: string) {
  const name = author.trim();
  return name ? `（報告: ${name}）` : "";
}

export function kakuteiLine(draft: KakuteiDraft) {
  const lines = [`${formatStaffDate(draft.date)} ${normalizeHallName(draft.hall)}`, draft.content.trim()];
  if (draft.note.trim()) lines.push(draft.note.trim());
  const reporter = reporterLine(draft.author);
  if (reporter) lines.push(reporter);
  return lines.filter(Boolean).join("\n");
}

export function eventLine(draft: EventDraft) {
  const lines = [`${formatStaffDate(draft.date)} ${normalizeHallName(draft.hall)}`];
  if (draft.event.trim()) lines.push(draft.event.trim());
  if (draft.lottery.trim()) {
    const lottery = draft.lottery.trim();
    lines.push(lottery.includes("人") ? `抽選 ${lottery}` : `抽選 ${lottery}人`);
  }
  if (draft.note.trim()) lines.push(draft.note.trim());
  const reporter = reporterLine(draft.author);
  if (reporter) lines.push(reporter);
  return lines.filter(Boolean).join("\n");
}

export function shopLine(draft: ShopDraft) {
  const lines = [normalizeHallName(draft.hall), `${draft.field.trim()}: ${draft.content.trim()}`];
  if (draft.note.trim()) lines.push(draft.note.trim());
  const reporter = reporterLine(draft.author);
  if (reporter) lines.push(reporter);
  return lines.filter(Boolean).join("\n");
}

export function readStaffKey() {
  try {
    return localStorage.getItem(STAFF_KEY_STORAGE) || "";
  } catch {
    return "";
  }
}

export function writeStaffKey(staffKey: string) {
  try {
    localStorage.setItem(STAFF_KEY_STORAGE, staffKey);
  } catch {
    /* keep in-memory */
  }
}

export function readStaffAuthor() {
  try {
    return localStorage.getItem(STAFF_AUTHOR_KEY) || "";
  } catch {
    return "";
  }
}

export function writeStaffAuthor(author: string) {
  try {
    localStorage.setItem(STAFF_AUTHOR_KEY, author);
  } catch {
    /* keep in-memory */
  }
}

export function readStaffHistory(): StaffHistoryItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STAFF_HISTORY_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item): item is StaffHistoryItem => {
      return (
        item &&
        typeof item.id === "string" &&
        typeof item.tab === "string" &&
        typeof item.tabLabel === "string" &&
        typeof item.tsv === "string" &&
        typeof item.line === "string" &&
        typeof item.createdAt === "string" &&
        (item.submitted === undefined || typeof item.submitted === "boolean")
      );
    });
  } catch {
    return [];
  }
}

export function writeStaffHistory(items: StaffHistoryItem[]) {
  try {
    localStorage.setItem(STAFF_HISTORY_KEY, JSON.stringify(items.slice(0, 10)));
  } catch {
    /* keep in-memory */
  }
}

export async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to execCommand */
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(area);
  return ok;
}

export type SubmitErrorKind = "timeout" | "network" | "rejected" | "invalid";

export class FormSubmitError extends Error {
  readonly kind: SubmitErrorKind;

  constructor(kind: SubmitErrorKind) {
    super("submit failed: " + kind);
    this.name = "FormSubmitError";
    this.kind = kind;
  }
}

// Do not retry automatically: FormSubmit may deliver a submission even when
// the browser loses the response, and a second POST would create a duplicate.
export async function postFormSubmit(payload: Record<string, string>, timeoutMs: number) {
  const controller = new AbortController();
  const body = JSON.stringify(payload);
  let rejectTimeout: (reason: FormSubmitError) => void = () => {};
  const timeout = new Promise<never>((_, reject) => {
    rejectTimeout = reject;
  });
  const timer = window.setTimeout(() => {
    rejectTimeout(new FormSubmitError("timeout"));
    controller.abort();
  }, timeoutMs);

  const send = async () => {
    let res: Response;
    try {
      res = await fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body,
        // Browsers limit the combined body size of in-flight keepalive requests to 64 KiB.
        keepalive: new TextEncoder().encode(body).length <= 60_000,
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
      });
    } catch {
      throw new FormSubmitError(controller.signal.aborted ? "timeout" : "network");
    }
    if (!res.ok) throw new FormSubmitError("network");
    const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
    if (!data || typeof data !== "object") throw new FormSubmitError("invalid");
    if (data.success === false || data.success === "false") throw new FormSubmitError("rejected");
    if (data.success !== true && data.success !== "true") throw new FormSubmitError("invalid");
    return res;
  };

  try {
    return await Promise.race([send(), timeout]);
  } finally {
    window.clearTimeout(timer);
  }
}

export async function postStaffSubmission(payload: Record<string, string>) {
  return postFormSubmit(payload, STAFF_SUBMIT_TIMEOUT_MS);
}
