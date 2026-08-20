import React from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

interface MarqueeTickerProps {
  speed?: 'normal' | 'fast';
  reverse?: boolean;
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ reverse = false }) => {
  // Duplicate array 4 times for seamless infinite loop
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative w-full overflow-hidden py-3 bg-[#0a0418]/60 border-y border-purple-500/15 backdrop-blur-sm select-none">
      {/* Left/Right fade mask */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#07030d] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#07030d] to-transparent z-10 pointer-events-none" />

      <div
        className={`flex whitespace-nowrap gap-6 sm:gap-8 items-center ${
          reverse ? 'animate-marquee flex-row-reverse' : 'animate-marquee'
        }`}
      >
        {items.map((tech, idx) => (
          <div key={idx} className="flex items-center gap-6 sm:gap-8">
            <span className="text-xs sm:text-sm font-mono text-purple-200/60 hover:text-purple-300 transition-colors font-medium tracking-wide">
              {tech}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/40" />
          </div>
        ))}
      </div>
    </div>
  );
};
