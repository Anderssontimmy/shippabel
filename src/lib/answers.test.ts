import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ANSWER_GROUPS, answers } from "./answers-data";
import { answerPages, buildFullSitemap, renderAnswerPage } from "./answers";
import { buildSitemap, prerenderPages, renderPage } from "./seo";

const template = readFileSync("index.html", "utf8");
const pages = answerPages();
const rendered = pages.map((page) => ({ page, html: renderAnswerPage(template, page, "/assets/answers-test.js") }));
const GOOGLE_TAG = '<meta name="googlebot" content="noindex" />';
const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ").replace(/\s+/g, " ").trim();
const locs = (xml: string) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);

describe("what Google is told", () => {
  it("asks only Google's robot to leave out every answer page, in the HTML itself", () => {
    expect(rendered.length).toBe(answers.length + 1);
    for (const { page, html } of rendered) {
      expect(html.slice(0, html.indexOf("</head>")).split(GOOGLE_TAG).length - 1, page.path).toBe(1);
      expect(html, page.path).not.toContain('name="robots"');
    }
  });

  it("drops the tag from a page that has been opened for Google", () => {
    expect(renderAnswerPage(template, { ...pages[1]!, googleIndex: true }, "/x.js")).not.toMatch(/googlebot|noindex/);
  });

  it("leaves the pages that existed before as they were", () => {
    for (const page of prerenderPages()) expect(renderPage(template, page), page.path).not.toContain("googlebot");
  });

  it("blocks nobody in robots.txt and does not name the full sitemap there", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    expect(robots).not.toMatch(/Disallow:.*answers/);
    expect(robots).not.toContain("sitemap-alla");
  });
});

describe("the sitemaps", () => {
  it("keeps the answer pages out of the one Google reads", () => {
    expect(buildSitemap()).not.toContain("/answers");
  });

  it("has every page in the full one, once", () => {
    const all = locs(buildFullSitemap());
    expect(all).toEqual([...locs(buildSitemap()), ...pages.map((p) => p.canonical)]);
    expect(new Set(all).size).toBe(all.length);
  });
});

describe("the pages", () => {
  it("shows the question, the answer and the sources without JavaScript", () => {
    for (const a of answers) {
      const { html } = rendered.find(({ page }) => page.path === `/answers/${a.slug}`)!;
      expect(html.match(/<h1/g), a.slug).toHaveLength(1);
      expect(plain(html), a.slug).toContain(plain(a.lead));
      expect(html, a.slug).not.toContain("display:none");
      expect(html, a.slug).not.toContain('id="root"');
      expect(html, a.slug).not.toContain("main.tsx");
      expect(a.sources.length, a.slug).toBeGreaterThan(0);
      for (const [, url] of a.sources) expect(url).toMatch(/^https:\/\//);
      expect(a.body, a.slug).toContain("<table>");
    }
  });

  it("links only to pages that exist", () => {
    const known = new Set([...prerenderPages(), ...pages].map((p) => p.path));
    for (const { page, html } of rendered) {
      const body = html.slice(html.indexOf("<body>"));
      for (const [, href] of body.matchAll(/href="(\/[^"#]*)"/g)) expect(known.has(href!), `${page.path} links to ${href}`).toBe(true);
    }
  });

  it("has every answer in a group on the list page, and two to four links onwards", () => {
    for (const a of answers) {
      expect(ANSWER_GROUPS, a.slug).toContain(a.group);
      expect(rendered[0]!.html, a.slug).toContain(`href="/answers/${a.slug}"`);
      expect(a.related.length, a.slug).toBeGreaterThanOrEqual(2);
      expect(a.related.length, a.slug).toBeLessThanOrEqual(4);
      expect(a.related, a.slug).not.toContain(`/answers/${a.slug}`);
    }
  });

  it("says on every page that the App Store is not included, and uses no dashes as separators", () => {
    for (const { page, html } of rendered.slice(1)) {
      const text = plain(html.slice(html.indexOf("<body>")));
      expect(text, page.path).toContain("Google Play only, not to the App Store");
      expect(text, page.path).not.toMatch(/[—–]/);
    }
  });

  it("has titles and descriptions a search result can show", () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    for (const p of pages) expect(p.description.length, p.path).toBeLessThanOrEqual(185);
  });

  it("has the key file IndexNow asks for", () => {
    expect(existsSync("public/9bb3a5a939a4f0a9c761d46093d87f94.txt")).toBe(true);
  });
});

// Share of the shorter text's five-word sequences that the other one also has. Menus and the common box do not count.
const sequences = (text: string) => {
  const words = text.toLowerCase().match(/[a-z0-9$]+/g) ?? [];
  return new Set(words.slice(4).map((_, i) => words.slice(i, i + 5).join(" ")));
};
const overlap = (a: Set<string>, b: Set<string>) => [...a].filter((s) => b.has(s)).length / Math.min(a.size, b.size);

describe("no two pages say the same thing", () => {
  it("shares less than a fifth of its text with any other answer or guide", () => {
    const texts = [
      ...answers.map((a) => ({ path: `/answers/${a.slug}`, set: sequences(plain(`${a.lead} ${a.body} ${a.fit}`)) })),
      ...prerenderPages().filter((p) => p.path.startsWith("/blog/")).map((p) => ({ path: p.path, set: sequences(plain(p.content!.split("</article>")[0]!)) })),
    ];
    const pairs = texts
      .slice(0, answers.length)
      .flatMap((a, i) => texts.slice(i + 1).map((b) => ({ pair: `${a.path} + ${b.path}`, share: overlap(a.set, b.set) })))
      .sort((a, b) => b.share - a.share);
    if (process.env.SHOW_PAIRS) {
      console.log(pairs.slice(0, 5));
      console.log("answers only", pairs.filter((p) => !p.pair.includes("/blog/")).slice(0, 5));
    }
    expect(pairs[0]!.share, pairs[0]!.pair).toBeLessThan(0.2);
  });
});
