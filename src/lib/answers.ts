// Turns the answers in answers-data.ts into finished HTML pages. scripts/prerender.js writes them to dist/answers.
// Unlike the rest of the site they are not drawn by React: the text a visitor sees is in the HTML from the start, the
// same for everyone. They borrow the built index.html for its head (styles, fonts, analytics) and nothing else.
import { ANSWER_GROUPS, SOURCES_READ, answers, shipPrice, type Answer } from "./answers-data";
import { blogPosts, formatPostDate } from "./blog-data";
import { SITE, SITE_NAME, breadcrumbs, buildSitemap, escapeHtml, renderPage, withBrand, type PrerenderPage } from "./seo";
import { popularGuides } from "./siteLinks";

export interface AnswerPage extends PrerenderPage {
  googleIndex: boolean;
  body: string;
}

const HUB = "/answers";
const HUB_TITLE = "Questions about publishing an app";
const HUB_TEXT = "Short answers for people who built an app with an AI tool. Each one starts with the answer and ends with where we read it.";

const bandTitle = "text-3xl sm:text-[2.75rem] font-black leading-[1.1] text-balance";
const sunCta =
  "inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-base font-bold transition-colors bg-marigold text-surface-900 hover:bg-marigold-dark";
const prose = `prose prose-surface prose-lg max-w-none
  prose-headings:text-surface-900 prose-headings:font-semibold
  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
  prose-p:text-surface-600 prose-p:leading-relaxed prose-li:text-surface-600
  prose-strong:text-surface-900 prose-pre:whitespace-pre-wrap prose-pre:text-base
  prose-th:text-left prose-th:align-top prose-td:align-top [&_tbody_th]:py-3 [&_tbody_th]:pr-3
  prose-code:before:content-none prose-code:after:content-none
  prose-a:text-primary-700 prose-a:underline prose-a:underline-offset-3`.replace(/\s+/g, " ");

// the same shapes as src/components/Logo.tsx
const logo = `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-[30px] w-[30px] shrink-0"><path d="M12 1.5 22.5 6.75 12 12 1.5 6.75Z" fill="#f3d9b1"/><path d="M1.5 6.75 12 12V22.5L1.5 17.25Z" fill="#dcb783"/><path d="M22.5 6.75 12 12V22.5L22.5 17.25Z" fill="#b58c5b"/><path d="M5.2 4.9 8.8 3.1 19.3 8.35 15.7 10.15Z" fill="#ffc038"/><path d="M15.7 10.15 19.3 8.35V13.4L15.7 15.2Z" fill="#e09a17"/></svg>`;

const header = `<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface-900 focus:shadow-lg">Skip to content</a>
<header class="on-blue bg-primary-600 text-white">
<nav aria-label="Main" class="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-6 px-6">
<a href="/" class="flex items-center gap-2.5 py-2">${logo}<span class="font-display text-xl font-black tracking-tight [font-stretch:122%]">Shippabel</span></a>
<div class="flex items-center gap-5 text-base sm:gap-8"><a href="/blog" class="py-2 text-white/90 hover:text-white">Guides</a><a href="/pricing" class="py-2 text-white/90 hover:text-white">Pricing</a><a href="/scan" class="hidden rounded-lg bg-white px-4 py-2 font-bold text-surface-900 hover:bg-surface-100 sm:block">Check your app</a></div>
</nav>
</header>`;

const footer = `<footer class="on-blue bg-primary-900 text-white/85">
<div class="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 px-6 pt-8 text-sm sm:justify-start">${[
  [HUB, "Answers"],
  ["/blog", "Guides"],
  ["/pricing", "Pricing"],
  ["/privacy", "Privacy"],
  ["mailto:hello@shippabel.com", "hello@shippabel.com"],
  ...popularGuides.map((g) => [`/blog/${g.slug}`, g.label]),
].map(([href, label]) => `<a href="${href}" class="py-2 hover:text-white">${label}</a>`).join("")}</div>
<p class="mx-auto max-w-6xl px-6 pb-8 pt-2 text-center text-sm text-white/75 sm:text-left">Shippabel is a private service. It is not affiliated with Apple or Google.</p>
</footer>`;

const shell = (band: string, main: string) => `<div class="flex min-h-screen flex-col">
${header}
<main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
<div class="on-blue bg-primary-600 text-white"><div class="mx-auto max-w-3xl px-6 pb-12 pt-10 sm:pb-16 sm:pt-14">
${band}
</div></div>
<div class="mx-auto max-w-3xl px-6 py-10 sm:py-14">
${main}
</div>
</main>
${footer}
</div>`;

// a wide table scrolls on its own instead of pushing the page sideways on a phone
const scrollTables = (html: string) =>
  html
    .replace(/<table>/g, '<div class="overflow-x-auto" tabindex="0" role="group" aria-label="Table"><table class="min-w-[32rem]">')
    .replace(/<\/table>/g, "</table></div>");

const titleOf = (path: string) =>
  answers.find((a) => `${HUB}/${a.slug}` === path)?.question ?? blogPosts.find((p) => `/blog/${p.slug}` === path)?.title;

