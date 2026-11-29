import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { playClickSound } from './audio';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  onOpenDemo?: () => void;
  onOpenGetStarted: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenGetStarted }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/90 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Zone 1: Clean Brand Wordmark without Autopilot Active badge */}
        <a
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="LOVIZA home"
          onClick={() => playClickSound()}
        >
          <LogoMark className="group-hover:scale-105 transition-transform duration-150" />
          <span className="text-xl font-extrabold tracking-tight text-white">
            LOVIZA<span className="text-primary font-normal">.ai</span>
          </span>
        </a>

        {/* Zone 2: Minimal Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          <a
            href="/how-it-works"
            className="hover:text-primary transition-colors duration-150 py-1"
            onClick={() => playClickSound()}
          >
            How it works
          </a>
          <a 
            href="/#pricing" 
            className="hover:text-primary transition-colors duration-150 py-1"
            onClick={() => playClickSound()}
          >
            Pricing
          </a>
          <a
            href="/blog/"
            className="hover:text-primary transition-colors duration-150 py-1"
            onClick={() => playClickSound()}
          >
            Blog
          </a>
          <a 
            href="/#faq" 
            className="hover:text-primary transition-colors duration-150 py-1"
            onClick={() => playClickSound()}
          >
            FAQ
          </a>
        </nav>

        {/* Zone 3: Primary CTA action (Screenshot button removed) */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => {
              playClickSound();
              onOpenGetStarted();
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-black text-black bg-primary hover:bg-primary-light rounded-lg shadow-md shadow-primary/25 hover:shadow-primary/40 transition-all duration-150 whitespace-nowrap active:scale-[0.98] cursor-pointer"
          >
            Get started
            <ArrowRight className="w-3.5 h-3.5 text-black stroke-[3]" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              onOpenGetStarted();
            }}
            className="px-3 py-1.5 text-xs font-black text-black bg-primary rounded-lg cursor-pointer"
          >
            Autopilot
          </button>
          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-5 py-4 space-y-3">
          <a
            href="/how-it-works"
            onClick={() => { playClickSound(); setMobileMenuOpen(false); }}
            className="block py-2 text-sm font-medium text-zinc-200 hover:text-primary"
          >
            How it works
          </a>
          <a
            href="/#pricing"
            onClick={() => { playClickSound(); setMobileMenuOpen(false); }}
            className="block py-2 text-sm font-medium text-zinc-200 hover:text-primary"
          >
            Pricing
          </a>
          <a
            href="/blog/"
            onClick={() => { playClickSound(); setMobileMenuOpen(false); }}
            className="block py-2 text-sm font-medium text-zinc-200 hover:text-primary"
          >
            Blog
          </a>
          <a
            href="/#faq"
            onClick={() => { playClickSound(); setMobileMenuOpen(false); }}
            className="block py-2 text-sm font-medium text-zinc-200 hover:text-primary"
          >
            FAQ
          </a>
          <div className="pt-2 border-t border-zinc-800">
            <button
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
                onOpenGetStarted();
              }}
              className="w-full py-2.5 text-xs font-black text-black bg-primary rounded-lg text-center cursor-pointer"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
