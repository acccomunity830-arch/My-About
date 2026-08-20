import React from 'react';
import { Code2, FileCode2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onSourceCodeClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSourceCodeClick }) => {
  return (
    <footer className="relative w-full border-t border-purple-500/15 bg-[#090416] py-8 px-4 z-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        {/* Left: Brand */}
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300">
            <Code2 size={13} className="text-purple-400" />
          </span>
          <span className="font-heading font-bold text-sm text-white">
            {PERSONAL_INFO.name}
          </span>
        </div>

        {/* Center: Copyright note & Source Code link */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <p className="text-xs font-mono text-purple-300/60">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}.
          </p>
          {onSourceCodeClick && (
            <button
              onClick={onSourceCodeClick}
              className="inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-white bg-purple-950/60 hover:bg-purple-900/80 px-2.5 py-1 rounded-full border border-purple-500/30 transition-colors cursor-pointer"
            >
              <FileCode2 size={12} className="text-pink-400" />
              <span>Lihat Source Code / Cetak PDF</span>
            </button>
          )}
        </div>

        {/* Right: Availability Badge */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-500/20 text-xs font-mono text-purple-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{PERSONAL_INFO.availabilityStatus}</span>
        </div>
      </div>
    </footer>
  );
};