const answerBody = (a: Answer) =>
  shell(
    `<nav aria-label="Breadcrumb" class="mb-8 text-sm"><a href="/" class="underline underline-offset-3">Home</a> / <a href="${HUB}" class="underline underline-offset-3">Answers</a></nav>
<h1 class="${bandTitle} mb-4">${escapeHtml(a.question)}</h1>
<p class="text-lg leading-relaxed">${escapeHtml(a.lead)}</p>`,
    `<article class="${prose}">
${scrollTables(a.body)}
</article>
<section class="on-blue mt-12 rounded-xl bg-primary-600 p-6 text-white sm:p-8">
<h2 class="mb-2 text-xl font-bold">Where Shippabel fits in</h2>
<p class="[&_a]:underline">${a.fit}</p>
<p class="mt-4 text-sm">Shippabel publishes to Google Play only, not to the App Store. It works today with Vite web apps that have index.html at the top of the project, and with Expo and Capacitor apps. It does not work yet with new Lovable projects (TanStack Start), Flutter, or Next.js and Nuxt apps that need a server. The check is free. Publishing one app costs ${shipPrice} once.</p>
<p class="mt-6"><a href="/scan" class="${sunCta}">Check my app for free</a></p>
</section>
<section class="mt-12"><h2 class="mb-3 text-xl font-bold text-surface-900">Read next</h2>
<ul class="space-y-2">${a.related.map((path) => `<li><a href="${path}" class="text-primary-700 underline underline-offset-3">${escapeHtml(titleOf(path)!)}</a></li>`).join("")}</ul></section>
<section class="mt-12 text-sm text-surface-600"><h2 class="mb-3 text-xl font-bold text-surface-900">Sources</h2>
<p class="mb-3">Read on <time datetime="${SOURCES_READ}">${formatPostDate(SOURCES_READ)}</time>. The stores and the tools change their rules often, so check the source before you decide something that matters.</p>
<ul class="space-y-2">${a.sources.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer" class="text-primary-700 underline underline-offset-3">${escapeHtml(label)}</a></li>`).join("")}</ul></section>`,
  );

const hubBody = () =>
  shell(
    `<h1 class="${bandTitle} mb-4">${HUB_TITLE}</h1>
<p class="text-lg leading-relaxed">${HUB_TEXT}</p>`,
    `${ANSWER_GROUPS.map(
      (group) => `<section class="mb-10"><h2 class="mb-3 text-2xl font-semibold text-surface-900">${group}</h2>
<ul class="space-y-4">${answers
        .filter((a) => a.group === group)
        .map((a) => `<li><a href="${HUB}/${a.slug}" class="font-bold text-primary-700 underline underline-offset-3">${escapeHtml(a.question)}</a><p class="text-surface-600">${escapeHtml(a.description)}</p></li>`)
        .join("")}</ul></section>`,
    ).join("\n")}
<p class="text-surface-600">For longer texts, step by step, see <a href="/blog" class="text-primary-700 underline underline-offset-3">the guides</a>.</p>`,
  );

const home = { name: "Home", url: `${SITE}/` };
const hub = { name: "Answers", url: `${SITE}${HUB}` };

export const answerPages = (): AnswerPage[] => [
  {
    path: HUB,
    title: withBrand(HUB_TITLE),
    description: HUB_TEXT,
    canonical: hub.url,
    jsonLd: [breadcrumbs([home, hub])],
    // the list follows its pages: Google may only have it when every page on it may be shown
    googleIndex: answers.every((a) => a.googleIndex ?? false),
    body: hubBody(),
  },
  ...answers.map<AnswerPage>((a) => {
    const url = `${hub.url}/${a.slug}`;
    return {
      path: `${HUB}/${a.slug}`,
      title: withBrand(a.question),
      description: a.description,
      canonical: url,
      type: "article",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.question,
          description: a.description,
          url,
          datePublished: SOURCES_READ,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
          inLanguage: "en",
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
        },
        breadcrumbs([home, hub, { name: a.question, url }]),
      ],
      googleIndex: a.googleIndex ?? false,
      body: answerBody(a),
    };
  }),
];

// countScript is the address of the small file that counts the visit (src/answers-count.ts)
export const renderAnswerPage = (template: string, page: AnswerPage, countScript: string): string =>
  renderPage(template, page)
    // React is not needed here
    .replace(/\s*<script type="module"[^>]*><\/script>/g, "")
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, "")
    .replace(/\s*<meta name="robots"[^>]*>/, page.googleIndex ? "" : '\n    <meta name="googlebot" content="noindex" />')
    .replace(/<body>[\s\S]*<\/body>/, () => `<body>\n${page.body}\n<script type="module" src="${countScript}"></script>\n  </body>`);

// Every page, also those Google is asked to leave out. For IndexNow and Bing; robots.txt only names sitemap.xml.
export const buildFullSitemap = (): string =>
  buildSitemap().replace(
    "</urlset>",
    `${answerPages().map((p) => `  <url>\n    <loc>${p.canonical}</loc>\n    <lastmod>${SOURCES_READ}</lastmod>\n  </url>`).join("\n")}\n</urlset>`,
  );
