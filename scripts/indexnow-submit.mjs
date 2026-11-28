#!/usr/bin/env node
/**
 * IndexNow submitter (Bing, Yandex, Seznam, Naver).
 *
 * The key file must be deployed at the site root: public/<key>.txt, whose
 * content is the key itself. This script finds it automatically.
 *
 *   node scripts/indexnow-submit.mjs                                  # whole sitemap, dry run off
 *   node scripts/indexnow-submit.mjs --changed a b c                  # explicit URLs
 *   node scripts/indexnow-submit.mjs --sitemap --limit 50
 *   node scripts/indexnow-submit.mjs --dry-run
 *
 * Run it AFTER the production deploy is live: IndexNow fetches the URL it is
 * given, so submitting during a build asks it to crawl the old version.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const ENDPOINT = "https://api.indexnow.org/indexnow";

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  return next && !next.startsWith("--") ? next : true;
}

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  const candidates = fs
    .readdirSync(PUBLIC)
    .filter((f) => /^[a-zA-Z0-9-]{8,128}\.txt$/.test(f))
    .map((f) => ({ key: f.replace(/\.txt$/, ""), file: path.join(PUBLIC, f) }))
    .filter((c) => {
      try {
        return fs.readFileSync(c.file, "utf8").trim() === c.key;
      } catch {
        return false;
      }
    });
  if (candidates.length !== 1) {
    throw new Error(
      `Expected exactly one key file in public/<key>.txt whose content equals its filename; found ${candidates.length}.`,
    );
  }
  return candidates[0].key;
}

function explicitUrls() {
  const start = process.argv.indexOf("--changed");
  if (start === -1) return [];
  const urls = [];
  for (let i = start + 1; i < process.argv.length; i += 1) {
    const a = process.argv[i];
    if (a.startsWith("--")) break;
    urls.push(a);
  }
  return urls;
}

async function sitemapUrls(host) {
  const res = await fetch(`${host}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const key = findKey();
  const host = String(arg("host", process.env.SITE_URL ?? "https://declutteryourhome.net")).replace(/\/$/, "");
  const dryRun = process.argv.includes("--dry-run");
  const limit = Number(arg("limit", 10000));

  let urls = explicitUrls();
  if (urls.length === 0) {
    if (!process.argv.includes("--sitemap")) {
      console.log("No URLs given. Pass --changed <url...> or --sitemap.");
      process.exit(1);
    }
    urls = await sitemapUrls(host);
  }
  urls = [...new Set(urls)].slice(0, Math.min(limit, 10000));

  const body = { host: new URL(host).host, key, keyLocation: `${host}/${key}.txt`, urlList: urls };
  console.log(`IndexNow: ${urls.length} URL(s) -> ${body.host}`);
  if (dryRun) {
    console.log(JSON.stringify(body, null, 1));
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const text = (await res.text()).slice(0, 400);
  console.log(`HTTP ${res.status}${text ? `: ${text}` : ""}`);
  // 200/202 = accepted. 403 = key not found or invalid. 422 = URL set/host mismatch.
  if (![200, 202].includes(res.status)) process.exit(1);
}

main().catch((err) => {
  console.error(String(err.message ?? err));
  process.exit(1);
});
