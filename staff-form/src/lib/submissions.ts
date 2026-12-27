import { nowJstIso } from "./dates";
import { sql } from "./db";
import type { Category } from "./auth";

export type SubmissionInput = {
  category: Category;
  date: string;
  hall: string;
  content: string;
  note: string;
  sender: string;
};

export type SubmissionRow = {
  id: number;
  category: string;
  report_date: string;
  hall: string;
  content: string;
  note: string;
  sender: string;
  submitted_at_jst: string;
  status: string;
};

const DEFAULT_WEBHOOK_URL = "https://api2.cursor.sh/automations/webhook/54f6b591-ba15-5181-9ef9-ea84d41ed1f7";

function webhookUrl(): string {
  return process.env.WEBHOOK_URL?.trim() || DEFAULT_WEBHOOK_URL;
}

function webhookSecret(): string {
  return process.env.WEBHOOK_SECRET?.trim() ?? "";
}

export async function saveSubmission(input: SubmissionInput, status: string): Promise<SubmissionRow> {
  const submittedAtJst = nowJstIso();
  const rows = await sql<SubmissionRow>(
    `insert into submissions
      (category, report_date, hall, content, note, sender, submitted_at_jst, status)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id, category, report_date, hall, content, note, sender, submitted_at_jst, status`,
    [input.category, input.date, input.hall, input.content, input.note, input.sender, submittedAtJst, status],
  );
  await sql(
    `delete from submissions
     where id not in (
       select id from submissions order by submitted_at desc, id desc limit 50
     )`,
  );
  return rows[0];
}

export async function updateSubmissionStatus(id: number, status: string): Promise<void> {
  await sql("update submissions set status = $1 where id = $2", [status, id]);
}

export async function listRecentSubmissions(limit = 20): Promise<SubmissionRow[]> {
  return sql<SubmissionRow>(
    `select id, category, report_date, hall, content, note, sender, submitted_at_jst, status
     from submissions
     order by submitted_at desc, id desc
     limit $1`,
    [limit],
  );
}

export async function deliverWebhook(row: SubmissionRow): Promise<"sent" | "skipped" | "failed"> {
  const secret = webhookSecret();
  if (secret === "") return "skipped";
  try {
    const response = await fetch(webhookUrl(), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${secret}`,
      },
      body: JSON.stringify({
        source: "saislo-staff-form",
        category: row.category,
        date: row.report_date,
        hall: row.hall,
        content: row.content,
        note: row.note,
        sender: row.sender,
        submittedAtJst: row.submitted_at_jst,
      }),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

export function excerpt(text: string, max = 72): string {
  const compact = text.replace(/\s+/g, " ").trim();
  return compact.length > max ? `${compact.slice(0, max)}…` : compact;
}
