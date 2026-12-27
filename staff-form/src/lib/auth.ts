import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

export const COOKIE_NAME = "saislo_staff_session";
export const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 30;

const CATEGORIES = ["確定報告", "イベント・取材", "抽選人数", "記事・メモ", "修正・その他"] as const;
export type Category = (typeof CATEGORIES)[number];

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}

export function passcodeConfigured(): boolean {
  return (process.env.FORM_PASSCODE?.trim() ?? "") !== "";
}

function configuredPasscode(): string {
  return process.env.FORM_PASSCODE?.trim() ?? "";
}

export function passcodesMatch(input: string): boolean {
  const expected = configuredPasscode();
  if (expected === "") return false;
  const left = createHmac("sha256", "saislo-pass").update(input).digest();
  const right = createHmac("sha256", "saislo-pass").update(expected).digest();
  return timingSafeEqual(left, right);
}

async function sessionSecret(): Promise<string> {
  const existing = await sql<{ value: string }>("select value from app_kv where key = $1", ["session_secret"]);
  if (existing[0]?.value) return existing[0].value;
  const created = randomBytes(32).toString("hex");
  await sql(
    "insert into app_kv (key, value) values ($1, $2) on conflict (key) do nothing",
    ["session_secret", created],
  );
  const stored = await sql<{ value: string }>("select value from app_kv where key = $1", ["session_secret"]);
  return stored[0]?.value ?? created;
}

function sign(body: string, secret: string): string {
  return createHmac("sha256", secret).update(body).digest("base64url");
}

export async function createSessionCookieValue(): Promise<string> {
  const secret = await sessionSecret();
  const payload = Buffer.from(
    JSON.stringify({ v: 1, exp: Date.now() + SESSION_MAX_AGE_SEC * 1000 }),
    "utf8",
  ).toString("base64url");
  return `${payload}.${sign(payload, secret)}`;
}

export async function sessionIsValid(cookieValue: string | undefined): Promise<boolean> {
  if (!cookieValue || !passcodeConfigured()) return false;
  const [payload, signature] = cookieValue.split(".");
  if (!payload || !signature) return false;
  const secret = await sessionSecret();
  const expected = sign(payload, secret);
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { v?: number; exp?: number };
    return parsed.v === 1 && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export async function requestIsUnlocked(request: Request): Promise<boolean> {
  return sessionIsValid(readCookie(request, COOKIE_NAME));
}

export function cookieShouldBeSecure(request: Request): boolean {
  const forwarded = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  if (forwarded === "https") return true;
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function sessionCookieHeader(value: string, request: Request, maxAge: number): string {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(value)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];
  if (cookieShouldBeSecure(request)) parts.push("Secure");
  return parts.join("; ");
}

export function sameSiteWriteAllowed(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin && origin !== "null");
}

export function json(data: unknown, status = 200, headers?: HeadersInit): Response {
  return Response.json(data, {
    status,
    headers: {
      "cache-control": "private, no-store",
      ...headers,
    },
  });
}
