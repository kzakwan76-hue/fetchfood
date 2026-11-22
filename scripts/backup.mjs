// Weekly export of the PRODUCTION database to a folder on this PC.
// Run: node --no-warnings --env-file=.env.backup scripts\backup.mjs
// Read-only. Saves each public table as JSON, plus a list of auth users
// (no passwords). Does not save photos from Storage.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const url = (process.env.BACKUP_SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
const key = (process.env.BACKUP_SUPABASE_SECRET_KEY ?? "").trim();

if (!url || !key) {
  console.error("Missing BACKUP_SUPABASE_URL or BACKUP_SUPABASE_SECRET_KEY in .env.backup");
  process.exit(1);
}
if (url.includes("/rest/v1")) {
  console.error("BACKUP_SUPABASE_URL must be the root URL only, with no /rest/v1/");
  process.exit(1);
}

const headers = { apikey: key };
if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;

async function get(path) {
  const res = await fetch(url + path, { headers });
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.json();
      detail = [body.code, body.message, body.hint].filter(Boolean).join(" | ");
    } catch {}
    throw new Error(`${path.split("?")[0]} returned ${res.status} ${detail}`.trim());
  }
  return res.json();
}

const PAGE = 1000;

async function readTable(table) {
  const rows = [];
  for (let offset = 0; ; offset += PAGE) {
    const page = await get(
      `/rest/v1/${encodeURIComponent(table)}?select=*&limit=${PAGE}&offset=${offset}`
    );
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  return rows;
}

async function readAuthUsers() {
  const users = [];
  for (let page = 1; ; page++) {
    const data = await get(`/auth/v1/admin/users?page=${page}&per_page=${PAGE}`);
    const batch = data.users ?? [];
    for (const u of batch) {
      users.push({
        id: u.id,
        email: u.email,
        phone: u.phone,
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at,
      });
    }
    if (batch.length < PAGE) break;
  }
  return users;
}

const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
const dir = join("backups", stamp);
mkdirSync(dir, { recursive: true });

console.log("Backing up:", new URL(url).host);

let failed = 0;
const summary = {};

try {
  const spec = await get("/rest/v1/");
  const tables = Object.keys(spec.paths ?? {})
    .filter((p) => p !== "/" && !p.startsWith("/rpc/"))
    .map((p) => p.slice(1))
    .sort();

  if (tables.length === 0) throw new Error("no tables found");

  for (const table of tables) {
    try {
      const rows = await readTable(table);
      writeFileSync(join(dir, `${table}.json`), JSON.stringify(rows, null, 2));
      summary[table] = rows.length;
      console.log(`  ${table}: ${rows.length}`);
    } catch (e) {
      failed++;
      console.error(`  ${table}: FAILED (${e.message})`);
    }
  }
} catch (e) {
  console.error("FAILED:", e.message);
  process.exit(1);
}

try {
  const users = await readAuthUsers();
  writeFileSync(join(dir, "_auth-users.json"), JSON.stringify(users, null, 2));
  summary._auth_users = users.length;
  console.log(`  auth users: ${users.length}`);
} catch (e) {
  failed++;
  console.error(`  auth users: FAILED (${e.message})`);
}

writeFileSync(join(dir, "_summary.json"), JSON.stringify(summary, null, 2));
console.log(failed ? `\nDone with ${failed} failure(s). Do not trust this backup.` : `\nDone. Saved to ${dir}`);
process.exit(failed ? 1 : 0);