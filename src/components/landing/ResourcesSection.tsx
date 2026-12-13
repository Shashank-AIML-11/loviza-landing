import React from 'react';

const LINKS: { href: string; title: string; text: string }[] = [
  { href: '/tools/caption-generator/', title: 'Instagram caption generator', text: 'Six ready-to-edit captions in seconds. Free, no sign-up.' },
  { href: '/tools/content-calendar-generator/', title: '30-day content calendar', text: 'A full month of post ideas for your business type.' },
  { href: '/tools/hashtag-generator/', title: 'Hashtag generator', text: 'Broad, local and intent hashtags for your city.' },
  { href: '/for/', title: 'Content ideas by business type and city', text: 'Salon, café, gym, clinic, boutique and more, with examples.' },
  { href: '/compare/', title: 'LOVIZA vs agency, ChatGPT, Canva, Buffer', text: 'Fair side-by-side comparisons for small businesses.' },
  { href: '/faq/', title: 'Frequently asked questions', text: 'Pricing, languages, platforms and how posting works.' },
];

export const ResourcesSection: React.FC = () => (
  <section id="resources" className="py-10 md:py-14 border-t border-zinc-800 bg-black text-zinc-100">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
        Free tools and guides
      </h2>
      <p className="mt-3 text-zinc-400 text-sm sm:text-base">
        Useful on their own, with no sign-up. Try them, then let LOVIZA do the weekly work for you.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="block rounded-xl border border-zinc-800 bg-zinc-950 p-4 hover:border-primary transition-colors">
            <h3 className="text-base font-bold text-white">{l.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{l.text}</p>
          </a>
        ))}
      </div>
    </div>
  </section>
);
