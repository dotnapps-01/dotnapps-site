import { NextResponse } from "next/server";
import { cronAuthorized } from "@/lib/http";
import { drain } from "@/lib/webhooks";

export const dynamic = "force-dynamic";

/** For hosts without a long-running server: call this every minute (with `Authorization: Bearer $CRON_SECRET`) to deliver what is due. */
async function run(req: Request) {
  if (!cronAuthorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  let tried = 0, n = 0;
  do { n = await drain(); tried += n; } while (n === 20 && tried < 200); // keep going while there is a backlog, within one request
  return NextResponse.json({ ok: true, tried });
}
export const GET = run;
export const POST = run;
