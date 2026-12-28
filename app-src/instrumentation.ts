import type { Instrumentation } from "next";
import { log } from "./lib/log";

/** Runs once when the server starts: keeps the webhook queue moving, and writes stray failures to the log instead of losing them. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") await import("./instrumentation-node");
}

/** Every server error, one JSON line each, for whatever collects the logs. The route pattern is logged, never the path: links carry secret tokens. */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const e = err instanceof Error ? err : new Error(String(err));
  log("error", e.message, { digest: (err as { digest?: string }).digest, method: request.method, route: context.routePath, kind: context.routeType, stack: e.stack?.split("\n").slice(0, 4).join(" | ") });
};
