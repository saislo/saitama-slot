import {
  createSessionCookieValue,
  json,
  passcodeConfigured,
  passcodesMatch,
  sameSiteWriteAllowed,
  SESSION_MAX_AGE_SEC,
  sessionCookieHeader,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameSiteWriteAllowed(request)) {
    return json({ error: "この画面からは入れません。" }, 403);
  }
  if (!passcodeConfigured()) {
    return json({ error: "合言葉がまだ用意されていないため、いまは開けません。" }, 403);
  }
  let body: { passcode?: unknown };
  try {
    body = (await request.json()) as { passcode?: unknown };
  } catch {
    return json({ error: "合言葉を入力してください。" }, 400);
  }
  const passcode = typeof body.passcode === "string" ? body.passcode.trim() : "";
  if (passcode === "" || passcode.length > 200) {
    return json({ error: "合言葉を入力してください。" }, 400);
  }
  if (!passcodesMatch(passcode)) {
    return json({ error: "合言葉が違います。" }, 401);
  }
  const cookie = await createSessionCookieValue();
  return json(
    { ok: true },
    200,
    { "set-cookie": sessionCookieHeader(cookie, request, SESSION_MAX_AGE_SEC) },
  );
}
