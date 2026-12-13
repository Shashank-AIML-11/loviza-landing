import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NICHES } from "./data-niches.mjs";
import { CITIES } from "./data-cities.mjs";
import { page, write, esc, faqHtml, faqSchema, ctaBlock, SITE, TODAY } from "./shared.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const client = (f) => fs.readFileSync(path.join(here, "client", f), "utf8");
const DATA = {
  niches: NICHES.map((n) => ({ slug: n.slug, name: n.name, singular: n.singular, hashtags: n.hashtags, pillars: n.pillars })),
  cities: CITIES.map((c) => ({ slug: c.slug, name: c.name, areas: c.areas, hashtags: c.hashtags, foodTag: c.foodTag })),
};
const script = (file) => `var DATA=${JSON.stringify(DATA)};\n${client("common.js")}\n${client(file)}`;

const TOOLS = [
  {
    slug: "caption-generator", file: "caption.js", name: "Free Instagram Caption Generator for Business",
    short: "Caption generator", h1: "Free Instagram caption generator for small businesses",
    desc: "Write six ready-to-edit Instagram and Facebook captions in seconds. Pick your business, goal and tone. Free, no sign-up, nothing is stored.",
    lead: "Choose your business type, what you are posting about and your goal. Get six captions with a hook, a body, a call to action and hashtags.",
    how: ["Pick your business type, city and goal.", "Type what you are posting about, such as an offer or a new product.", "Press Write captions, then edit and copy the one you like."],
    tips: ["Start with a hook that names the customer or the benefit.", "Put one clear action at the end: book, DM, call or save.", "Add specifics such as price, time and place. Specific posts convert better than general ones."],
    faqs: [
      { q: "Is this caption generator free?", a: "Yes. It is free, needs no sign-up and runs in your browser. Nothing you type is stored." },
      { q: "Is it written by AI?", a: "These captions are built from tested templates, so they are instant and private. For posts written from your own Brand Profile and designed for you every week, use LOVIZA." },
      { q: "Can I use the captions on Instagram and Facebook?", a: "Yes. They work for Instagram, Facebook and LinkedIn. Edit them to add real details and your own voice." },
    ],
  },
  {
    slug: "hashtag-generator", file: "hashtag.js", name: "Free Instagram Hashtag Generator for India",
    short: "Hashtag generator", h1: "Free Instagram hashtag generator for local businesses in India",
    desc: "Get broad, local and intent hashtags for your business type and city, plus a ready-to-paste mix. Free, no sign-up.",
    lead: "Pick your business type and city to get hashtag sets for reach, local discovery and intent, plus a balanced mix you can paste straight into a post.",
    how: ["Choose your business type and city.", "Add your topic or business name if you like.", "Copy the ready-to-paste mix, or any group."],
    tips: ["Mix broad, local and specific tags in every post.", "Create a brand tag and use it every time.", "Rotate your sets, and keep the tags that bring real reach."],
    faqs: [
      { q: "How many hashtags should I use?", a: "A handful of relevant tags per post is a sensible range, roughly 3 to 10. Relevance matters more than the number. Test what works for your audience." },
      { q: "Do hashtags still work in 2026?", a: "They help people and platforms understand what a post is about, which can aid discovery, but they are no substitute for useful, well-made posts." },
      { q: "Are the hashtags specific to my city?", a: "Yes. Choosing a city adds city and neighbourhood hashtags that help nearby customers find you." },
    ],
  },
  {
    slug: "content-calendar-generator", file: "calendar.js", name: "Free Content Calendar Template (30 Days)",
    short: "30-day content calendar", h1: "Free 30-day social media content calendar template for small businesses",
    desc: "Generate a 30-day content calendar with post ideas, formats and platforms for your business type. Download as CSV or print. Free, no sign-up.",
    lead: "Pick your business type, start date and how often you want to post. Get a 30-day plan with a post idea, a format and a platform for each day.",
    how: ["Choose your business type and start date.", "Set how many posts a week you can manage and choose your platforms.", "Build the calendar, then download it as CSV or print it."],
    tips: ["Rotate five types of posts: educate, showcase, social proof, behind the scenes and offers.", "Plan festivals and offers at least two weeks ahead.", "Start with 3 posts a week and increase only if you can keep it up."],
    faqs: [
      { q: "How many posts should be in a 30-day calendar?", a: "Three to five posts a week is realistic for most small businesses. Consistency beats volume, so choose a rhythm you can keep." },
      { q: "Can I edit the calendar?", a: "Download the CSV and open it in Excel or Google Sheets to change ideas, dates and platforms." },
      { q: "Can LOVIZA create these posts for me?", a: "Yes. LOVIZA writes and designs a full week of posts from your Brand Profile, puts them in a calendar and can post for you." },
    ],
  },
  {
    slug: "website-content-audit", file: "audit.js", name: "Free Website Content Audit for Small Businesses",
    short: "Website content audit", h1: "Free website content audit: score your site in two minutes",
    desc: "Answer 20 quick questions about clarity, trust, local search, freshness and conversion. Get a score out of 100 and a prioritised fix list. Free.",
    lead: "Answer 20 yes-or-no questions about your website and online presence. You get a score out of 100 and a prioritised list of what to fix first.",
    how: ["Answer all 20 questions honestly.", "Press See my score.", "Work through the fix list, starting at the top."],
    tips: ["Fix clarity first. If visitors do not understand your offer quickly, nothing else matters.", "Real photos and reviews build more trust than any design change.", "Keep your website, Google Business Profile and social media saying the same thing."],
    faqs: [
      { q: "Does this tool scan my website?", a: "No. It is a self-check: you answer questions and it scores your answers. Nothing is sent anywhere." },
      { q: "What is a good score?", a: "80 or above means your site is doing its job. Between 55 and 79 there are clear gaps worth closing. Below 55, start with the first few fixes." },
      { q: "How often should I audit my website?", a: "Every three months is a good habit, or whenever you change your offer, prices or branding." },
    ],
  },
];

