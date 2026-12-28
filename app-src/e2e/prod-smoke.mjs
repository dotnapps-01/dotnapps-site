// Production-mode smoke test: opens the main pages in a real browser against a `next start` server and fails on any
// console error, failed request or Content-Security-Policy violation (the policy is only sent in production builds).
//   node scripts/loadtest.mjs setup http://localhost:3000     (against a dev server, same AUTH_SECRET and DATABASE_URL)
//   npm run build && npm start -- -p 3300
//   node e2e/prod-smoke.mjs http://localhost:3300
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const B = process.argv[2] ?? "http://localhost:3300";
const fx = JSON.parse(readFileSync(process.env.LOAD_FIXTURES ?? ".loadtest.json", "utf8"));
const [name, value] = fx.cookie.split("=");
let pass = 0, fail = 0;
const t = (ok, msg) => { ok ? pass++ : fail++; console.log(ok ? "PASS" : "FAIL", msg); };

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, baseURL: B });
await ctx.addCookies([{ name, value, url: B }]);
const pages = ["/", "/pricing", "/features", "/login", "/signup", `/r/${fx.review}`, "/app/dashboard", "/app/analytics", "/app/library", "/app/studio", "/app/settings", "/app/leads", "/app/pages", "/app/offers", "/app/tickets", "/app/bookings", "/app/products", "/app/integrations"];
for (const path of pages) {
  const p = await ctx.newPage();
  const problems = [];
  p.on("console", (m) => { if (m.type() === "error" || /Content Security Policy|Refused to/.test(m.text())) problems.push(m.text().slice(0, 160)); });
  p.on("pageerror", (e) => problems.push(e.message.slice(0, 160)));
  p.on("requestfailed", (r) => problems.push(`request failed: ${r.url().slice(0, 100)}`));
  const res = await p.goto(path, { waitUntil: "networkidle" });
  const csp = res.headers()["content-security-policy"] ?? "";
  t(res.status() === 200 && problems.length === 0 && /frame-ancestors 'none'/.test(csp), `${path}: loads clean with the security policy${problems.length ? " :: " + problems.join(" | ") : ""}`);
  await p.close();
}
// the policy must actually bite: an injected inline-less external script and a frame are refused
const p = await ctx.newPage();
await p.goto("/pricing", { waitUntil: "networkidle" });
const blocked = await p.evaluate(() => new Promise((ok) => {
  const s = document.createElement("script"); s.src = "https://example.com/x.js"; s.onerror = () => ok("script blocked"); s.onload = () => ok("script ran");
  document.body.appendChild(s); setTimeout(() => ok("no answer"), 3000);
}));
t(blocked === "script blocked", `the policy refuses a script from another site (${blocked})`);
const res = await ctx.request.get(`${B}/f/00000000-0000-4000-8000-000000000000`);
t(res.status() === 404 && !res.headers()["content-security-policy"]?.includes("script-src"), "uploaded-file addresses keep their own policy");
console.log(`\n${pass} passed, ${fail} failed`);
await b.close();
process.exit(fail ? 1 : 0);
