import React from 'react';
import { ArrowRight, CalendarCheck, Layers, Sparkles, UserRoundCheck, MessageCircle, Rocket } from 'lucide-react';
import { playClickSound } from './audio';
import { AUTH_URL } from '@/lib/config';

interface VideoShowcaseProps {
  onOpenDemo: () => void;
}

// What a new brand can expect in its first month. Kept factual: no customer
// results are shown until real LOVIZA brands have published numbers to share.
const FIRST_MONTH = [
  {
    when: 'Day 1',
    title: 'Set up your Brand Profile',
    icon: UserRoundCheck,
    body: 'Add your website, products, audience, tone, and the words to use or avoid. Connect your social handles once.',
  },
  {
    when: 'Week 1',
    title: 'Your first batch lands',
    icon: CalendarCheck,
    body: 'Posts, posters, a carousel and a reel appear in your weekly Calendar, written in your voice. Review them, or switch Autopost on.',
  },
  {
    when: 'Week 4',
    title: 'A full month of content',
    icon: Layers,
    body: 'Up to 44 pieces on Starter, across blogs, posts, reels, shorts and carousels, with each week shaped by what your audience responded to.',
  },
];

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({ onOpenDemo }) => {
  return (
    <section id="first-month" className="py-10 md:py-14 border-t border-zinc-800 relative bg-black text-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-primary font-bold mb-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Your first 30 days
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            From an empty calendar to a month of content
          </h2>
          <p className="mt-4 text-zinc-400 text-sm sm:text-base leading-relaxed">
            No agency briefings, no daily prompting. Here is what actually happens after you sign up.
          </p>
        </div>

        {/* Timeline cards */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FIRST_MONTH.map((step, i) => {
            const Icon = step.icon;
            return (
              <li
                key={step.when}
                className="relative bg-zinc-950 border border-zinc-800 hover:border-primary/40 rounded-3xl p-6 transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-[11px] font-extrabold uppercase tracking-wider">
                    {step.when}
                  </span>
                  <span className="text-5xl font-black text-zinc-800 leading-none select-none" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{step.body}</p>
              </li>
            );
          })}
        </ol>

        {/* Founding brands invite */}
        <div className="mt-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-zinc-950 to-black p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-widest text-primary font-bold flex items-center gap-1.5">
              <Rocket className="w-3.5 h-3.5" />
              Founding brands
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight [text-wrap:balance]">
              This space is saved for your brand's story.
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
              LOVIZA is just opening its doors. Instead of borrowed numbers, we'd rather show real results from the first brands that grow with us. Join early and yours could be the first story here.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <ul className="space-y-2 text-sm text-zinc-300">
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                Talk directly with the team building LOVIZA
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                Your feedback shapes what we build next
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={AUTH_URL}
                onClick={() => playClickSound()}
                className="flex-1 whitespace-nowrap py-2.5 px-4 bg-primary text-black font-extrabold rounded-xl text-sm flex items-center justify-center gap-1.5 hover:brightness-110 transition"
              >
                Become a founding brand
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </a>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  onOpenDemo();
                }}
                className="flex-1 py-2.5 px-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 rounded-xl text-sm font-bold transition-colors cursor-pointer"
              >
                See how it works
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