export function buildTools() {
  for (const t of TOOLS) {
    const p = `/tools/${t.slug}/`;
    const body = `
<section class="hero"><div class="eyebrow">Free tool</div><h1>${esc(t.h1)}</h1><p class="lead">${esc(t.lead)}</p></section>
<noscript><p class="note">This tool needs JavaScript to run in your browser.</p></noscript>
<div id="app"></div>
<section><h2>How to use it</h2><ol>${t.how.map((h) => `<li>${esc(h)}</li>`).join("")}</ol></section>
<section><h2>Tips</h2><ul>${t.tips.map((h) => `<li>${esc(h)}</li>`).join("")}</ul></section>
${ctaBlock("Skip the manual work", "LOVIZA writes, designs and schedules a full week of content from your Brand Profile, and can post it for you.")}
<section><h2>Frequently asked questions</h2>${faqHtml(t.faqs)}</section>
<section><h2>More free tools</h2><div class="grid">${TOOLS.filter((x) => x.slug !== t.slug).map((x) => `<a class="card" href="/tools/${x.slug}/"><span class="tag">Free tool</span><h3>${esc(x.short)}</h3></a>`).join("")}</div></section>`;
    write(
      p,
      page({
        path: p,
        title: `${t.name} | LOVIZA`,
        description: t.desc,
        schema: [
          { "@context": "https://schema.org", "@type": "WebApplication", name: t.name, url: `${SITE}${p}`, applicationCategory: "BusinessApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, provider: { "@id": `${SITE}/#org` }, dateModified: TODAY },
          faqSchema(t.faqs),
        ],
        crumbs: [["Home", "/"], ["Free tools", "/tools/"], [t.short, p]],
        body,
        script: script(t.file),
      }),
      { priority: 0.8 },
    );
  }
  const hub = `
<section class="hero"><div class="eyebrow">Free tools</div><h1>Free social media tools for small businesses</h1><p class="lead">Four free tools that run in your browser. No sign-up, and nothing you type is stored.</p></section>
<section><div class="grid">${TOOLS.map((x) => `<a class="card" href="/tools/${x.slug}/"><span class="tag">Free tool</span><h3>${esc(x.short)}</h3><p>${esc(x.lead)}</p></a>`).join("")}</div></section>
${ctaBlock()}`;
  write("/tools/", page({ path: "/tools/", title: "Free Social Media Tools for Small Businesses | LOVIZA", description: "Free caption generator, hashtag generator, 30-day content calendar and website content audit for small businesses in India. No sign-up.", schema: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Free social media tools", url: `${SITE}/tools/` }], crumbs: [["Home", "/"], ["Free tools", "/tools/"]], body: hub }), { priority: 0.8 });
}
