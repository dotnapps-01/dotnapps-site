// A small load test for the paths that matter most. No dependencies.
//   1. against a DEV server (it shows sign-in codes), make some data and save the fixtures:
//        node scripts/loadtest.mjs setup http://localhost:3000
//   2. run the test against the server to measure, ideally a production build (`npm run build && npm start`) on a real Postgres,
//      started with the same AUTH_SECRET and DATABASE_URL so the saved session works:
//        node scripts/loadtest.mjs run http://localhost:3300 [seconds=20] [concurrency=30]
// It prints requests per second and the 50th/95th/99th percentile for each kind of request, and exits 1 on any error.
import { readFileSync, writeFileSync } from "node:fs";

const [mode, base, secs = "20", conc = "30"] = process.argv.slice(2);
const FIXTURES = process.env.LOAD_FIXTURES ?? ".loadtest.json";
const UA = "Mozilla/5.0 (Linux; Android 14) Mobile Safari/537.36";

if (mode === "setup") {
  const jar = {};
  const call = async (method, path, body) => {
    const r = await fetch(base + path, { method, redirect: "manual", headers: { "content-type": "application/json", cookie: Object.entries(jar).map(([k, v]) => `${k}=${v}`).join("; ") }, body: body ? JSON.stringify(body) : undefined });
    for (const s of r.headers.getSetCookie()) { const [kv] = s.split(";"); const i = kv.indexOf("="); jar[kv.slice(0, i)] = kv.slice(i + 1); }
    return { r, j: await r.json().catch(() => ({})) };
  };
  const phone = "9" + String(Math.floor(Math.random() * 1e9)).padStart(9, "0");
  const s = await call("POST", "/api/auth/otp/send", { mode: "signup", phone, businessName: "Load Test Cafe" });
  if (!s.j.devCode) { console.error("setup needs a development server (it shows the sign-in code):", JSON.stringify(s.j)); process.exit(2); }
  await call("POST", "/api/auth/otp/verify", { code: s.j.devCode });
  await call("POST", "/api/onboarding", { industry: "food", goals: ["reviews"], locationName: "Anna Nagar, Chennai", address: "1 Main Rd", complete: true });
  const url = await call("POST", "/api/qr", { name: "Scan me", type: "url", dynamic: true, config: { url: "https://example.com/menu" }, publish: true });
  const review = await call("POST", "/api/qr", { name: "Review", type: "review", config: { googleUrl: "https://g.page/r/CabcdEFghij12345/review", source: "Table 1" }, publish: true });
  const form = await call("POST", "/api/lead-forms", { title: "Enquiry", intro: "Tell us", fields: [{ key: "name", label: "Name", required: true }, { key: "phone", label: "Mobile", required: true }], interests: [], submitLabel: "Send" });
  const lead = await call("POST", "/api/qr", { name: "Lead", type: "lead", config: { formId: form.j.id }, publish: true });
  if (!url.j.shortCode || !review.j.shortCode || !lead.j.shortCode) { console.error("could not create the fixtures", JSON.stringify({ url: url.j, review: review.j, lead: lead.j })); process.exit(2); }
  writeFileSync(FIXTURES, JSON.stringify({ url: url.j.shortCode, review: review.j.shortCode, lead: lead.j.shortCode, cookie: `skn_session=${jar.skn_session}` }));
  console.log(`saved ${FIXTURES}: scan code ${url.j.shortCode}, review ${review.j.shortCode}, lead ${lead.j.shortCode}`);
  process.exit(0);
}

