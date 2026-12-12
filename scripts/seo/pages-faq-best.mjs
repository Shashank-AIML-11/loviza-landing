import { page, write, esc, faqHtml, faqSchema, ctaBlock, PRICES, SITE, TODAY } from "./shared.mjs";

const FAQ_GROUPS = [
  ["About LOVIZA", [
    { q: "What is LOVIZA?", a: "LOVIZA is an AI tool for small businesses that writes, designs and schedules social media content from one Brand Profile: posts, posters, carousels, reels and blogs. It can also publish for you on plans that include Autopost, and it learns from how your posts perform." },
    { q: "Who is LOVIZA for?", a: "Small business owners without a marketing team, such as salons, cafés, gyms, clinics, boutiques, coaching institutes, real estate agents and bakeries, as well as freelancers and agencies managing several brands." },
    { q: "Which platforms does LOVIZA support?", a: "LOVIZA creates content for Instagram, Facebook, LinkedIn and YouTube, and publishes to your connected channels on plans that include posting." },
    { q: "Can LOVIZA write content in Hindi?", a: "Yes. Content can be in English or Hindi, and each piece stays in one language." },
    { q: "Is LOVIZA a social media management tool for small businesses in India?", a: "Yes. It is built for owners who do not have a marketing team, and priced in rupees." },
  ]],
  ["How it works", [
    { q: "What happens after I set up my Brand Profile?", a: "With Auto-Generate on, LOVIZA writes your content ahead of each week and stores it in your weekly calendar. With it off, you click Generate Content whenever you want a new batch." },
    { q: "Can I review content before it is posted?", a: "Yes. With Autopost off, nothing is posted until you review it. Reviewed cards move to Reviewed - Ready to Post, and you post the ones you want. With Autopost on, LOVIZA publishes for you." },
    { q: "Can I edit or reject a generated post?", a: "Yes. During review you can regenerate the text of a card or reject it. You can also add your own photos and details." },
    { q: "How does LOVIZA learn what works for my brand?", a: "After posts go live, LOVIZA reads the results your channels report, such as likes, comments, shares and reach. It notes which hooks, formats and posting times did best for your brand and leans next week's content towards them. Every brand learns separately." },
    { q: "Will my content look like generic AI content?", a: "LOVIZA writes from your own Brand Profile: your products, audience, tone, focus words and banned words. Review and add your own photos for the moments that matter." },
  ]],
  ["Pricing", [
    { q: "How much does LOVIZA cost?", a: `Starter is ${PRICES.starter.monthly} a month, or ${PRICES.starter.yearly} a month when paid yearly. Growth is ${PRICES.growth.monthly} a month (${PRICES.growth.yearly} yearly) and adds auto-posting and a second brand. Scale is ${PRICES.scale.monthly} a month (${PRICES.scale.yearly} yearly) for up to 20 brands.` },
    { q: "Can I try LOVIZA for one week?", a: `Yes. You can generate one week of content once for ${PRICES.oneWeek}.` },
    { q: "Is there a discount for paying yearly?", a: "Yes. Paying for the whole year brings the monthly price down by about 40%." },
    { q: "Do I need an agency if I use LOVIZA?", a: "Most small businesses use LOVIZA instead of a monthly agency package. Keep a freelancer or agency for on-site shoots, influencer work or managed ads." },
  ]],
  ["Social media basics", [
    { q: "How often should a small business post on social media?", a: "Three to five posts a week on Instagram and Facebook is a good target, plus Stories when you can. Consistency matters more than volume." },
    { q: "What is the best time to post on Instagram in India?", a: "Test mornings, lunch time and evenings, then use your Instagram Insights to see when your own followers are online." },
    { q: "What should a small business post about?", a: "Rotate five types: educate, showcase, social proof, behind the scenes and offers." },
    { q: "Can ChatGPT run my social media?", a: "It can write captions and ideas, but you still design, schedule and post yourself. A tool like LOVIZA handles the whole workflow." },
    { q: "Do I need a Google Business Profile?", a: "If customers search for you locally, yes. It is free, and keeping it accurate and active helps nearby customers find and trust you." },
  ]],
];

