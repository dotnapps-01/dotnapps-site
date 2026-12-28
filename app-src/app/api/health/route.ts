import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { cronAuthorized } from "@/lib/http";

export const dynamic = "force-dynamic";

/** For a load balancer or an uptime monitor: 200 when the database answers, 503 when not. With the CRON_SECRET it adds the webhook backlog. */
export async function GET(req: Request) {
  try {
    await Promise.race([query("select 1"), new Promise((_, no) => setTimeout(() => no(new Error("timeout")), 3000))]);
  } catch {
    return NextResponse.json({ ok: false, db: "down" }, { status: 503, headers: { "cache-control": "no-store" } });
  }
  let detail = {};
  if (cronAuthorized(req)) {
    const [w] = await query<{ pending: number; late_s: number | null; dead: number }>(
      "select count(*) filter (where status = 'pending')::int as pending, extract(epoch from now() - min(next_attempt_at) filter (where status = 'pending' and next_attempt_at < now()))::int as late_s, count(*) filter (where status = 'dead' and created_at > now() - interval '1 day')::int as dead from webhook_outbox",
    );
    detail = { webhooks: { pending: w.pending, oldest_overdue_seconds: w.late_s, dead_last_24h: w.dead } };
  }
  return NextResponse.json({ ok: true, db: "up", ...detail }, { headers: { "cache-control": "no-store" } });
}
