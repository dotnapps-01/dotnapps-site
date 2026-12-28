// Proves a backup can be restored: loads it into a scratch database on the same server, compares row counts with the live
// database, then drops the scratch database. A backup you have never restored is a hope, not a backup.
//   npm run backup:verify -- backups/skanor-<time>.dump
// Needs pg_restore on the PATH and permission to CREATE DATABASE. Counts can differ slightly if the site is busy: the dump is a moment in time.
import { spawnSync } from "node:child_process";
import pg from "pg";

const file = process.argv[2];
const url = process.env.DATABASE_URL;
if (!file || !url) { console.error("usage: DATABASE_URL=... node scripts/restore-check.mjs <backup.dump>"); process.exit(2); }
const scratch = `skanor_restore_check_${Date.now().toString(36)}`;
const at = (db) => { const u = new URL(url); u.pathname = `/${db}`; return u.toString(); };
const TABLES = ["users", "workspaces", "workspace_members", "locations", "qr_codes", "scans", "leads", "contacts", "tickets", "bookings", "files", "webhook_endpoints", "audit_log"];

const admin = new pg.Client({ connectionString: at("postgres") });
await admin.connect();
let ok = true;
try {
  await admin.query(`create database ${scratch}`);
  const r = spawnSync("pg_restore", ["--no-owner", "--no-privileges", "--exit-on-error", "--dbname", at(scratch), file], { stdio: ["ignore", "inherit", "inherit"] });
  if (r.status !== 0) throw new Error("pg_restore failed");
  const live = new pg.Client({ connectionString: url }), copy = new pg.Client({ connectionString: at(scratch) });
  await live.connect(); await copy.connect();
  for (const t of TABLES) {
    const exists = (await live.query("select to_regclass($1) as r", [t])).rows[0].r;
    if (!exists) continue;
    const a = Number((await live.query(`select count(*) from ${t}`)).rows[0].count), b = Number((await copy.query(`select count(*) from ${t}`)).rows[0].count);
    const same = a === b;
    if (!same && b > a) ok = false; // a restore can't have MORE rows than the source
    console.log(`${same ? "same " : "diff "} ${t.padEnd(20)} live ${a}  restored ${b}`);
  }
  const mig = Number((await copy.query("select count(*) from schema_migrations")).rows[0].count).toString();
  console.log(`restored database has ${mig} migrations applied`);
  await live.end(); await copy.end();
} catch (e) { ok = false; console.error(String(e.message ?? e)); }
finally { await admin.query(`drop database if exists ${scratch}`).catch(() => {}); await admin.end(); }
console.log(ok ? "RESTORE OK" : "RESTORE FAILED");
process.exit(ok ? 0 : 1);
