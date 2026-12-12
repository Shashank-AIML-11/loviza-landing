import fs from "node:fs";
import path from "node:path";
import { page, write, esc, faqHtml, faqSchema, ctaBlock, PRICES, SITE, TODAY, PUBLIC } from "./shared.mjs";

// Each post: answer-first summary, sections, FAQ. Guidance is general best practice, not invented statistics.
export const POSTS = [
  {
    slug: "how-often-should-a-small-business-post-on-social-media", tag: "Strategy", mins: 5,
    title: "How Often Should a Small Business Post on Social Media?",
    desc: "A practical posting schedule for small businesses: how often to post on Instagram, Facebook and LinkedIn, and why consistency matters more than volume.",
    answer: "Most small businesses do well with three to five posts a week on Instagram and Facebook, and one to three on LinkedIn, plus Stories when time allows. Choose a rhythm you can keep for months. A steady schedule beats a burst of daily posts that stops after two weeks.",
    sections: [
      { h: "A realistic schedule by platform", ul: ["Instagram: 3 to 5 feed posts a week, including at least one Reel. Add Stories on days you can.", "Facebook: 3 to 4 posts a week. Reuse your Instagram content, adjusting the caption.", "LinkedIn: 1 to 3 posts a week if you sell to other businesses or want to hire.", "YouTube Shorts: 1 to 3 a week if you already make short videos.", "Google Business Profile: a short update or offer every week or two."] },
      { h: "Why consistency matters more than volume", p: ["Followers and platforms both respond to a reliable pattern. Posting every day for two weeks and then disappearing for a month does more harm than posting three times a week all year.", "If you can only manage two posts a week, post two. Raise the number only when you can keep it up without strain."] },
      { h: "What to post across the week", p: ["Rotate five types of posts so your feed does not feel like one long advertisement:"], ul: ["Educate: a tip, a how-to or an answer to a common question.", "Showcase: your product, service or best work.", "Social proof: a customer review or result, with permission.", "Behind the scenes: your team, process or workspace.", "Offer: a clear reason to act now, with a deadline."] },
      { h: "Signs you are posting too much or too little", ul: ["Too much: engagement falls, posts feel repetitive and you dread making them.", "Too little: followers forget you, and enquiries come only when you post.", "Just right: you can keep the schedule during your busiest week."] },
      { h: "How to keep it going", p: ["Batch your content once a week. Write and design the week's posts in one sitting, then schedule them. A content calendar helps, and our <a href=\"/tools/content-calendar-generator/\">free 30-day calendar generator</a> builds one for your business type in a minute.", "If you would rather not do it yourself, LOVIZA plans, writes, designs and schedules a full week for you from your Brand Profile."] },
    ],
    faqs: [
      { q: "Is it better to post daily or a few times a week?", a: "A few times a week, consistently, is better than daily for a short stretch. Daily posting only helps if you can keep it up and keep quality high." },
      { q: "Does posting more often get more followers?", a: "Not by itself. Relevant, useful content and consistency matter more than raw volume." },
      { q: "How often should I post on Instagram Stories?", a: "Stories are low-effort and work well daily or several times a week, for behind-the-scenes moments, polls and reminders." },
    ],
  },
  {
    slug: "best-time-to-post-on-instagram-for-small-businesses-in-india", tag: "Instagram", mins: 4,
    title: "Best Time to Post on Instagram for Small Businesses in India",
    desc: "When to post on Instagram if you run a small business in India: sensible starting times by business type, and how to find your own best time in a month.",
    answer: "There is no single best time. As a starting point, try mornings (8 to 10 am), lunch (12 to 2 pm) and evenings (7 to 9 pm), since many people scroll at those moments. Then check your Instagram Insights to see when your own followers are online and adjust.",
    sections: [
      { h: "Starting times to test", ul: ["Morning, 8 to 10 am: commuters and people starting the day.", "Lunch, 12 to 2 pm: a quick scroll break.", "Evening, 7 to 9 pm: the most relaxed time to browse, when people plan plans and purchases."] },
      { h: "Adjust by business type", ul: ["Cafés and restaurants: before meals, around 11 am and 6 pm.", "Salons: early in the week and before weekends, when people book.", "Gyms: early morning and early evening, around workout times.", "Coaching and education: after school or college hours.", "Real estate: weekends and evenings, when families discuss decisions."] },
      { h: "How to find your best time", p: ["Open Instagram Insights, then check the section showing when your followers are most active. Post at those times for four weeks, note the engagement and reach for each post, and keep the times that work."] },
      { h: "Time matters less than relevance", p: ["A useful, well-made post at an average time will usually beat a weak post at a perfect one. Get the content right first, then fine-tune timing."] },
    ],
    faqs: [
      { q: "What is the best day to post on Instagram?", a: "It depends on your audience. Test weekdays and weekends, and use your Insights to see when your own followers are active." },
      { q: "Does the posting time really matter?", a: "A little. Posting when your audience is online helps early engagement, but content quality matters more." },
      { q: "Can LOVIZA post at the best time automatically?", a: "On plans with Autopost, LOVIZA publishes at your chosen posting slot, and it learns from how your posts perform." },
    ],
  },
  {
    slug: "how-to-write-instagram-captions-that-get-customers", tag: "Captions", mins: 5,
    title: "How to Write Instagram Captions That Get Customers (With Examples)",
    desc: "A simple caption formula for small businesses: hook, value, proof and call to action, with examples you can adapt for a salon, café or shop.",
    answer: "Use four parts: a hook that stops the scroll, a line of value, a touch of proof, and one clear call to action. Keep it specific, name the price or place, and ask for one action only.",
    sections: [
      { h: "The four-part formula", ul: ["Hook: the first line, which decides whether people read on. Name the customer or the benefit.", "Value: what they get, in plain words, with a price or detail where possible.", "Proof: a short review, a number you can verify or a visible result.", "Call to action: one clear next step, such as DM, book or call."] },
      { h: "Example 1: a salon", p: ["Hook: Same hair, one visit later. Value: Balayage with a gloss finish takes about three hours and lasts months with the right care. Call to action: Book a slot this week, link in bio."] },
      { h: "Example 2: a café", p: ["Hook: Slow afternoon? Same. Value: Order any cold coffee and a sandwich between 3 and 6 pm and take ₹50 off. Call to action: Bring a laptop or a friend."] },
      { h: "Example 3: a boutique", p: ["Hook: One dupatta, three looks. Value: Drape it classic for the office, belted for dinner, or pinned for a festive evening. Call to action: Which one is your favourite? Comment below."] },
      { h: "Common mistakes", ul: ["Starting with your business name instead of a benefit.", "Asking for three actions at once.", "Writing long captions without line breaks.", "Leaving out the price, time or place."] },
      { h: "Faster captions", p: ["Try the <a href=\"/tools/caption-generator/\">free caption generator</a> for a starting point, then add real details. LOVIZA writes captions for every post in your weekly calendar from your Brand Profile."] },
    ],
    faqs: [
      { q: "How long should an Instagram caption be?", a: "As long as it needs to be. For most small business posts, two to five short lines work well. Put the key message in the first line." },
      { q: "Should I use emojis in captions?", a: "A few can add tone and break up text. Use them to support the message, not replace words." },
      { q: "Where should the call to action go?", a: "At the end of the caption, and in your bio or link if people need to click. Keep it to one action." },
    ],
  },
  {
    slug: "30-day-social-media-content-plan-for-small-business", tag: "Planning", mins: 5,
    title: "A 30-Day Social Media Content Plan for a Small Business",
    desc: "How to plan a month of social media content in one sitting: the five post types, a weekly rhythm and a free calendar to download.",
    answer: "Plan a month in one sitting by rotating five post types (educate, showcase, social proof, behind the scenes and offer) across three to five posts a week. Add your festivals and offers first, then fill the gaps.",
    sections: [
      { h: "Step 1: Put dates that matter on the calendar", p: ["Festivals, sales, new launches, admissions or seasonal peaks come first. Work backwards from each one and plan teaser posts two to three weeks ahead."] },
      { h: "Step 2: Choose your weekly rhythm", p: ["Decide how many posts a week you can sustain, then assign a type to each day. For example: Monday educate, Tuesday showcase, Wednesday proof, Thursday behind the scenes, Friday offer."] },
      { h: "Step 3: Fill in ideas", p: ["List ten ideas for each type. Customer questions are a great source for educational posts. Your best-selling product or service gives you showcase posts."] },
      { h: "Step 4: Batch and schedule", p: ["Write and design all posts in one or two sessions, then schedule them. This saves hours compared to posting daily on the spot."] },
      { h: "Step 5: Review after 30 days", p: ["Check which posts earned the most engagement and enquiries. Repeat what worked and drop what did not."] },
      { h: "Get a plan in a minute", p: ["The <a href=\"/tools/content-calendar-generator/\">free 30-day content calendar generator</a> builds a plan for your business type. Download it as CSV or print it. Or let LOVIZA write and design the content for you every week."] },
    ],
    faqs: [
      { q: "How far ahead should I plan social media content?", a: "A month ahead works well for most small businesses, with a flexible slot or two each week for timely posts." },
      { q: "What tool is best for a content calendar?", a: "A spreadsheet is enough to start. Use a scheduler when you want posts published automatically." },
      { q: "How many ideas do I need for 30 days?", a: "Between 12 and 20 posts, depending on your posting frequency. Rotating five post types makes them easy to find." },
    ],
  },
  {
    slug: "how-much-does-social-media-management-cost-in-india", tag: "Pricing", mins: 5,
    title: "How Much Does Social Media Management Cost in India?",
    desc: "What small businesses in India typically pay for social media management: agencies, freelancers, in-house help and AI tools, and what each includes.",
    answer: "Costs vary widely. Agencies typically charge tens of thousands of rupees a month for a full package, freelancers charge less, and AI tools such as LOVIZA start at a few thousand rupees a month. Always ask what is included before you compare prices.",
    sections: [
      { h: "The main options", ul: ["Agency: a team and strategy, usually the highest price. Good for campaigns, shoots and ads.", "Freelancer: lower cost, flexible, and quality varies. Good for a few posts a week and a photographer's visit.", "In-house: a staff member or intern. You pay salary and manage them.", "AI tool: a fixed monthly fee for content creation and scheduling. Good for consistency on a small budget."] },
      { h: "What to check in any quote", ul: ["How many posts, reels and stories are included each month?", "Who designs and who writes?", "Are photos and videos shot on site, or from stock?", "Is posting and reporting included?", "How many rounds of changes can you ask for?", "What is the contract length and cancellation rule?"] },
      { h: "What LOVIZA costs", p: [`Starter is ${PRICES.starter.monthly} a month, or ${PRICES.starter.yearly} a month paid yearly. Growth is ${PRICES.growth.monthly} (${PRICES.growth.yearly} yearly) and adds auto-posting and a second brand. Scale covers up to 20 brands at ${PRICES.scale.monthly} (${PRICES.scale.yearly} yearly). You can also generate one week for ${PRICES.oneWeek}.`] },
      { h: "How to choose", p: ["If you need on-site shoots or paid ads, hire a freelancer or agency for those. If your problem is consistency, with posts that go out every week without chasing anyone, an AI tool covers it for a fraction of the cost. Many businesses combine both. See our <a href=\"/compare/loviza-vs-social-media-agency/\">agency comparison</a>."] },
    ],
    faqs: [
      { q: "Is social media management worth the cost for a small business?", a: "It can be, if it brings enquiries or keeps you visible. Start with a modest, consistent approach and track whether customers mention seeing you online." },
      { q: "Can I manage social media myself?", a: "Yes, with a plan and a weekly batch session. Tools reduce the time needed." },
      { q: "Are lower prices always worse?", a: "Not necessarily, but check what is included. The quality of work and the fit with your needs matter more than the price alone." },
    ],
  },
  {
    slug: "can-chatgpt-run-my-social-media", tag: "AI", mins: 4,
    title: "Can ChatGPT Run My Business's Social Media?",
    desc: "What ChatGPT can and cannot do for your social media, and when a dedicated tool such as LOVIZA saves you time.",
    answer: "ChatGPT can write good captions and plan ideas when you give it the details, but it will not design your posts, schedule them, publish them or learn from your results on its own. You still do the assembling. It works if you enjoy prompting and have the time.",
    sections: [
      { h: "What ChatGPT does well", ul: ["Brainstorming post ideas and campaign angles.", "Drafting captions, scripts and replies when you give it your details.", "Rewriting text in a different tone or length."] },
      { h: "What you still do yourself", ul: ["Write a prompt each time, and keep your brand details consistent.", "Design the images, carousels and reels elsewhere.", "Schedule and publish the posts using other tools.", "Check results and decide what to change."] },
      { h: "When ChatGPT is enough", p: ["If you post once or twice a week, enjoy writing and already use a design tool such as Canva, ChatGPT is a low-cost helper."] },
      { h: "When a dedicated tool helps", p: ["If you want a full week of posts, posters and reels without starting from a blank page, with review, scheduling and posting in one place, a tool like LOVIZA removes most of the manual work. See the full <a href=\"/compare/loviza-vs-chatgpt/\">LOVIZA vs ChatGPT comparison</a>."] },
    ],
    faqs: [
      { q: "Can ChatGPT post to Instagram for me?", a: "Not by itself. You need a separate tool to schedule and publish." },
      { q: "Will AI-written posts sound generic?", a: "They can, if you give little detail. Provide your products, audience and tone, and edit before posting." },
      { q: "Is it okay to use AI for business social media?", a: "Yes, as long as you review the content for accuracy and add your own details and photos." },
    ],
  },
  {
    slug: "google-business-profile-posts-for-local-businesses", tag: "Local", mins: 4,
    title: "Google Business Profile Posts: A Simple Guide for Local Businesses",
    desc: "Why Google Business Profile matters for local customers, what to post, and a simple weekly routine for small businesses in India.",
    answer: "Your Google Business Profile is often the first thing customers see when they search for a business near them. Keep your details accurate, add real photos, answer reviews, and share a short update or offer every week or two.",
    sections: [
      { h: "Why it matters", p: ["When someone searches for a salon, café or clinic near them, Google shows nearby businesses with their ratings, photos and hours. A complete and active profile helps you appear and earns trust before anyone visits your website."] },
      { h: "Set it up properly", ul: ["Claim your profile and verify it.", "Use your exact business name, address and phone number, and keep them the same everywhere.", "Choose the right primary category.", "Add opening hours and update them for festivals and holidays.", "Upload real photos of your place, team and work."] },
      { h: "What to post", ul: ["An offer with a clear end date.", "A new product, service or menu item.", "An event or festival timing.", "A short tip or announcement."] },
      { h: "Keep reviews healthy", p: ["Ask happy customers to leave a review, and reply to every review politely, including critical ones. Replies show future customers how you treat people."] },
      { h: "Make it a routine", p: ["Set aside ten minutes a week: one post, a check of new reviews and a look at your hours. Keep your website, Google profile and social media saying the same thing."] },
    ],
    faqs: [
      { q: "Is Google Business Profile free?", a: "Yes. Creating and managing a profile is free." },
      { q: "How often should I post on Google Business Profile?", a: "A short update or offer every week or two is a good routine." },
      { q: "Do reviews affect local visibility?", a: "Reviews build trust and are widely considered part of how local results are ranked, so keep collecting and replying to them." },
    ],
  },
  {
    slug: "social-media-content-ideas-for-small-businesses-in-india", tag: "Ideas", mins: 6,
    title: "30 Social Media Content Ideas for Small Businesses in India",
    desc: "Thirty practical post ideas for Indian small businesses, grouped by type: educate, showcase, social proof, behind the scenes and offers.",
    answer: "Rotate five post types: educate, showcase, social proof, behind the scenes and offers. These thirty ideas work for most local businesses, and you can adapt them in minutes.",
    sections: [
      { h: "Educate", ul: ["Answer the question customers ask you most often.", "Three common mistakes people make when choosing your product or service.", "A simple how-to using what you sell.", "What to look for before buying, as a checklist.", "A myth you often hear, and the truth.", "A seasonal care or planning tip."] },
      { h: "Showcase", ul: ["Your best-selling product or service, with the price.", "A before-and-after of your work.", "A new arrival or new menu item.", "A walkthrough of your space.", "One product styled or used in three ways.", "A bundle or package, and what it includes."] },
      { h: "Social proof", ul: ["A customer review, with permission.", "A repeat customer's story.", "A photo of a happy customer with your product.", "A milestone, such as one thousand customers served.", "A thank-you post for your community.", "Press, awards or certifications, if they are real and current."] },
      { h: "Behind the scenes", ul: ["How you prepare before opening.", "Meet the team: one person each week.", "How a product is made or a service is delivered.", "Where your materials or ingredients come from.", "A day in the life.", "A mistake you fixed and what you learned."] },
      { h: "Offers and festivals", ul: ["A weekday-only offer for slow hours.", "A first-visit offer for new customers.", "A festival pre-order or early-booking window.", "A referral offer: bring a friend.", "A limited-time bundle with a clear end date.", "A loyalty reward for repeat customers."] },
      { h: "Turn ideas into a plan", p: ["Pick one idea per post type and build a week. Or use the <a href=\"/tools/content-calendar-generator/\">free calendar generator</a> to get a month filled in. For ideas by business and city, see <a href=\"/for/\">content for local businesses</a>."] },
    ],
    faqs: [
      { q: "What should I post if I have no new products?", a: "Educate, show behind the scenes, share customer stories and answer questions. You do not need news to post well." },
      { q: "How do I come up with ideas quickly?", a: "Use your customers' questions, your best-sellers and the calendar of festivals and seasons as prompts." },
      { q: "Can LOVIZA come up with ideas for me?", a: "Yes. It plans a weekly calendar from your Brand Profile, writes and designs the posts, and learns from what performs." },
    ],
  },
];