if (mode !== "run" || !base) { console.error("usage: loadtest.mjs setup <devUrl> | run <url> [seconds] [concurrency]"); process.exit(2); }
const fx = JSON.parse(readFileSync(FIXTURES, "utf8"));
let ipn = 0;
const ip = () => `10.${(ipn >> 16) & 255}.${(ipn >> 8) & 255}.${ipn++ & 255}`; // a different visitor each time, as scans from many phones are
const SCENARIOS = [
  { name: "scan redirect  /q/<code>", w: 50, go: () => fetch(`${base}/q/${fx.url}`, { redirect: "manual", headers: { "user-agent": UA, "x-forwarded-for": ip() } }), ok: (r) => r.status === 307 || r.status === 308 },
  { name: "review page    /r/<code>", w: 15, go: () => fetch(`${base}/r/${fx.review}`, { headers: { "user-agent": UA, "x-forwarded-for": ip() } }), ok: (r) => r.status === 200 },
  { name: "lead submit    /api/s/lead", w: 10, go: () => fetch(`${base}/api/s/lead`, { method: "POST", headers: { "content-type": "application/json", "user-agent": UA, "x-forwarded-for": ip() }, body: JSON.stringify({ code: fx.lead, name: "Load Tester", phone: "98" + String(Math.floor(Math.random() * 1e8)).padStart(8, "0"), website: "" }) }), ok: (r) => r.status === 201 || r.status === 200 },
  { name: "health         /api/health", w: 5, go: () => fetch(`${base}/api/health`), ok: (r) => r.status === 200 },
  { name: "dashboard      /app/dashboard", w: 10, go: () => fetch(`${base}/app/dashboard`, { redirect: "manual", headers: { cookie: fx.cookie } }), ok: (r) => r.status === 200 },
  { name: "analytics      /app/analytics", w: 5, go: () => fetch(`${base}/app/analytics`, { redirect: "manual", headers: { cookie: fx.cookie } }), ok: (r) => r.status === 200 },
  { name: "QR library     /app/library", w: 5, go: () => fetch(`${base}/app/library`, { redirect: "manual", headers: { cookie: fx.cookie } }), ok: (r) => r.status === 200 },
];
const total = SCENARIOS.reduce((a, s) => a + s.w, 0);
const pick = () => { let x = Math.random() * total; for (const s of SCENARIOS) if ((x -= s.w) < 0) return s; return SCENARIOS[0]; };
const stats = new Map(SCENARIOS.map((s) => [s.name, { ms: [], bad: 0, codes: {} }]));
const end = Date.now() + Number(secs) * 1000;
const started = Date.now();
async function worker() {
  while (Date.now() < end) {
    const s = pick(), st = stats.get(s.name), t0 = performance.now();
    try {
      const r = await s.go();
      await r.arrayBuffer();
      st.ms.push(performance.now() - t0);
      if (!s.ok(r)) { st.bad++; st.codes[r.status] = (st.codes[r.status] ?? 0) + 1; }
    } catch (e) { st.bad++; st.codes[e.cause?.code ?? e.name] = (st.codes[e.cause?.code ?? e.name] ?? 0) + 1; }
  }
}
await Promise.all(Array.from({ length: Number(conc) }, worker));
const q = (a, p) => (a.length ? a.sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * p))] : NaN);
const wall = (Date.now() - started) / 1000;
let bad = 0, n = 0;
console.log(`\n${conc} concurrent clients for ${wall.toFixed(0)} s against ${base}\n`);
console.log("request".padEnd(32), "count".padStart(7), "p50 ms".padStart(8), "p95 ms".padStart(8), "p99 ms".padStart(8), "errors".padStart(8));
for (const s of SCENARIOS) {
  const st = stats.get(s.name);
  bad += st.bad; n += st.ms.length;
  console.log(s.name.padEnd(32), String(st.ms.length).padStart(7), q(st.ms, 0.5).toFixed(0).padStart(8), q(st.ms, 0.95).toFixed(0).padStart(8), q(st.ms, 0.99).toFixed(0).padStart(8), String(st.bad).padStart(8), st.bad ? JSON.stringify(st.codes) : "");
}
console.log(`\n${n} requests, ${(n / wall).toFixed(0)} per second, ${bad} errors`);
process.exit(bad ? 1 : 0);
