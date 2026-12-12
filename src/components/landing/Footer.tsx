import React from 'react';
import { playClickSound } from './audio';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-800 bg-black py-12 text-xs text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="text-xl font-extrabold text-white tracking-tight">
                LOVIZA<span className="text-[1.2em] text-primary">AI</span><span className="ml-1 align-baseline text-[0.5em] font-semibold tracking-wide text-zinc-400">BETA</span>
              </span>
            </div>
            <p className="text-zinc-400 text-xs max-w-sm leading-relaxed">
              LOVIZA writes, designs, schedules and posts your brand's marketing content, and learns from every result. Set up your Brand Profile once; LOVIZA handles the weekly work.
            </p>
            <div className="text-[11px] text-zinc-500 pt-2 font-mono">
              © {new Date().getFullYear()} Sharidhs Tech Solutions. All rights reserved.
            </div>
          </div>

          {/* Product Col */}
          <div className="space-y-2.5">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider">Autonomous Engine</div>
            <ul className="space-y-2">
              <li><a href="/#brand-vault" onClick={playClickSound} className="hover:text-primary transition-colors">Brand DNA Vault</a></li>
              <li><a href="/#four-pillars" onClick={playClickSound} className="hover:text-primary transition-colors">The 4 Pillars</a></li>
              <li><a href="/#auto-learn" onClick={playClickSound} className="hover:text-primary transition-colors">Auto-Learn Loop</a></li>
              <li><a href="/#creatives-showcase" onClick={playClickSound} className="hover:text-primary transition-colors">Creatives Stream</a></li>
              <li><a href="/#pricing" onClick={playClickSound} className="hover:text-primary transition-colors">Autopilot Plans</a></li>
            </ul>
          </div>


          {/* Legal & Compliance Col */}
          <div className="space-y-2.5">
            <div className="font-bold text-white uppercase text-[11px] tracking-wider">Company</div>
            <ul className="space-y-2">
              <li><a href="/blog/" onClick={playClickSound} className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="/tools/" onClick={playClickSound} className="hover:text-primary transition-colors">Free tools</a></li>
              <li><a href="/compare/" onClick={playClickSound} className="hover:text-primary transition-colors">Compare</a></li>
              <li><a href="/for/" onClick={playClickSound} className="hover:text-primary transition-colors">Content by business type</a></li>
              <li><a href="/best/" onClick={playClickSound} className="hover:text-primary transition-colors">Best tools</a></li>
              <li><a href="/faq/" onClick={playClickSound} className="hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="/terms-of-service.html" onClick={playClickSound} className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="/privacy-policy.html" onClick={playClickSound} className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

        </div>

      </div>
    </footer>
  );
};
