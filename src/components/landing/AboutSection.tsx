import React from 'react';

export const AboutSection: React.FC = () => (
  <section id="about" className="py-10 md:py-14 border-t border-zinc-800 bg-black text-zinc-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
        About LOVIZA
      </h2>
      <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
        LOVIZA (also written LOVIZA AI) is an AI tool that writes, designs and schedules social media content for small businesses in
        India, in English or Hindi. It is built for owners who have no marketing team and cannot afford a
        monthly agency retainer.
      </p>
      <p className="mt-3 text-zinc-300 text-sm sm:text-base leading-relaxed">
        LOVIZA is made by Sharidhs Tech Solutions in Bengaluru and founded by Shashank Bawane. Write to{' '}
        <a className="text-primary underline" href="mailto:admin@loviza.click">admin@loviza.click</a> or message
        us on{' '}
        <a className="text-primary underline" href="https://wa.me/918904002195" rel="noopener">WhatsApp +91 89040 02195</a>.
      </p>
      <p className="mt-3 text-zinc-400 text-sm">
        Follow us on{' '}
        <a className="text-primary underline" href="https://www.instagram.com/loviza.ai.brandpilot/" rel="noopener me">Instagram</a>,{' '}
        <a className="text-primary underline" href="https://www.facebook.com/profile.php?id=61593264536504" rel="noopener me">Facebook</a> and{' '}
        <a className="text-primary underline" href="https://www.youtube.com/@shashank8811" rel="noopener me">YouTube</a>.
      </p>
      <p className="mt-3 text-zinc-500 text-xs">Last updated: December 2026</p>
    </div>
  </section>
);
