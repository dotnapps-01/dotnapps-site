import { log } from "./lib/log";

/** Server start-up work that needs Node (kept out of instrumentation.ts, which Next also compiles for the Edge runtime). */
process.on("unhandledRejection", (e) => log("error", "unhandled rejection", { error: e instanceof Error ? e.message : String(e) }));

// The in-process worker suits a server that stays up (next start, a container). On serverless, set WEBHOOK_WORKER=off and call /api/cron/webhooks every minute instead.
if (process.env.WEBHOOK_WORKER !== "off" && !(process.env.NODE_ENV === "production" && !process.env.DATABASE_URL)) {
  const { drain } = await import("@/lib/webhooks");
  const timer = setInterval(() => void drain().catch((e) => log("error", "webhook worker", { error: e instanceof Error ? e.message : String(e) })), Number(process.env.WEBHOOK_POLL_MS ?? 15_000));
  timer.unref();
  log("info", "webhook worker started");
}
