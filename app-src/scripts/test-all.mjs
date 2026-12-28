// Runs everything: type-independent checks, every API suite, the browser tests, the platform suite again the way
// production behaves, and the file suite again against S3-style storage. It starts and stops its own dev server (the dev server is needed because sign-in codes are shown
// on screen only outside production).
//
//   npm run test:all                      uses DATABASE_URL if set, otherwise the embedded database in .data
//   SKIP_E2E=1 npm run test:all           API suites only (a few minutes instead of fifteen)
//   PORT=3200 npm run test:all            another port
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, openSync, rmSync } from "node:fs";

const port = process.env.PORT ?? "3100";
const base = `http://localhost:${port}`;
// Several admin numbers, one handed to each suite: a number may be sent only 5 codes an hour, with 30 seconds between them.
const CRON_SECRET = "test-cron-secret-0123456789";
process.env.CRON_SECRET = CRON_SECRET; // the suites read it too
const newAdmin = () => "9" + String(Math.floor(Math.random() * 1e9)).padStart(9, "0");
const admins = Array.from({ length: 12 }, newAdmin);
let nextAdmin = 0;
const adminFor = () => admins[nextAdmin++ % admins.length];
const out = new URL("../e2e/out/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const results = [];
const record = (name, ok) => results.push([name, ok]);

if (!process.env.DATABASE_URL) rmSync(new URL("../.data", import.meta.url).pathname, { recursive: true, force: true });

async function startServer(label, extra, cmd = "dev") {
  const log = openSync(`${out}server-${label}.log`, "w");
  const child = spawn("npx", ["next", cmd, "-p", port], {
    detached: true,
    stdio: ["ignore", log, log],
    env: { ...process.env, ADMIN_PHONES: admins.map((d) => `+91${d}`).join(","), WEBHOOK_BACKOFF_SECONDS: "1,2,2,3,3,3", WEBHOOK_POLL_MS: "1000", CRON_SECRET, // retries in seconds, not hours
    AUTH_SECRET: process.env.AUTH_SECRET ?? "test-secret-test-secret-1234", ...extra },
  });
  for (let i = 0; i < 90; i++) {
    try {
      if ((await fetch(base)).status < 500) return child;
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  stopServer(child);
  throw new Error(`the dev server did not start (see ${out}server-${label}.log). Is another one already running in this folder?`);
}
function stopServer(child) {
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {}
}
const run = (name, args, env = {}) => {
  console.log(`\n=== ${name}`);
  const r = spawnSync(process.execPath, args, { stdio: "inherit", env: { ...process.env, ADMIN_PHONE: adminFor(), ...env } });
  record(name, r.status === 0);
};

let server;
try {
  record("net: private-address rules", spawnSync(process.execPath, ["scripts/check-net.mjs"], { stdio: "inherit" }).status === 0);
  record("storage: file types and S3 signing", spawnSync(process.execPath, ["scripts/check-storage.mjs"], { stdio: "inherit" }).status === 0);
  record("guards: every owner route chooses a permission", spawnSync(process.execPath, ["scripts/check-guards.mjs"], { stdio: "inherit" }).status === 0);

  server = await startServer("main", { WEBHOOK_ALLOW_PRIVATE: "1" });
  for (const s of ["qr", "auth", "codes", "reviews", "engage", "ops", "platform", "files", "team"]) run(`api: ${s}`, [`scripts/check-${s}.mjs`, base]);
  if (!process.env.SKIP_E2E) run("browser: all phases", ["e2e/run.mjs", base]);
  stopServer(server);
  await new Promise((r) => setTimeout(r, 2500));

  // production never delivers webhooks to local or internal addresses: check that it refuses them
  server = await startServer("production-like", {});
  run("api: platform (private addresses refused)", ["scripts/check-platform.mjs", base]);
  stopServer(server);
  await new Promise((r) => setTimeout(r, 2500));

  // files kept in S3-compatible storage: a mock S3 server that checks every request's signature
  // (a separate process: run() below blocks this one while the suite is going, so the mock could not answer from here)
  const { MOCK } = await import("./mock-s3.mjs");
  const mockPort = Number(process.env.MOCK_S3_PORT ?? 9100);
  const mock = spawn(process.execPath, ["scripts/mock-s3.mjs", String(mockPort)], { stdio: "ignore", detached: true });
  try {
    for (let i = 0; i < 30; i++) {
      try { if ((await fetch(`http://127.0.0.1:${mockPort}/__objects`)).ok) break; } catch {}
      await new Promise((r) => setTimeout(r, 200));
    }
    server = await startServer("s3", { S3_BUCKET: MOCK.bucket, S3_ACCESS_KEY_ID: MOCK.accessKeyId, S3_SECRET_ACCESS_KEY: MOCK.secretAccessKey, S3_ENDPOINT: `http://127.0.0.1:${mockPort}` });
    run("api: files (S3 storage)", ["scripts/check-files.mjs", base], { MOCK_S3: `http://127.0.0.1:${mockPort}` });
    if (process.env.DATABASE_URL) run("load test: fixtures", ["scripts/loadtest.mjs", "setup", base]); // (needs a server that shows sign-in codes)
  } finally {
    stopServer(mock);
  }

  // the production build: the browser security policy exists only there, and it is what real traffic will meet
  if (process.env.DATABASE_URL) {
    stopServer(server);
    await new Promise((r) => setTimeout(r, 2500));
    console.log("\n=== production build");
    const built = spawnSync("npx", ["next", "build"], { stdio: "inherit" });
    record("build: production", built.status === 0);
    if (built.status === 0) {
      server = await startServer("prod", {}, "start");
      run("browser: production smoke (security policy)", ["e2e/prod-smoke.mjs", base]);
      run("load test: 10 s, 20 clients, no errors", ["scripts/loadtest.mjs", "run", base, "10", "20"]);
    }
  }
} catch (e) {
  console.error(String(e.message ?? e));
  record("setup", false);
} finally {
  if (server) stopServer(server);
  rmSync(new URL("../.loadtest.json", import.meta.url).pathname, { force: true });
}

console.log("\n" + results.map(([n, ok]) => `${ok ? "PASS" : "FAIL"}  ${n}`).join("\n"));
process.exit(results.every(([, ok]) => ok) ? 0 : 1);
