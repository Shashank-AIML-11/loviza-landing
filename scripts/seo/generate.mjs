// Generates all SEO pages, sitemap.xml, robots.txt and llms.txt under public/.
// Usage: npm run seo   (from the repo root). Output is committed, so Vercel serves static files.
import fs from "node:fs";
import path from "node:path";
import { PUBLIC, SITE, TODAY, registry } from "./shared.mjs";
import { buildProgrammatic } from "./pages-programmatic.mjs";
import { buildCompare } from "./pages-compare.mjs";
import { buildTools } from "./pages-tools.mjs";
import { buildBlog, POSTS } from "./pages-blog.mjs";
import { buildFaqBest } from "./pages-faq-best.mjs";
import { NICHES } from "./data-niches.mjs";
import { CITIES } from "./data-cities.mjs";

// Start from a clean slate for generated folders so removed pages do not linger.
for (const dir of ["for", "compare", "tools", "best", "faq"]) fs.rmSync(path.join(PUBLIC, dir), { recursive: true, force: true });
for (const p of POSTS) fs.rmSync(path.join(PUBLIC, "blog", `${p.slug}.html`), { force: true });

buildProgrammatic();
buildCompare();
buildTools();
buildBlog();
buildFaqBest();

// ---- sitemap: pages that exist outside the generator keep their entries ----
const existing = [
  { url: "/", lastmod: "2026-12-12", priority: 1.0, changefreq: "weekly" },
  { url: "/how-it-works", lastmod: "2026-12-06", priority: 0.8, changefreq: "monthly" },
  { url: "/blog/", lastmod: TODAY, priority: 0.7, changefreq: "weekly" },
  { url: "/blog/30-day-loviza-playbook.html", lastmod: "2026-06-01", priority: 0.6 },
  { url: "/blog/social-media-management-for-small-business-india.html", lastmod: "2026-12-06", priority: 0.7 },
  { url: "/blog/the-overnight-effect.html", lastmod: "2026-05-25", priority: 0.6 },
  { url: "/blog/brand-voice-at-scale.html", lastmod: "2026-05-18", priority: 0.6 },
  { url: "/blog/why-your-posting-schedule-is-guessing.html", lastmod: "2026-05-11", priority: 0.6 },
  { url: "/blog/content-team-you-dont-have-to-hire.html", lastmod: "2026-05-04", priority: 0.6 },
  { url: "/privacy-policy.html", priority: 0.3, changefreq: "yearly" },
  { url: "/terms-of-service.html", priority: 0.3, changefreq: "yearly" },
];
const all = [...existing, ...registry];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all
  .map((e) => `  <url>\n    <loc>${SITE}${e.url}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ""}${e.changefreq ? `\n    <changefreq>${e.changefreq}</changefreq>` : ""}\n    <priority>${Number(e.priority ?? 0.5).toFixed(1)}</priority>\n  </url>`)
  .join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), xml);

// ---- robots.txt: welcome search and AI answer-engine crawlers ----
const bots = ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Google-Extended", "Applebot", "Applebot-Extended"];
fs.writeFileSync(path.join(PUBLIC, "robots.txt"), `${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// ---- llms.txt: a plain-language map for AI answer engines ----
const llms = `# LOVIZA

> LOVIZA is an AI tool for small businesses in India. It writes, designs and schedules social media content (posts, posters, carousels, reels and blogs) from one Brand Profile, can post for you, and learns from how your posts perform. Content can be in English or Hindi. Plans start at ₹2,499 a month (₹1,499 a month paid yearly); one week of content can be generated for ₹500.

## Key pages
- [Home](${SITE}/): what LOVIZA does and pricing
- [How it works](${SITE}/how-it-works): from Brand Profile to scheduled posts
- [FAQ](${SITE}/faq/): common questions
- [Free tools](${SITE}/tools/): caption generator, hashtag generator, 30-day content calendar, website content audit

## Comparisons
- [LOVIZA vs a social media agency](${SITE}/compare/loviza-vs-social-media-agency/)
- [LOVIZA vs ChatGPT](${SITE}/compare/loviza-vs-chatgpt/)
- [LOVIZA vs Canva](${SITE}/compare/loviza-vs-canva/)
- [LOVIZA vs Buffer](${SITE}/compare/loviza-vs-buffer/)

## Guides
${POSTS.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}.html)`).join("\n")}

## Content by business type
${NICHES.map((n) => `- [${n.name}](${SITE}/for/${n.slug}/)`).join("\n")}
Available for ${CITIES.map((c) => c.name).join(", ")} as /for/{business-type}-in-{city}/.

## Company
LOVIZA is operated by Sharidhs Tech Solutions. Web: ${SITE}. App: https://app.loviza.click
`;
fs.writeFileSync(path.join(PUBLIC, "llms.txt"), llms);

console.log(`Generated ${registry.length} pages + sitemap (${all.length} URLs), robots.txt, llms.txt`);
