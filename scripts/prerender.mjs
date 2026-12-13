// Runs after `vite build`: renders each page to static HTML so search engines
// and link previews see real content, titles and structured data without
// running JavaScript. The browser then hydrates the same markup.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SITE = "https://loviza.click";
const OG_IMAGE = `${SITE}/og-image.png`;
const dist = path.resolve("dist");
const ssrEntry = path.resolve("dist-ssr/entry-server.js");
const { render, PLANS, FAQS } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LOVIZA",
  alternateName: ["LOVIZA AI", "LOVIZAAI"],
  legalName: "Sharidhs Tech Solutions",
  url: SITE,
  logo: `${SITE}/icon-512.png`,
  description: "LOVIZA is an AI tool that writes, designs and schedules social media content for small businesses in India, in English or Hindi.",
  areaServed: "IN",
  founder: { "@type": "Person", name: "Shashank Bawane", jobTitle: "Founder", sameAs: ["https://www.youtube.com/@shashank8811"] },
  parentOrganization: { "@type": "Organization", name: "Sharidhs Tech Solutions", address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" } },
  sameAs: [
    "https://www.instagram.com/loviza.ai.brandpilot/",
    "https://www.facebook.com/profile.php?id=61593264536504",
    "https://www.youtube.com/@shashank8811",
  ],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "admin@loviza.click", availableLanguage: ["English", "Hindi"] },
};
const BUILT_ON = new Date().toISOString().slice(0, 10);
const website = { "@context": "https://schema.org", "@type": "WebSite", name: "LOVIZA", alternateName: ["LOVIZA AI", "LOVIZAAI"], url: `${SITE}/`, inLanguage: "en-IN", publisher: { "@type": "Organization", name: "LOVIZA", url: SITE }, dateModified: BUILT_ON };
const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "LOVIZA",
  alternateName: ["LOVIZA AI", "LOVIZAAI"],
  url: `${SITE}/`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: ["en-IN", "hi-IN"],
  author: { "@type": "Organization", name: "LOVIZA", url: SITE },
  dateModified: BUILT_ON,
  description:
    "LOVIZA writes, designs and schedules social posts, posters, reels and blogs in your brand's voice from one brand profile.",
  offers: PLANS.map((p) => ({
    "@type": "Offer",
    name: p.name,
    price: String(p.priceMonthly),
    priceCurrency: "INR",
    url: `${SITE}/#pricing`,
  })),
};
const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const pages = [
  {
    route: "/",
    out: "index.html",
    title: "LOVIZA: AI social media content for Indian small businesses",
    description:
      "Paste your website once. LOVIZA writes, designs and schedules Instagram posts, reels and blogs in your voice, in English or Hindi. From ₹1,499/month.",
    schema: [organization, website, software, faq],
  },
  {
    route: "/how-it-works",
    out: "how-it-works/index.html",
    title: "How LOVIZA works: from brand profile to scheduled posts",
    description:
      "See how LOVIZA turns one brand profile into a month of posts, reels and blogs: it learns your brand, generates content, schedules it and learns from results.",
    schema: [organization],
  },
];

for (const page of pages) {
  const url = `${SITE}${page.route}`;
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="author" content="LOVIZA" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="LOVIZA" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="LOVIZA: AI marketing content on autopilot" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...page.schema.map(jsonLd),
  ].join("\n    ");
  const dims = JSON.parse(fs.readFileSync(path.resolve("scripts/image-dims.json"), "utf8"));
  const withDims = (h) =>
    h.replace(/<img\b([^>]*?)\bsrc="\/images\/([^"]+?)([^\/"]+\.webp)"([^>]*?)>/g, (m, a, dir, f, b) => {
      const d = dims[f];
      if (!d || /\bwidth=/.test(m)) return m;
      return `<img${a}src="/images/${dir}${f}" width="${d[0]}" height="${d[1]}"${b}>`;
    });
  const html0 = template
    .replace("<!--app-head-->", head)
    .replace('<div id="root">', `<div id="root" data-path="${page.route}">`)
    .replace("<!--app-html-->", render(page.route));
  const html = withDims(html0);
  const file = path.join(dist, page.out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`prerendered ${page.route} -> dist/${page.out} (${html.length} bytes)`);
}
fs.rmSync(path.resolve("dist-ssr"), { recursive: true, force: true });