const BEST = [
  {
    slug: "best-social-media-management-tools-for-small-business-india",
    title: "Best Social Media Management Tools for Small Businesses in India (2026)",
    desc: "A fair look at tools for running small business social media in India: LOVIZA, Buffer, Canva, Hootsuite, Later, Meta Business Suite and ChatGPT, and who each suits.",
    answer: "For done-for-you weekly content, LOVIZA is built for it. For scheduling content you already have, Buffer, Later and Meta Business Suite are strong. For design control, use Canva. For writing help, ChatGPT is useful. Many small businesses combine two.",
    items: [
      { name: "LOVIZA", best: "Owners who want the content made for them", pros: "Writes, designs and schedules a weekly calendar from one Brand Profile, can post for you on Growth and above, learns from results, supports English and Hindi.", limits: "Not a general design editor. Does not shoot photos or manage paid ads.", url: "/" },
      { name: "Buffer", best: "Scheduling content you already create", pros: "Clean scheduling and publishing across many channels, with reporting.", limits: "You supply the content." },
      { name: "Canva", best: "Designing your own posts", pros: "Flexible templates and full design control, plus scheduling features.", limits: "You decide what to make and build each post." },
      { name: "Hootsuite", best: "Teams that need a large, mature management suite", pros: "Broad features for scheduling, monitoring and team workflows.", limits: "Built for larger teams, and can be more than a small business needs." },
      { name: "Later", best: "Visual planning for Instagram", pros: "A visual planner for arranging and scheduling posts.", limits: "You supply the content." },
      { name: "Meta Business Suite", best: "Free scheduling for Facebook and Instagram", pros: "Free, official and built into the platforms.", limits: "Limited to Meta platforms, and no content creation." },
      { name: "ChatGPT", best: "Writing help and brainstorming", pros: "Flexible, low-cost assistance for captions and ideas.", limits: "No built-in design, scheduling or publishing." },
    ],
  },
  {
    slug: "best-ai-tools-for-instagram-content",
    title: "Best AI Tools for Instagram Content for Small Businesses (2026)",
    desc: "AI tools that help small businesses create Instagram content, from captions to designed posts and reels, with what each does well and where it falls short.",
    answer: "For a full weekly workflow (plan, write, design, schedule), LOVIZA covers it. For captions and ideas, ChatGPT is flexible. For custom designs with AI help, Canva is strong. For scheduling with AI-assisted ideas, Buffer is a good fit.",
    items: [
      { name: "LOVIZA", best: "A complete weekly workflow for Instagram", pros: "Plans a calendar, writes captions, designs posts, carousels and reels, schedules and can publish, and learns from performance.", limits: "Less manual control over each design than a general editor.", url: "/" },
      { name: "ChatGPT", best: "Captions, ideas and scripts", pros: "Flexible and quick when you provide good details.", limits: "You design, schedule and publish elsewhere." },
      { name: "Canva", best: "Custom designs with AI assistance", pros: "Strong design tools and templates, with AI features.", limits: "You plan and build each post." },
      { name: "Buffer", best: "Scheduling with AI-assisted ideas", pros: "Reliable scheduling and an AI assistant for drafting.", limits: "Does not design the posts." },
    ],
  },
  {
    slug: "best-social-media-schedulers-for-small-business",
    title: "Best Social Media Schedulers for Small Businesses (2026)",
    desc: "Compare social media schedulers for small businesses: Meta Business Suite, Buffer, Later, Hootsuite and LOVIZA, with who each is best for.",
    answer: "If you already have content, Meta Business Suite is free for Facebook and Instagram, and Buffer or Later add more channels and polish. If you also need the content created, LOVIZA schedules and publishes what it makes.",
    items: [
      { name: "Meta Business Suite", best: "Free scheduling for Facebook and Instagram", pros: "Official, free and built in.", limits: "Meta platforms only." },
      { name: "Buffer", best: "Simple scheduling across many channels", pros: "Easy to use with clear reporting.", limits: "You supply the content." },
      { name: "Later", best: "Visual Instagram planning", pros: "A visual grid planner.", limits: "You supply the content." },
      { name: "Hootsuite", best: "Larger teams", pros: "Extensive features for teams.", limits: "More than most small businesses need." },
      { name: "LOVIZA", best: "Content creation plus scheduling", pros: "Creates the weekly content and schedules or publishes it for you.", limits: "Autopost is on Growth and above.", url: "/" },
    ],
  },
  {
    slug: "social-media-agency-alternatives-in-india",
    title: "Social Media Agency Alternatives for Small Businesses in India",
    desc: "Options other than a monthly agency package: freelancers, an in-house helper, DIY with templates, AI tools, and a hybrid, with costs and trade-offs.",
    answer: "If an agency is too costly, consider a freelancer for a few posts a week, an AI tool such as LOVIZA for the weekly routine, or a hybrid: AI for posting and a freelancer for photo shoots.",
    items: [
      { name: "Freelancer", best: "A few posts a week with a personal touch", pros: "More affordable than an agency and flexible.", limits: "Quality and availability vary." },
      { name: "In-house helper or intern", best: "Businesses with daily content moments", pros: "Close to your business and quick to respond.", limits: "Needs training and management." },
      { name: "DIY with templates", best: "Owners who enjoy creating content", pros: "Lowest cost and full control.", limits: "Takes time every week." },
      { name: "LOVIZA", best: "Consistent weekly content on a small budget", pros: `From ${PRICES.starter.monthly} a month, with content written, designed and scheduled for you.`, limits: "No on-site shoots or managed ads.", url: "/" },
      { name: "Hybrid", best: "Most small businesses", pros: "AI for the routine, and a freelancer for shoots or ads.", limits: "Needs some coordination." },
    ],
  },
];