const bodyOf = (p) => {
  const secs = p.sections
    .map((s) => `<section><h2>${esc(s.h)}</h2>${(s.p ?? []).map((x) => `<p>${x}</p>`).join("")}${s.ul ? `<ul>${s.ul.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</section>`)
    .join("");
  return `
<article>
<section class="hero"><div class="eyebrow">${esc(p.tag)}</div><h1>${esc(p.title)}</h1><p class="meta">${p.mins} min read · Published December 12, 2026 · By the LOVIZA team</p></section>
<section><div class="answer"><p><strong>Short answer:</strong> ${esc(p.answer)}</p></div></section>
${secs}
<section><h2>Frequently asked questions</h2>${faqHtml(p.faqs)}</section>
</article>
${ctaBlock()}
<section><h2>Keep reading</h2><div class="grid">${POSTS.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => `<a class="card" href="/blog/${x.slug}.html"><span class="tag">${esc(x.tag)}</span><h3>${esc(x.title)}</h3></a>`).join("")}</div></section>`;
};

export function buildBlog() {
  for (const p of POSTS) {
    const url = `/blog/${p.slug}.html`;
    write(
      url,
      page({
        path: url,
        type: "article",
        title: `${p.title} | LOVIZA Blog`.slice(0, 80),
        description: p.desc,
        published: TODAY,
        modified: TODAY,
        schema: [
          { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.desc, datePublished: TODAY, dateModified: TODAY, author: { "@type": "Organization", name: "LOVIZA" }, publisher: { "@type": "Organization", name: "LOVIZA", logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png` } }, mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${url}` }, image: `${SITE}/og-image.png` },
          faqSchema(p.faqs),
        ],
        crumbs: [["Home", "/"], ["Blog", "/blog/"], [p.title, url]],
        body: bodyOf(p),
      }),
      { priority: 0.7 },
    );
  }

  // Add the new posts to the hand-written blog index, between markers (idempotent).
  const idx = path.join(PUBLIC, "blog", "index.html");
  let html = fs.readFileSync(idx, "utf8");
  const cards = POSTS.map((p) => `      <a class="post-card" href="/blog/${p.slug}.html">\n        <span class="t">${esc(p.tag)}</span>\n        <h2>${esc(p.title)}</h2>\n        <p>${esc(p.desc)}</p>\n        <span class="m">${p.mins} min read · December 12, 2026</span>\n      </a>\n`).join("");
  const block = `<!--seo-posts-start-->\n${cards}      <!--seo-posts-end-->\n`;
  if (html.includes("<!--seo-posts-start-->")) html = html.replace(/<!--seo-posts-start-->[\s\S]*?<!--seo-posts-end-->\n?/, block);
  else html = html.replace('<section class="post-grid">\n', `<section class="post-grid">\n      ${block}`);
  fs.writeFileSync(idx, html);
}
