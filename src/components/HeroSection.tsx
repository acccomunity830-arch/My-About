import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, User, ChevronDown, FileCode2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
  onAboutMe: () => void;
  onSourceCodeClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onAboutMe, onSourceCodeClick }) => {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] sm:min-h-screen flex flex-col items-center justify-center text-center px-4 pt-28 pb-16 overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[580px] h-[340px] sm:h-[580px] bg-purple-600/15 rounded-full blur-[110px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-indigo-600/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-3xl mx-auto flex flex-col items-center z-10">
        {/* Top Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-medium backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.15)] mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Open to Learn & Collaborate</span>
        </motion.div>

        {/* Main Display Name Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center mb-4 select-none"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight font-heading leading-tight text-white">
            <span>Febriansyah</span>
          </h1>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-heading bg-gradient-to-r from-purple-400 via-violet-300 to-indigo-300 bg-clip-text text-transparent -mt-2">
            Azhari
          </h2>
        </motion.div>

        {/* Subtitle / Role */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mb-5"
        >
          <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-purple-300/80 font-semibold">
            {PERSONAL_INFO.heroSubtitle}
          </p>
        </motion.div>

        {/* Bio text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-sm sm:text-base text-purple-200/80 max-w-xl leading-relaxed mb-9"
        >
          {PERSONAL_INFO.heroBio}
        </motion.p>

        {/* Action CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <button
            onClick={onContactClick}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Hubungi Saya</span>
            <ArrowUpRight size={16} className="text-purple-200" />
          </button>

          {onSourceCodeClick && (
            <button
              onClick={onSourceCodeClick}
              className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-purple-200 bg-purple-950/70 hover:bg-purple-900/80 border border-purple-500/40 hover:border-purple-400/70 shadow-[0_0_15px_rgba(147,51,234,0.25)] backdrop-blur-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <FileCode2 size={16} className="text-pink-400" />
              <span>Source Code & PDF</span>
            </button>
          )}

          <button
            onClick={onAboutMe}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-purple-200 bg-[#160b30]/80 hover:bg-purple-900/40 border border-purple-500/25 hover:border-purple-400/50 backdrop-blur-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <User size={15} className="text-purple-400" />
            <span>About Me</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-purple-400/50 text-[11px] font-mono tracking-widest uppercase pointer-events-none"
      >
        <span>SCROLL</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} className="text-purple-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};
