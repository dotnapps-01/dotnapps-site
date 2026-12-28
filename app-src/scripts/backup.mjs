// Backs up the Postgres database in DATABASE_URL to a compressed file, and keeps only the newest few.
//   npm run backup                      writes backups/skanor-<time>.dump, keeps the newest 14
//   BACKUP_DIR=/mnt/backups BACKUP_KEEP=30 npm run backup
//   npm run backup:verify -- backups/skanor-<time>.dump     restores it into a scratch database and compares (see restore-check.mjs)
// Needs pg_dump on the PATH (the postgresql-client package). Files uploaded to S3 are NOT in this dump: turn on versioning or
// replication for the bucket. Files stored in Postgres (the default) are in it.
import { spawnSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const url = process.env.DATABASE_URL;
if (!url) { console.error("DATABASE_URL is not set: there is nothing to back up (the embedded development database lives in .data and is not meant for real data)."); process.exit(2); }
const dir = process.env.BACKUP_DIR ?? "backups";
const keep = Math.max(1, Number(process.env.BACKUP_KEEP ?? 14));
mkdirSync(dir, { recursive: true });

const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z").replace("T", "-");
const file = join(dir, `skanor-${stamp}.dump`);
const r = spawnSync("pg_dump", ["--format=custom", "--no-owner", "--no-privileges", "--file", file, url], { stdio: ["ignore", "inherit", "inherit"] });
if (r.error) { console.error(`could not run pg_dump (${r.error.message}). Install the PostgreSQL client tools.`); process.exit(2); }
if (r.status !== 0) { rmSync(file, { force: true }); console.error("pg_dump failed; no backup was written."); process.exit(1); }
console.log(`wrote ${file} (${(statSync(file).size / 1024 / 1024).toFixed(1)} MB)`);

const old = readdirSync(dir).filter((f) => /^skanor-.*\.dump$/.test(f)).sort().reverse().slice(keep);
for (const f of old) { rmSync(join(dir, f)); console.log(`removed old backup ${f}`); }
