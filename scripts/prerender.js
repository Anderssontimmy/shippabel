/**
 * Post-build prerender script
 *
 * Writes a static HTML file for each public route, and the sitemap, so search engines and AI crawlers can read the
 * content without running JavaScript. React draws the real page on top.
 *
 * The content and the rules live in src/lib/seo.ts (tested by src/lib/seo.test.ts); this file only runs them against
 * the built dist folder. Run after `vite build`: node scripts/prerender.js
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { buildSync } from "esbuild";
import { loadEnv } from "vite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(root, "dist");

// esbuild comes with Vite. It bundles a TypeScript module and what it imports into one file that Node can load.
const load = (name) => {
  const bundle = buildSync({
    entryPoints: [join(root, "src", "lib", name)],
    bundle: true,
    format: "esm",
    platform: "node",
    write: false,
    logLevel: "silent",
  });
  return import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString("base64")}`);
};
const { prerenderPages, renderPage, renderNotFound, buildSitemap } = await load("seo.ts");
const { answerPages, renderAnswerPage, buildFullSitemap } = await load("answers.ts");

const template = readFileSync(join(DIST, "index.html"), "utf-8");

let count = 0;
for (const page of prerenderPages()) {
  const html = renderPage(template, page);

  let outPath;
  if (page.path === "/") {
    // the home page is dist/index.html itself
    outPath = join(DIST, "index.html");
  } else {
    const dir = join(DIST, page.path);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    outPath = join(dir, "index.html");
  }
  writeFileSync(outPath, html, "utf-8");
  count++;
}

writeFileSync(join(DIST, "404.html"), renderNotFound(template), "utf-8");
writeFileSync(join(DIST, "sitemap.xml"), buildSitemap(), "utf-8");

// The answer pages: finished HTML without React, and one small script that counts the visit
const counter = buildSync({
  entryPoints: [join(root, "src", "answers-count.ts")],
  bundle: true,
  minify: true,
  format: "esm",
  define: { "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(loadEnv("production", root).VITE_SUPABASE_URL ?? "") },
  write: false,
}).outputFiles[0].text;
// /assets is cached for a year, so the name follows the content
const counterPath = `/assets/answers-${createHash("sha256").update(counter).digest("hex").slice(0, 8)}.js`;
writeFileSync(join(DIST, counterPath), counter, "utf-8");
for (const page of answerPages()) {
  mkdirSync(join(DIST, page.path), { recursive: true });
  writeFileSync(join(DIST, page.path, "index.html"), renderAnswerPage(template, page, counterPath), "utf-8");
  count++;
}
writeFileSync(join(DIST, "sitemap-alla.xml"), buildFullSitemap(), "utf-8");

console.log(`Prerendered ${count} pages and the sitemap for search engines`);
