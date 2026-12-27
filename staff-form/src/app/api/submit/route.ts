import { isCategory, json, requestIsUnlocked, sameSiteWriteAllowed } from "@/lib/auth";
import { isIsoDate } from "@/lib/dates";
import { deliverWebhook, saveSubmission, updateSubmissionStatus } from "@/lib/submissions";

export const dynamic = "force-dynamic";

function textField(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

export async function POST(request: Request) {
  if (!sameSiteWriteAllowed(request)) {
    return json({ error: "この画面からは送れません。" }, 403);
  }
  if (!(await requestIsUnlocked(request))) {
    return json({ error: "合言葉を入れてから送ってください。" }, 401);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "入力内容を確認してください。" }, 400);
  }

  const category = textField(body.category, 40);
  const date = textField(body.date, 10);
  const hall = textField(body.hall, 80);
  const content = textField(body.content, 4000);
  const note = textField(body.note, 200);
  const sender = textField(body.sender, 40);

  if (!isCategory(category)) {
    return json({ error: "種別を選んでください。" }, 400);
  }
  if (!isIsoDate(date)) {
    return json({ error: "日付を選んでください。" }, 400);
  }
  if (content === "") {
    return json({ error: "内容を入力してください。" }, 400);
  }

  const secretReady = (process.env.WEBHOOK_SECRET?.trim() ?? "") !== "";
  const saved = await saveSubmission(
    { category, date, hall, content, note, sender },
    secretReady ? "sending" : "accepted",
  );

  if (!secretReady) {
    return json({
      ok: true,
      message: "受付テスト完了（自動反映キーを設定すると自動でサイトに送られます）",
      status: "accepted",
    });
  }

  const delivered = await deliverWebhook(saved);
  if (delivered === "sent") {
    await updateSubmissionStatus(saved.id, "sent");
    return json({
      ok: true,
      message: "送信しました！少し待つと埼スロナビに自動反映されます",
      status: "sent",
    });
  }

  await updateSubmissionStatus(saved.id, "failed");
  return json(
    {
      ok: false,
      message: "履歴には残しましたが、自動反映の送信に失敗しました。少し待ってからもう一度送ってください。",
      status: "failed",
    },
    502,
  );
}
