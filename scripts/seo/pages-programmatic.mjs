import { NICHES, PILLAR_LABEL } from "./data-niches.mjs";
import { CITIES } from "./data-cities.mjs";
import { page, write, esc, faqHtml, faqSchema, ctaBlock, PRICES, SITE, TODAY } from "./shared.mjs";

const fill = (t, vars) => t.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const ORDER = ["educate", "showcase", "proof", "behind", "offer", "showcase", "educate"];

function weekTable(niche, offset = 0) {
  const used = {};
  const rows = DAYS.map((d, i) => {
    const key = ORDER[i];
    const list = niche.pillars[key];
    const n = (used[key] = (used[key] ?? 0));
    used[key] += 1;
    const idea = list[(n + offset) % list.length];
    return `<tr><td>${d}</td><td>${PILLAR_LABEL[key]}</td><td>${esc(idea)}</td></tr>`;
  });
  return `<div class="scroll"><table><thead><tr><th>Day</th><th>Type</th><th>Post idea</th></tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

const FOOD = new Set(["cafe", "bakery"]);
const cityTags = (c, n) => [...c.hashtags, ...(FOOD.has(n.slug) && c.foodTag ? [c.foodTag] : [])];
const chips = (arr) => `<div class="chips">${arr.map((h) => `<span class="chip">${esc(h)}</span>`).join("")}</div>`;
const example = (label, text) => `<div class="example"><div class="who">${esc(label)}</div><p>${esc(text)}</p></div>`;

function pillarIdeas(niche) {
  return Object.entries(niche.pillars)
    .map(([k, list]) => `<h3>${PILLAR_LABEL[k]}</h3><ul>${list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`)
    .join("");
}

const loviza = (niche, city) => `<p>LOVIZA writes a full week of content for a ${niche.singular} from one Brand Profile: posts, posters, carousels, reels and blogs${city ? `, written for ${city.name} and your neighbourhood` : ""}. It stores everything in a weekly calendar, lets you review each card, and on plans with Autopost can publish for you. It also reads how your posts perform and leans next week's content towards what worked. Plans start at ${PRICES.starter.monthly} a month (${PRICES.starter.yearly} a month when paid yearly), or you can generate one week of content for ${PRICES.oneWeek}.</p>`;

export function buildProgrammatic() {
  // ---- niche pages ----
  for (const n of NICHES) {
    const path = `/for/${n.slug}/`;
    const faqs = [
      ...n.faqs,
      { q: `What are good hashtags for a ${n.singular}?`, a: `Mix broad tags (${n.hashtags.niche.slice(0, 3).join(", ")}) with local and intent tags (${n.hashtags.intent.slice(0, 3).join(", ")}). Use a small set of relevant tags per post rather than the maximum, and add your city name for local reach.` },
      { q: `Can AI write social media posts for a ${n.singular}?`, a: `Yes. AI can draft captions, plan a weekly calendar and design posters from your business details. Review each post before it goes out, and add your own photos for the moments that matter.` },
    ];
    const body = `
<section class="hero"><div class="eyebrow">Content for ${esc(n.name.toLowerCase())}</div>
<h1>Social media content ideas for ${esc(n.name.toLowerCase())}, with examples</h1>
<p class="lead">${esc(n.intro)}</p>
<a class="btn" href="/tools/content-calendar-generator/">Free 30-day calendar</a> <a class="btn ghost" href="/tools/caption-generator/">Free caption generator</a></section>
<section><div class="answer"><p><strong>Short answer:</strong> a ${esc(n.singular)} should post ${n.slug === "clinic" ? "two to four" : "three to six"} times a week on ${esc(n.platforms.join(", "))}, mixing education, showcase, proof, behind-the-scenes and offers, and always show how to book or enquire.</p></div>
<p>Your audience is ${esc(n.audience)}. Your main goal is to ${esc(n.goal)}. The ideas below are written for exactly that.</p></section>
<section><h2>Post ideas that work for ${esc(n.name.toLowerCase())}</h2>${pillarIdeas(n)}</section>
<section><h2>Three example captions</h2><p>These are illustrative examples for a made-up business (${esc(n.brand)}). Adapt them to your own details.</p>${n.captions.map((c) => example(c.label, fill(c.text, { area: "[your area]", city: "[your city]" }))).join("")}</section>
<section><h2>A sample week of posts</h2>${weekTable(n)}<p>Want a full 30 days? <a href="/tools/content-calendar-generator/">Use the free calendar generator</a> and pick ${esc(n.name.toLowerCase())}.</p></section>
<section><h2>Hashtags for ${esc(n.name.toLowerCase())}</h2><h3>Broad</h3>${chips(n.hashtags.niche)}<h3>Intent</h3>${chips(n.hashtags.intent)}<p>Add your city and neighbourhood tags too. Try the <a href="/tools/hashtag-generator/">free hashtag generator</a>.</p></section>
<section><h2>Tips</h2><ul>${n.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><h3>What to avoid</h3><ul>${n.avoid.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>
<section><h2>Find your city</h2><p>Content works better when it feels local. Pick your city for neighbourhood-specific examples and a festival calendar.</p><div class="grid">${CITIES.map((c) => `<a class="card" href="/for/${n.slug}-in-${c.slug}/"><h3>${esc(n.name)} in ${esc(c.name)}</h3><p>${esc(c.areas.slice(0, 3).join(", "))} and more</p></a>`).join("")}</div></section>
<section><h2>How LOVIZA helps ${esc(n.owners)}</h2>${loviza(n)}</section>
<section><h2>Frequently asked questions</h2>${faqHtml(faqs)}</section>
${ctaBlock(`Get a week of ${n.singular} content in minutes`)}`;
    write(
      path,
      page({
        path,
        title: `Social Media Content Ideas for ${n.name} (With Examples)`.slice(0, 70),
        description: `Instagram and Facebook content ideas for ${n.name.toLowerCase()}: post ideas by type, example captions, a sample week and hashtags. Free to use.`,
        schema: [
          { "@context": "https://schema.org", "@type": "WebPage", name: `Social media content ideas for ${n.name}`, url: `${SITE}${path}`, dateModified: TODAY, isPartOf: { "@id": `${SITE}/#org` } },
          faqSchema(faqs),
        ],
        crumbs: [["Home", "/"], ["Content by business type", "/for/"], [n.name, path]],
        body,
      }),
      { priority: 0.7 },
    );
  }

  // ---- niche x city pages ----
  CITIES.forEach((c, ci) => {
    NICHES.forEach((n) => {
      const path = `/for/${n.slug}-in-${c.slug}/`;
      const a0 = c.areas[ci % c.areas.length];
      const a1 = c.areas[(ci + 2) % c.areas.length];
      const vars0 = { area: a0, city: c.name };
      const vars1 = { area: a1, city: c.name };
      const faqs = [
        { q: `How often should a ${n.singular} in ${c.name} post on Instagram?`, a: `${n.faqs[0].a} In ${c.name}: ${c.local}` },
        { q: `What are the best hashtags for a ${n.singular} in ${c.name}?`, a: `Combine broad tags (${n.hashtags.niche.slice(0, 2).join(", ")}) with local ones (${cityTags(c, n).slice(0, 3).join(", ")}) and your neighbourhood, such as #${a0.toLowerCase().replace(/[^a-z]/g, "")}. Keep the set relevant to each post.` },
        { q: `Which festivals should a ${n.singular} in ${c.name} plan content for?`, a: `Plan around ${c.hooks.slice(0, 4).map((h) => h.name).join(", ")}. Announce offers two to three weeks ahead, since people plan early for these periods.` },
        { q: `Can LOVIZA write content for a ${n.singular} in ${c.name}?`, a: `Yes. Add your business details and location to your Brand Profile, and LOVIZA writes weekly posts in English or Hindi, schedules them and can post for you on supported plans.` },
      ];
      const body = `
<section class="hero"><div class="eyebrow">${esc(n.name)} · ${esc(c.name)}</div>
<h1>Instagram content for ${esc(n.name.toLowerCase())} in ${esc(c.name)}</h1>
<p class="lead">Post ideas, example captions, hashtags and a festival calendar for a ${esc(n.singular)} in ${esc(c.name)}, including ${esc(c.areas.slice(0, 3).join(", "))}.</p>
<a class="btn" href="/tools/caption-generator/">Free caption generator</a> <a class="btn ghost" href="/tools/content-calendar-generator/">30-day calendar</a></section>
<section><div class="answer"><p><strong>Short answer:</strong> a ${esc(n.singular)} in ${esc(c.name)} should post ${n.slug === "clinic" ? "two to four" : "three to six"} times a week, name the neighbourhood in each post, and time offers around local occasions such as ${esc(c.hooks.slice(0, 3).map((h) => h.name).join(", "))}.</p></div>
<p>${esc(n.intro)} In ${esc(c.name)}, your audience is ${esc(c.audience)}. ${esc(c.local)}</p></section>
<section><h2>A sample week for a ${esc(n.singular)} in ${esc(c.name)}</h2>${weekTable(n, ci % 3)}</section>
<section><h2>Local caption examples</h2><p>Illustrative examples for a made-up business (${esc(n.brand)}). Swap in your own details.</p>
${example(`Neighbourhood post: ${a0}`, fill(n.localCaption, vars0))}
${n.captions.slice(0, 2).map((cap) => example(cap.label, fill(cap.text, vars1))).join("")}
</section>
<section><h2>A festival and season calendar for ${esc(c.name)}</h2><ul>${c.hooks.map((h) => `<li><strong>${esc(h.name[0].toUpperCase() + h.name.slice(1))}:</strong> ${esc(h.idea[0].toUpperCase() + h.idea.slice(1))}.</li>`).join("")}</ul><p><strong>For a ${esc(n.singular)}:</strong> ${esc(fill(n.seasonal, { hook: c.hooks[0].name }))}</p></section>
<section><h2>Hashtags for ${esc(n.name.toLowerCase())} in ${esc(c.name)}</h2><h3>Local</h3>${chips([...cityTags(c, n), ...c.areas.slice(0, 3).map((x) => "#" + x.toLowerCase().replace(/[^a-z]/g, ""))])}<h3>${esc(n.name)}</h3>${chips(n.hashtags.niche.slice(0, 6))}<h3>Intent</h3>${chips(n.hashtags.intent)}</section>
<section><h2>Tips for ${esc(c.name)}</h2><ul>${n.tips.map((t) => `<li>${esc(t)}</li>`).join("")}<li>${esc(c.local)}</li></ul><h3>What to avoid</h3><ul>${n.avoid.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></section>
<section><h2>How LOVIZA helps a ${esc(n.singular)} in ${esc(c.name)}</h2>${loviza(n, c)}</section>
<section><h2>Frequently asked questions</h2>${faqHtml(faqs)}</section>
${ctaBlock(`Run your ${c.name} ${n.singular} content on autopilot`)}
<section><h2>More guides</h2><div class="grid">
<a class="card" href="/for/${n.slug}/"><h3>All ${esc(n.name.toLowerCase())}</h3><p>Ideas and examples for any city</p></a>
${CITIES.filter((x) => x.slug !== c.slug).slice(0, 5).map((x) => `<a class="card" href="/for/${n.slug}-in-${x.slug}/"><h3>${esc(n.name)} in ${esc(x.name)}</h3><p>${esc(x.areas.slice(0, 3).join(", "))}</p></a>`).join("")}
${NICHES.filter((x) => x.slug !== n.slug).slice(0, 3).map((x) => `<a class="card" href="/for/${x.slug}-in-${c.slug}/"><h3>${esc(x.name)} in ${esc(c.name)}</h3><p>Ideas and captions</p></a>`).join("")}
</div></section>`;
      write(
        path,
        page({
          path,
          title: `Instagram Content for ${n.name} in ${c.name}: Ideas & Captions`.slice(0, 72),
          description: `Post ideas, example captions, hashtags and a festival calendar for ${n.name.toLowerCase()} in ${c.name}, including ${c.areas.slice(0, 3).join(", ")}.`,
          schema: [
            { "@context": "https://schema.org", "@type": "WebPage", name: `Instagram content for ${n.name} in ${c.name}`, url: `${SITE}${path}`, dateModified: TODAY, about: { "@type": "Place", name: c.name }, isPartOf: { "@id": `${SITE}/#org` } },
            faqSchema(faqs),
          ],
          crumbs: [["Home", "/"], ["Content by business type", "/for/"], [n.name, `/for/${n.slug}/`], [c.name, path]],
          body,
        }),
        { priority: 0.5 },
      );
    });
  });

  // ---- hub ----
  const hubBody = `
<section class="hero"><div class="eyebrow">Content library</div><h1>Social media content for local businesses in India</h1>
<p class="lead">Pick your business type and city for post ideas, example captions, hashtags and a festival calendar. Everything is free to use.</p></section>
${NICHES.map((n) => `<section><h2><a href="/for/${n.slug}/" style="text-decoration:none">${esc(n.name)}</a></h2><p>${esc(n.intro)}</p><div class="chips">${CITIES.map((c) => `<a class="chip" style="text-decoration:none" href="/for/${n.slug}-in-${c.slug}/">${esc(c.name)}</a>`).join("")}</div></section>`).join("")}
${ctaBlock()}`;
  write(
    "/for/",
    page({
      path: "/for/",
      title: "Social Media Content for Local Businesses in India | LOVIZA",
      description: "Post ideas, example captions, hashtags and festival calendars for salons, cafés, gyms, clinics, boutiques, coaching classes, realtors and bakeries in Indian cities.",
      schema: [{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Social media content for local businesses", url: `${SITE}/for/` }],
      crumbs: [["Home", "/"], ["Content by business type", "/for/"]],
      body: hubBody,
    }),
    { priority: 0.8 },
  );
}
