import { json, requestIsUnlocked } from "@/lib/auth";
import { excerpt, listRecentSubmissions } from "@/lib/submissions";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await requestIsUnlocked(request))) {
    return json({ error: "合言葉を入れてから開いてください。" }, 401);
  }
  const rows = await listRecentSubmissions(20);
  return json({
    items: rows.map((row) => ({
      id: row.id,
      category: row.category,
      date: row.report_date,
      hall: row.hall,
      excerpt: excerpt(row.content),
      sender: row.sender,
      submittedAtJst: row.submitted_at_jst,
      status: row.status,
    })),
  });
}
