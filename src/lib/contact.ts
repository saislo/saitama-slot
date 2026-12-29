import { SUBMIT_ENDPOINT } from "./staff";

export const CONTACT_KINDS = ["情報の間違い", "改善のご要望", "その他"] as const;
export type ContactKind = (typeof CONTACT_KINDS)[number];

export const CONTACT_CONTENT_MAX = 2000;
export const CONTACT_COOLDOWN_MS = 30_000;
export const CONTACT_COOLDOWN_KEY = "saitama_contact_last_sent";
export const CONTACT_SUBMIT_TIMEOUT_MS = 65_000;

export const CONTACT_OK = "送信しました。ご連絡ありがとうございます！";
export const CONTACT_FAIL = "送信できませんでした。少し待ってから、もう一度お試しください。";
export const CONTACT_COOLDOWN = "送信が続いています。少し待ってから、もう一度お試しください。";

/** JST ISO-8601 stamp, e.g. `2026-12-29T13:37:00+09:00`. */
export function formatJstIso(now = new Date()) {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const y = jst.getUTCFullYear();
  const m = String(jst.getUTCMonth() + 1).padStart(2, "0");
  const d = String(jst.getUTCDate()).padStart(2, "0");
  const hh = String(jst.getUTCHours()).padStart(2, "0");
  const mm = String(jst.getUTCMinutes()).padStart(2, "0");
  const ss = String(jst.getUTCSeconds()).padStart(2, "0");
  return `${y}-${m}-${d}T${hh}:${mm}:${ss}+09:00`;
}

export function readContactLastSent() {
  try {
    const raw = localStorage.getItem(CONTACT_COOLDOWN_KEY);
    const value = raw ? Number(raw) : 0;
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

export function writeContactLastSent(at = Date.now()) {
  try {
    localStorage.setItem(CONTACT_COOLDOWN_KEY, String(at));
  } catch {
    /* keep going without persistence */
  }
}

export function contactCooldownRemaining(now = Date.now()) {
  const last = readContactLastSent();
  if (!last) return 0;
  return Math.max(0, CONTACT_COOLDOWN_MS - (now - last));
}

export async function postContactSubmission(payload: Record<string, string>) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), CONTACT_SUBMIT_TIMEOUT_MS);
  try {
    const res = await fetch(SUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      signal: controller.signal,
    });
    if (!res.ok) throw new Error("submit failed");
    const data = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
    if (data && (data.success === false || data.success === "false")) throw new Error("submit failed");
    return res;
  } finally {
    window.clearTimeout(timer);
  }
}
