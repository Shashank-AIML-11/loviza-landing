import React from 'react';
import { Cpu } from 'lucide-react';

/** The LOVIZA logo tile, matching the app (cyan rounded square with a chip icon). */
export const LogoMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-black shadow-lg shadow-primary/25 shrink-0 ${className}`}
    aria-hidden="true"
  >
    <Cpu className="w-4 h-4 text-black stroke-[2.5]" />
  </div>
);
