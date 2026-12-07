#!/usr/bin/env node
/**
 * Submit URLs to Bing's IndexNow API.
 *
 * DO NOT RUN THIS NOW. Only run it after the site carrying these URLs has
 * been pushed to `main` and deployed to Cloudflare Pages — IndexNow tells
 * Bing to (re)crawl a URL immediately, which is wasted, or actively
 * misleading, if that URL isn't live yet.
 *
 * Usage (from the repo root, Node 18+):
 *
 *   node scripts/indexnow.mjs <url> [url...]      Submit specific URLs.
 *   node scripts/indexnow.mjs --blog              Submit /blog/ plus every
 *                                                  published post (draft is
 *                                                  not true) under
 *                                                  content/blog/*.mdx.
 *   node scripts/indexnow.mjs --sitemap           Read URLs from the built
 *                                                  sitemap at out/sitemap.xml
 *                                                  (run `npm run build`
 *                                                  first — this script does
 *                                                  not build the site).
 *   node scripts/indexnow.mjs --blog --dry-run    Print the JSON payload
 *                                                  that would be sent, and
 *                                                  exit without making any
 *                                                  network request.
 *
 * Also available as `npm run indexnow -- <args>`.
 *
 * Every URL must be under https://tradegrowthseo.com/ — anything else is
 * refused rather than silently dropped, so a typo can't submit the wrong
 * site. No npm dependencies: only Node's built-in fs/path and global fetch.
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";

const HOST = "tradegrowthseo.com";
const KEY = "592dc6e672371c1cb890d2edce760bba";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ALLOWED_PREFIX = `https://${HOST}/`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const ROOT = process.cwd();

function readFrontmatterField(source, field) {
  const match = source.match(new RegExp(`^${field}:\\s*(.+)$`, "m"));
  return match ? match[1].trim().replace(/^["']|["']$/g, "") : undefined;
}

function blogUrls() {
  const blogDir = path.join(ROOT, "content", "blog");
  if (!existsSync(blogDir)) return [];
  const urls = [`https://${HOST}/blog/`];
  for (const file of readdirSync(blogDir)) {
    if (!file.endsWith(".mdx")) continue;
    const raw = readFileSync(path.join(blogDir, file), "utf8");
    const frontmatter = raw.split(/^---$/m)[1] ?? "";
    const draft = readFrontmatterField(frontmatter, "draft");
    const slug = readFrontmatterField(frontmatter, "slug");
    if (!slug || draft === "true") continue;
    urls.push(`https://${HOST}/blog/${slug}/`);
  }
  return urls;
}

function sitemapUrls() {
  const sitemapPath = path.join(ROOT, "out", "sitemap.xml");
  if (!existsSync(sitemapPath)) {
    console.error(`No built sitemap at ${sitemapPath} — run \`npm run build\` first.`);
    process.exit(1);
  }
  const xml = readFileSync(sitemapPath, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

function parseArgs(argv) {
  const dryRun = argv.includes("--dry-run");
  const useBlog = argv.includes("--blog");
  const useSitemap = argv.includes("--sitemap");
  const explicitUrls = argv.filter((a) => !a.startsWith("--"));
  return { dryRun, useBlog, useSitemap, explicitUrls };
}

function main() {
  const { dryRun, useBlog, useSitemap, explicitUrls } = parseArgs(process.argv.slice(2));

  let urlList = [];
  if (useBlog) urlList = blogUrls();
  else if (useSitemap) urlList = sitemapUrls();
  else urlList = explicitUrls;

  if (urlList.length === 0) {
    console.error("No URLs to submit. Pass one or more URLs, or use --blog / --sitemap.");
    process.exit(1);
  }

  const bad = urlList.filter((u) => !u.startsWith(ALLOWED_PREFIX));
  if (bad.length > 0) {
    console.error(`Refusing to submit URLs outside ${ALLOWED_PREFIX}:\n  ${bad.join("\n  ")}`);
    process.exit(1);
  }

  const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

  if (dryRun) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  })
    .then(async (res) => {
      console.log(`IndexNow responded ${res.status} ${res.statusText}`);
      const text = await res.text();
      if (text) console.log(text);
      if (!res.ok) process.exit(1);
    })
    .catch((err) => {
      console.error("IndexNow request failed:", err.message);
      process.exit(1);
    });
}

main();
