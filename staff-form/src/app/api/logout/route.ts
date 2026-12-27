import { json, sameSiteWriteAllowed, sessionCookieHeader } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameSiteWriteAllowed(request)) {
    return json({ error: "この画面からは操作できません。" }, 403);
  }
  return json({ ok: true }, 200, { "set-cookie": sessionCookieHeader("", request, 0) });
}
