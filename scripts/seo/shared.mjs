// Shared layout, schema helpers and constants for the generated SEO pages.
// Run `npm run seo` to regenerate everything under public/. Source of truth lives in scripts/seo/*.
import fs from "node:fs";
import path from "node:path";

export const SITE = "https://loviza.click";
export const AUTH_URL = "https://app.loviza.click/auth";
export const TODAY = "2026-12-12";
export const OG_IMAGE = `${SITE}/og-image.png`;
export const PUBLIC = path.resolve("public");

// Prices mirror src/lib/plans.ts (INR per month).
export const PRICES = {
  starter: { monthly: "₹2,499", yearly: "₹1,499" },
  growth: { monthly: "₹4,165", yearly: "₹2,499" },
  scale: { monthly: "₹41,665", yearly: "₹24,999" },
  oneWeek: "₹500",
};

export const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
export const slug = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const registry = []; // every generated URL, for the sitemap

export function write(urlPath, html, meta = {}) {
  // urlPath: "/for/salon-in-pune/" (directory index) or "/blog/post.html" (file)
  const file = urlPath.endsWith("/")
    ? path.join(PUBLIC, urlPath, "index.html")
    : path.join(PUBLIC, urlPath);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  registry.push({ url: urlPath, lastmod: meta.lastmod ?? TODAY, priority: meta.priority ?? 0.6, changefreq: meta.changefreq ?? "monthly" });
}

