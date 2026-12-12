import { page, write, esc, faqHtml, faqSchema, ctaBlock, PRICES, SITE, TODAY } from "./shared.mjs";

const REVIEWED = "Last reviewed 12 December 2026. Other products change their features and pricing, so check their own websites for current details.";

const PAGES = [
  {
    slug: "loviza-vs-social-media-agency",
    other: "a social media agency",
    title: "LOVIZA vs Hiring a Social Media Agency: Cost and Fit for Small Businesses",
    desc: "A fair comparison of LOVIZA and a social media agency for small businesses in India: cost, speed, quality, control and who each one suits best.",
    tldr: `An agency gives you people: strategy calls, photoshoots and ad management. LOVIZA gives you a weekly content routine at a small fraction of the cost. Many small businesses use LOVIZA for the weekly posting and bring in a freelancer or agency only for shoots or ads.`,
    rows: [
      ["Who does the work", "AI writes and designs from your Brand Profile; you review", "A team of people, usually handling many clients"],
      ["Typical monthly cost", `${PRICES.starter.monthly} (Starter), ${PRICES.starter.yearly} paid yearly`, "Commonly in the tens of thousands of rupees for a full small-business package, less for a freelancer. Get the scope in writing."],
      ["Speed", "A week of content in minutes; edits are quick", "Usually days per round, with approvals"],
      ["Brand knowledge", "Uses your Brand Profile on every post", "Depends on the account manager and how much they learn about you"],
      ["Photos and video shoots", "Designs posters and reels; you add your own photos", "Can shoot at your location"],
      ["Paid ads", "Not the focus", "Often included or sold as an add-on"],
      ["Learning from results", "Reads post performance and adjusts next week", "Depends on the agency's reporting habits"],
      ["Best for", "Consistency on a small budget", "Brand campaigns, shoots, ads and hands-on strategy"],
    ],
    choosePro: ["You need posts to go out every week without chasing anyone.", "Your budget is a few thousand rupees a month, not tens of thousands.", "You want to see and approve each post quickly."],
    chooseOther: ["You want a person to visit your business and shoot photos or videos.", "You need a full campaign, influencer outreach or managed paid ads.", "You prefer a human strategist to talk through your growth."],
    faqs: [
      { q: "Is LOVIZA cheaper than a social media agency?", a: `Yes, by a wide margin for routine posting. LOVIZA plans start at ${PRICES.starter.monthly} a month. Agency packages vary, and many small-business packages are quoted in the tens of thousands of rupees a month.` },
      { q: "Can LOVIZA replace my agency completely?", a: "For weekly posts, posters, carousels, reels and blogs, often yes. For on-site shoots, influencer work or managed ads, you still need people. Many businesses keep a freelancer for those and use LOVIZA for the routine." },
      { q: "Do I still approve posts if I use LOVIZA?", a: "Yes. With Autopost off, nothing goes live until you review it. With Autopost on, LOVIZA publishes for you." },
    ],
  },
  {
    slug: "loviza-vs-chatgpt",
    other: "ChatGPT",
    title: "LOVIZA vs ChatGPT for Social Media: Which Should a Small Business Use?",
    desc: "ChatGPT is a general assistant; LOVIZA is built to run your weekly social media. Compare setup, effort, design, posting and learning for small businesses.",
    tldr: `ChatGPT is a flexible assistant that can write captions when you ask. LOVIZA is a system that plans, writes, designs and schedules your content every week from one Brand Profile. If you enjoy prompting and have the time, ChatGPT works. If you want the work done, LOVIZA saves the effort.`,
    rows: [
      ["How it works", "You set up a Brand Profile once; it generates a weekly calendar", "You write a prompt each time, or set up custom instructions or a project"],
      ["Effort each week", "Review and approve", "Prompt, edit, design, schedule and post yourself"],
      ["Finished posters and reels", "Included in the plan", "Mostly text; you design and assemble the rest elsewhere"],
      ["Scheduling and posting", "Built in; Autopost on Growth and above", "Not built in; you post using other tools"],
      ["Learning from post results", "Reads your post performance and adjusts", "Does not see your results unless you paste them in"],
      ["Brand consistency", "Brand Profile is applied to every post", "Depends on how well you set up instructions"],
      ["Cost", `From ${PRICES.starter.monthly} a month`, "A free tier exists, and paid plans cost more; check OpenAI for current pricing"],
      ["Best for", "Owners who want posts without doing the work", "Owners who like prompting and have time to assemble content"],
    ],
    choosePro: ["You do not want to write prompts every week.", "You want designed posters, carousels and reels, not only text.", "You want scheduling, posting and learning in one place."],
    chooseOther: ["You enjoy writing and editing and want full manual control.", "You need a general assistant for many tasks beyond social media.", "You already have design and scheduling tools you like."],
    faqs: [
      { q: "Can I just use ChatGPT for my social media?", a: "Yes, if you have the time. You will still need to design the posts, schedule them and post them yourself, and keep your brand details consistent from week to week." },
      { q: "Does LOVIZA use AI like ChatGPT?", a: "LOVIZA uses AI models to write and design your content, but it wraps them in a workflow: Brand Profile, weekly calendar, review, scheduling, posting and performance learning." },
      { q: "Is LOVIZA better than ChatGPT for captions?", a: "Caption quality depends on the inputs. LOVIZA writes from your Brand Profile on every post, so the voice stays consistent without extra prompting. ChatGPT can match it if you provide the same detail each time." },
    ],
  },
  {
    slug: "loviza-vs-canva",
    other: "Canva",
    title: "LOVIZA vs Canva for Social Media: Design Tool or Content Autopilot?",
    desc: "Canva is a design platform; LOVIZA plans, writes and designs your weekly content. Compare control, effort, scheduling and cost for small businesses in India.",
    tldr: `Canva gives you full control over design and is excellent when you know what you want to make. LOVIZA decides the weekly content plan, writes the captions and designs the posts for you. They can work together: use LOVIZA for the weekly routine and Canva when you want a custom design.`,
    rows: [
      ["What it is", "A weekly content system", "A design platform with templates, an editor and some AI tools"],
      ["Who decides what to post", "LOVIZA plans it from your Brand Profile", "You do"],
      ["Captions", "Written for every post", "AI writing is available; you prompt and edit"],
      ["Design control", "Designed for you; limited manual control", "Full control over every element"],
      ["Reels and video", "Included in the plan", "Video editing tools are available; you build each one"],
      ["Scheduling and posting", "Built in; Autopost on Growth and above", "A content planner can schedule to connected accounts"],
      ["Learning from results", "Adjusts next week from post performance", "Not its focus"],
      ["Best for", "Owners who want posts made for them each week", "Owners who like to design and want full control"],
    ],
    choosePro: ["You do not have the time or skill to design every post.", "You want a weekly plan, captions and designs without starting from a blank page.", "Consistency matters more than perfect custom design."],
    chooseOther: ["You enjoy designing and want pixel-level control.", "You need print designs, presentations or documents as well.", "You have a designer or someone on your team who creates content."],
    faqs: [
      { q: "Can I use Canva and LOVIZA together?", a: "Yes. Many owners let LOVIZA handle the weekly posts and use Canva for special designs such as a festival banner or a menu card." },
      { q: "Is LOVIZA a Canva alternative?", a: "For social media posts, partly. LOVIZA designs posters, carousels and reels from your Brand Profile, but it is not a general design editor. Canva remains better for custom layouts, print and presentations." },
      { q: "Which is easier for a beginner?", a: "LOVIZA, if the goal is a weekly stream of posts. It starts from your business details instead of a blank canvas." },
    ],
  },
  {
    slug: "loviza-vs-buffer",
    other: "Buffer",
    title: "LOVIZA vs Buffer: Content Creation or Scheduling? A Fair Comparison",
    desc: "Buffer schedules and publishes posts you create; LOVIZA creates the posts and schedules them. Compare features, effort and cost for small businesses.",
    tldr: `Buffer is a polished scheduling and analytics tool: you bring the content. LOVIZA creates the content from your Brand Profile and schedules it too. If you already have a steady supply of posts, Buffer is a strong choice. If creating content is your bottleneck, LOVIZA covers it.`,
    rows: [
      ["Main job", "Creates and schedules your content", "Schedules and publishes content you supply"],
      ["Who writes the posts", "LOVIZA, from your Brand Profile", "You, with optional AI assistance"],
      ["Posters, carousels and reels", "Created for you", "You make them elsewhere and upload them"],
      ["Scheduling and posting", "Built in; Autopost on Growth and above", "Core strength, with a wide set of channels"],
      ["Analytics", "Performance feeds back into next week's content", "Reporting on your published posts"],
      ["Team features", "Scale plan supports up to 20 brands", "Built for teams and multiple channels"],
      ["Cost", `From ${PRICES.starter.monthly} a month`, "A free plan and paid plans exist; check Buffer for current pricing"],
      ["Best for", "Owners who need the content made for them", "Owners and teams who already create content"],
    ],
    choosePro: ["Creating posts is what slows you down.", "You want captions, designs and scheduling from one place.", "You want a weekly plan built for you."],
    chooseOther: ["You already create your own content and need a dependable scheduler.", "You manage many channels and team members and want a mature workflow.", "You want a free plan to start with."],
    faqs: [
      { q: "Is LOVIZA a Buffer alternative?", a: "Partly. Both schedule and publish posts, but LOVIZA also writes and designs them. If you only need scheduling, Buffer may be enough." },
      { q: "Can I use LOVIZA content with Buffer?", a: "You can download or copy content from LOVIZA and schedule it elsewhere, though LOVIZA can also publish to your connected channels directly." },
      { q: "Which has better analytics?", a: "Buffer focuses on reporting for what you publish. LOVIZA uses performance results to shape the next week of content. They solve different problems." },
    ],
  },
];