export function buildFaqBest() {
  // FAQ
  const all = FAQ_GROUPS.flatMap(([, q]) => q);
  const faqBody = `
<section class="hero"><div class="eyebrow">FAQ</div><h1>LOVIZA frequently asked questions</h1><p class="lead">Answers about how LOVIZA works, what it costs and how to get more from your social media.</p></section>
${FAQ_GROUPS.map(([g, q]) => `<section><h2>${esc(g)}</h2>${faqHtml(q)}</section>`).join("")}
${ctaBlock()}`;
  write("/faq/", page({ path: "/faq/", title: "LOVIZA FAQ: Pricing, How It Works and Social Media Basics", description: "Answers to common questions about LOVIZA: what it is, how it works, pricing, languages, posting, and social media basics for small businesses.", schema: [faqSchema(all)], crumbs: [["Home", "/"], ["FAQ", "/faq/"]], body: faqBody }), { priority: 0.8 });

  // best pages
  for (const b of BEST) {
    const p = `/best/${b.slug}/`;
    const body = `
<section class="hero"><div class="eyebrow">Best tools</div><h1>${esc(b.title)}</h1><p class="meta">Last reviewed 12 December 2026. Products change, so check each website for current features and pricing.</p></section>
<section><div class="answer"><p><strong>Short answer:</strong> ${esc(b.answer)}</p></div>
<p><strong>A note on bias:</strong> LOVIZA is our product. We list it alongside the alternatives and state what it does not do, so you can judge for yourself.</p></section>
<section><h2>How we compared them</h2><ul><li>Who does the work: you, a tool or a person.</li><li>What is included: writing, design, scheduling, posting and learning.</li><li>Fit for a small business: effort, cost and ease.</li></ul></section>
<section><h2>The options</h2>${b.items.map((i, n) => `<div class="card" style="margin-bottom:12px"><span class="tag">${n + 1}. Best for: ${esc(i.best)}</span><h3>${i.url ? `<a href="${i.url}" style="text-decoration:none">${esc(i.name)}</a>` : esc(i.name)}</h3><p><strong>Strengths:</strong> ${esc(i.pros)}</p><p style="margin-top:6px"><strong>Limits:</strong> ${esc(i.limits)}</p></div>`).join("")}</section>
${ctaBlock()}
<section><h2>Related</h2><div class="grid"><a class="card" href="/compare/"><h3>LOVIZA comparisons</h3><p>Agency, ChatGPT, Canva and Buffer</p></a><a class="card" href="/tools/"><h3>Free tools</h3><p>Captions, hashtags, calendar, audit</p></a>${BEST.filter((x) => x.slug !== b.slug).slice(0, 2).map((x) => `<a class="card" href="/best/${x.slug}/"><h3>${esc(x.title.replace(" (2026)", ""))}</h3></a>`).join("")}</div></section>`;
    write(p, page({ path: p, title: b.title.slice(0, 80), description: b.desc, schema: [{ "@context": "https://schema.org", "@type": "ItemList", name: b.title, itemListElement: b.items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name })) }, { "@context": "https://schema.org", "@type": "WebPage", name: b.title, url: `${SITE}${p}`, dateModified: TODAY }], crumbs: [["Home", "/"], ["Best tools", "/best/"], [b.title, p]], body }), { priority: 0.7 });
  }
  const hub = `
<section class="hero"><div class="eyebrow">Best tools</div><h1>Best tools for small business social media</h1><p class="lead">Honest roundups, including when another tool is the better choice.</p></section>
<section><div class="grid">${BEST.map((x) => `<a class="card" href="/best/${x.slug}/"><span class="tag">Roundup</span><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></a>`).join("")}</div></section>
${ctaBlock()}`;
  write("/best/", page({ path: "/best/", title: "Best Social Media Tools for Small Businesses | LOVIZA", description: "Roundups of the best social media management, AI content and scheduling tools for small businesses in India, with honest strengths and limits.", schema: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Best tools", url: `${SITE}/best/` }], crumbs: [["Home", "/"], ["Best tools", "/best/"]], body: hub }), { priority: 0.7 });
}