export const breadcrumbSchema = (crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map(([name, p], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE}${p}`,
  })),
});

export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "LOVIZA",
  legalName: "Sharidhs Tech Solutions",
  url: SITE,
  logo: `${SITE}/icon-512.png`,
};

export function faqHtml(faqs) {
  return `<div class="faq">${faqs
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join("")}</div>`;
}

export function ctaBlock(title = "Want this done for you every week?", text = "Set up your Brand Profile once. LOVIZA writes, designs and schedules your posts, and can post them for you.") {
  return `<aside class="cta"><div><h2>${esc(title)}</h2><p>${esc(text)}</p></div><a class="btn" href="${AUTH_URL}" rel="nofollow">Start with LOVIZA</a></aside>`;
}

const CSS = `
:root{--ink:#000;--ink-2:#0c0c0c;--ink-3:#161616;--paper:#f3eedf;--dim:#c9c2ac;--gold:#e3a83b;--coral:#ff6b4a;--sage:#8fa69c;--line:rgba(243,238,223,.14);--r:14px}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{background:var(--ink);color:var(--paper);font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;-webkit-font-smoothing:antialiased;line-height:1.65;overflow-x:hidden}
a{color:inherit}
.wrap{max-width:1080px;margin:0 auto;padding:0 22px}.narrow{max-width:780px;margin:0 auto;padding:0 22px}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:560;letter-spacing:-.01em;line-height:1.15}
header.top{position:sticky;top:0;z-index:20;background:rgba(0,0,0,.86);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header.top .in{display:flex;align-items:center;justify-content:space-between;padding:14px 22px;max-width:1080px;margin:0 auto;gap:16px}
.logo{font-family:Fraunces,Georgia,serif;font-weight:650;font-size:21px;text-decoration:none}.logo span{color:var(--gold)}
nav.links{display:flex;gap:22px;font-size:14px;color:var(--sage);flex-wrap:wrap}nav.links a{text-decoration:none}nav.links a:hover{color:var(--paper)}
.btn{display:inline-block;background:var(--gold);color:#000;padding:12px 22px;border-radius:100px;font-weight:600;font-size:15px;text-decoration:none;border:0;cursor:pointer;font-family:inherit}
.btn:hover{background:#f0ba54}.btn.ghost{background:transparent;color:var(--paper);border:1px solid var(--line)}.btn.ghost:hover{border-color:var(--sage)}.btn.sm{padding:8px 16px;font-size:13px}
@media(max-width:760px){nav.links{display:none}}
.crumbs{font-size:13px;color:var(--sage);padding:22px 0 0}.crumbs a{text-decoration:none}.crumbs a:hover{color:var(--paper)}
.eyebrow{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin:26px 0 12px}
.hero{padding:6px 0 28px}.hero h1{font-size:clamp(30px,5vw,50px);max-width:820px}.hero .lead{color:var(--dim);font-size:18px;max-width:700px;margin:16px 0 24px}
.meta{font-size:13px;color:var(--sage);margin-top:10px}
main section{padding:30px 0}main h2{font-size:clamp(22px,3vw,30px);margin-bottom:14px}main h3{font-size:19px;margin:22px 0 8px}
main p{color:var(--dim);margin-bottom:14px}main p strong,main li strong{color:var(--paper)}
main ul,main ol{margin:0 0 16px 22px;color:var(--dim)}main li{margin-bottom:8px}
.answer{background:var(--ink-2);border:1px solid var(--line);border-left:3px solid var(--gold);border-radius:var(--r);padding:18px 20px;margin:6px 0 20px;color:var(--paper)}
.answer p{color:var(--paper);margin:0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.card{display:block;background:var(--ink-2);border:1px solid var(--line);border-radius:var(--r);padding:20px;text-decoration:none;transition:border-color .15s,transform .15s}
a.card:hover{border-color:var(--sage);transform:translateY(-2px)}
.card h3{margin:0 0 6px;font-size:18px}.card p{margin:0;font-size:14.5px}.tag{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);margin-bottom:8px;display:block}
table{width:100%;border-collapse:collapse;margin:8px 0 22px;font-size:14.5px;background:var(--ink-2);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
th,td{padding:12px 14px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}th{color:var(--gold);font-weight:600;font-size:13px;letter-spacing:.04em;text-transform:uppercase;background:var(--ink-3)}td{color:var(--dim)}td:first-child{color:var(--paper);font-weight:500}tr:last-child td{border-bottom:0}
.scroll{overflow-x:auto}
.example{background:var(--ink-2);border:1px solid var(--line);border-radius:var(--r);padding:16px 18px;margin:0 0 12px}.example .who{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--gold);letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px}.example p{color:var(--paper);margin:0;white-space:pre-line;font-size:15px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 16px}.chip{border:1px solid var(--line);border-radius:100px;padding:5px 12px;font-size:13px;color:var(--dim);background:var(--ink-2)}
.faq details{background:var(--ink-2);border:1px solid var(--line);border-radius:12px;margin-bottom:10px;padding:0 18px}.faq summary{cursor:pointer;padding:15px 0;font-weight:600;color:var(--paper);list-style:none}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:'+';float:right;color:var(--gold)}.faq details[open] summary::after{content:'−'}.faq p{padding:0 0 16px;margin:0}
.cta{display:flex;gap:20px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:linear-gradient(135deg,#1a1405,#0c0c0c);border:1px solid var(--gold);border-radius:var(--r);padding:26px 28px;margin:30px 0}
.cta h2{font-size:24px;margin:0 0 6px}.cta p{margin:0;max-width:540px}
.note{font-size:13px;color:var(--sage);border-top:1px solid var(--line);margin-top:26px;padding-top:14px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:760px){.two{grid-template-columns:1fr}}
.pro{border-left:3px solid var(--sage);padding-left:14px}.con{border-left:3px solid var(--coral);padding-left:14px}
footer.bot{border-top:1px solid var(--line);margin-top:30px;padding:36px 0 44px;color:var(--sage);font-size:14px}
footer.bot .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:24px;margin-bottom:24px}
footer.bot h4{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--paper);margin-bottom:10px}
footer.bot a{display:block;text-decoration:none;margin-bottom:6px}footer.bot a:hover{color:var(--paper)}
/* tools */
.tool{background:var(--ink-2);border:1px solid var(--line);border-radius:var(--r);padding:22px;margin:10px 0 24px}
.tool label{display:block;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--dim);margin:14px 0 6px}
.tool input,.tool select,.tool textarea{width:100%;background:#000;border:1px solid var(--line);border-radius:8px;padding:11px 12px;color:var(--paper);font-family:inherit;font-size:15px;outline:none}
.tool input:focus,.tool select:focus,.tool textarea:focus{border-color:var(--gold)}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}@media(max-width:700px){.fields{grid-template-columns:1fr}}
.out{margin-top:20px}.out .example{position:relative}.copy{position:absolute;top:10px;right:10px}
.bar{height:10px;background:#000;border:1px solid var(--line);border-radius:100px;overflow:hidden;margin:10px 0}.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--coral),var(--gold));width:0;transition:width .4s}
.q{padding:12px 0;border-bottom:1px solid var(--line)}.q p{color:var(--paper);margin:0 0 8px}.opts{display:flex;gap:8px;flex-wrap:wrap}.opts label{margin:0;display:inline-flex;gap:6px;align-items:center;text-transform:none;letter-spacing:0;font-family:inherit;font-size:14px;color:var(--dim);border:1px solid var(--line);border-radius:100px;padding:6px 14px;cursor:pointer}.opts input{width:auto}
@media print{header.top,footer.bot,.cta,.noprint{display:none}body{background:#fff;color:#000}td,th,p,li{color:#000!important}}
`;

const NAV = [
  ["/#pricing", "Pricing"],
  ["/tools/", "Free tools"],
  ["/compare/", "Compare"],
  ["/blog/", "Blog"],
  ["/faq/", "FAQ"],
];

const FOOT_COLS = [
  ["Free tools", [["/tools/caption-generator/", "Caption generator"], ["/tools/hashtag-generator/", "Hashtag generator"], ["/tools/content-calendar-generator/", "30-day content calendar"], ["/tools/website-content-audit/", "Website content audit"]]],
  ["Compare", [["/compare/loviza-vs-social-media-agency/", "LOVIZA vs agency"], ["/compare/loviza-vs-chatgpt/", "LOVIZA vs ChatGPT"], ["/compare/loviza-vs-canva/", "LOVIZA vs Canva"], ["/compare/loviza-vs-buffer/", "LOVIZA vs Buffer"]]],
  ["Content for", [["/for/", "By business type & city"], ["/best/", "Best tools"], ["/blog/", "Blog"], ["/faq/", "FAQ"]]],
  ["LOVIZA", [["/", "Home"], ["/how-it-works", "How it works"], ["/terms-of-service.html", "Terms"], ["/privacy-policy.html", "Privacy"]]],
];

// Same cookie-free counter the React pages use, so these pages show up in the admin Traffic tab.
const TRACK = `(function(){try{if(navigator.doNotTrack==="1")return;var E="https://app.loviza.click/api/public/track";var g=function(s,k){try{var v=s.getItem(k);if(!v){v=(crypto.randomUUID?crypto.randomUUID():Date.now().toString(16)+Math.random().toString(16).slice(2));s.setItem(k,v)}return v}catch(e){return Math.random().toString(16).slice(2)}};var id=g({getItem:function(){return null},setItem:function(){}},"x");var vid=g(localStorage,"loviza_vid"),sid=g(sessionStorage,"loviza_sid");var t0=Date.now(),shown=0,since=document.visibilityState==="visible"?Date.now():null;var dev=/Mobi|Android|iPhone/i.test(navigator.userAgent)?(/iPad|Tablet/i.test(navigator.userAgent)?"tablet":"mobile"):"desktop";var send=function(type,fin){var secs=Math.round((shown+(since?Date.now()-since:0))/1000);var b=JSON.stringify({type:type,site:"landing",id:id,vid:vid,sid:sid,path:location.pathname,referrer:document.referrer,device:dev,seconds:secs});try{if(fin&&navigator.sendBeacon)navigator.sendBeacon(E,new Blob([b],{type:"text/plain"}));else fetch(E,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}}).catch(function(){})}catch(e){}};send("view");setInterval(function(){send("ping")},15000);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"){if(since)shown+=Date.now()-since;since=null;send("ping",true)}else since=Date.now()});addEventListener("pagehide",function(){send("ping",true)})}catch(e){}})();`;

export function page({ path: urlPath, title, description, type = "website", schema = [], body, crumbs = [], script = "", published, modified }) {
  const url = `${SITE}${urlPath}`;
  const crumbHtml = crumbs.length
    ? `<div class="crumbs">${crumbs.map(([n, p], i) => (i === crumbs.length - 1 ? esc(n) : `<a href="${p}">${esc(n)}</a>`)).join(" › ")}</div>`
    : "";
  const allSchema = [...schema];
  if (crumbs.length) allSchema.push(breadcrumbSchema(crumbs.map(([n, p]) => [n, p])));
  const head = `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="LOVIZA">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico?v=2" type="image/x-icon">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<meta name="theme-color" content="#000000">
<meta property="og:type" content="${type === "article" ? "article" : "website"}">
<meta property="og:site_name" content="LOVIZA">
<meta property="og:locale" content="en_IN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${OG_IMAGE}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${OG_IMAGE}">
${published ? `<meta property="article:published_time" content="${published}">\n<meta property="article:modified_time" content="${modified ?? published}">` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,450;9..144,560;9..144,650&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
${allSchema.map(jsonLd).join("\n")}
<style>${CSS}</style>
</head>`;
  const header = `<header class="top"><div class="in"><a class="logo" href="/">LOVIZA<span>AI</span></a><nav class="links">${NAV.map(([h, n]) => `<a href="${h}">${n}</a>`).join("")}</nav><a class="btn sm" href="${AUTH_URL}" rel="nofollow">Get started</a></div></header>`;
  const footer = `<footer class="bot"><div class="wrap"><div class="cols">${FOOT_COLS.map(([h, links]) => `<div><h4>${h}</h4>${links.map(([p, n]) => `<a href="${p}">${n}</a>`).join("")}</div>`).join("")}</div><div>© 2026 Sharidhs Tech Solutions · LOVIZA. All rights reserved.</div></div></footer>`;
  return `${head}
<body>
${header}
<main><div class="wrap">${crumbHtml}${body}</div></main>
${footer}
<script>${TRACK}</script>
${script ? `<script>${script}</script>` : ""}
</body>
</html>
`;
}
