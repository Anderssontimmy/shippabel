// Tells Bing and others that the pages have changed, also the answer pages that Google is asked to leave out.
// Run by hand after a deploy: npm run indexnow
import { readdirSync } from "node:fs";

const key = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const sitemap = await (await fetch("https://shippabel.com/sitemap-alla.xml")).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ host: "shippabel.com", key, urlList }),
});
console.log(res.status, urlList.length);
