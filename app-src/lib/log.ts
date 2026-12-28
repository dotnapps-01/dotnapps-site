/** One JSON line per event, for whatever collects the logs. */
export const log = (level: "info" | "error", msg: string, extra: Record<string, unknown> = {}) => console[level === "error" ? "error" : "log"](JSON.stringify({ level, msg, at: new Date().toISOString(), ...extra }));