export function buildCompare() {
  for (const p of PAGES) {
    const path = `/compare/${p.slug}/`;
    const body = `
<section class="hero"><div class="eyebrow">Comparison</div><h1>${esc(p.title.split(":")[0])}</h1>
<p class="lead">${esc(p.desc)}</p><p class="meta">${esc(REVIEWED)}</p></section>
<section><div class="answer"><p><strong>The short version:</strong> ${esc(p.tldr)}</p></div></section>
<section><h2>Side-by-side comparison</h2><div class="scroll"><table><thead><tr><th>&nbsp;</th><th>LOVIZA</th><th>${esc(p.other[0].toUpperCase() + p.other.slice(1))}</th></tr></thead><tbody>${p.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></div></section>
<section class="two"><div class="pro"><h2>Choose LOVIZA if</h2><ul>${p.choosePro.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div><div class="con"><h2>Choose ${esc(p.other)} if</h2><ul>${p.chooseOther.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></section>
<section><h2>What LOVIZA costs</h2><p>Starter is ${PRICES.starter.monthly} a month, or ${PRICES.starter.yearly} a month when paid yearly. Growth adds auto-posting and a second brand at ${PRICES.growth.monthly} a month (${PRICES.growth.yearly} yearly). Scale covers up to 20 brands at ${PRICES.scale.monthly} a month (${PRICES.scale.yearly} yearly). You can also generate a single week of content for ${PRICES.oneWeek}. <a href="/#pricing">See plans</a>.</p></section>
<section><h2>Frequently asked questions</h2>${faqHtml(p.faqs)}</section>
${ctaBlock("See what a week of LOVIZA content looks like")}
<section><h2>More comparisons</h2><div class="grid">${PAGES.filter((x) => x.slug !== p.slug).map((x) => `<a class="card" href="/compare/${x.slug}/"><span class="tag">Compare</span><h3>${esc(x.title.split(":")[0])}</h3></a>`).join("")}</div></section>`;
    write(
      path,
      page({
        path,
        title: p.title.slice(0, 80),
        description: p.desc,
        schema: [
          { "@context": "https://schema.org", "@type": "WebPage", name: p.title, url: `${SITE}${path}`, dateModified: TODAY, isPartOf: { "@id": `${SITE}/#org` } },
          faqSchema(p.faqs),
        ],
        crumbs: [["Home", "/"], ["Compare", "/compare/"], [p.title.split(":")[0], path]],
        body,
      }),
      { priority: 0.8 },
    );
  }
  const hub = `
<section class="hero"><div class="eyebrow">Compare</div><h1>LOVIZA compared with the alternatives</h1>
<p class="lead">Fair comparisons, including when the other option is the better choice.</p></section>
<section><div class="grid">${PAGES.map((x) => `<a class="card" href="/compare/${x.slug}/"><span class="tag">Compare</span><h3>${esc(x.title.split(":")[0])}</h3><p>${esc(x.desc)}</p></a>`).join("")}</div></section>
<section><p>Looking for a list of options instead? See <a href="/best/">the best social media tools for small businesses</a>.</p></section>
${ctaBlock()}`;
  write("/compare/", page({ path: "/compare/", title: "LOVIZA Comparisons: Agency, ChatGPT, Canva and Buffer", description: "Compare LOVIZA with a social media agency, ChatGPT, Canva and Buffer. Fair, side-by-side comparisons for small businesses in India.", schema: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "LOVIZA comparisons", url: `${SITE}/compare/` }], crumbs: [["Home", "/"], ["Compare", "/compare/"]], body: hub }), { priority: 0.8 });
}
