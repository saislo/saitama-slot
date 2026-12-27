import { json, passcodeConfigured, requestIsUnlocked } from "@/lib/auth";
import { todayJst } from "@/lib/dates";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const unlocked = await requestIsUnlocked(request);
  return json({
    unlocked,
    passcodeReady: passcodeConfigured(),
    today: todayJst(),
  });
}
