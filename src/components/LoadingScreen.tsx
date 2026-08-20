import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Welcome To My Portofolio';

  // Tech badges according to user's skills: HTML, Figma, Java, JavaScript, Python, Canva
  const techBadges = [
    { label: 'HTML', color: 'border-orange-500/40 text-orange-400 bg-orange-950/40 shadow-orange-500/20' },
    { label: 'JS', color: 'border-yellow-500/40 text-yellow-400 bg-yellow-950/40 shadow-yellow-500/20' },
    { label: 'JAVA', color: 'border-red-500/40 text-red-400 bg-red-950/40 shadow-red-500/20' },
    { label: 'PY', color: 'border-blue-500/40 text-blue-400 bg-blue-950/40 shadow-blue-500/20' },
    { label: 'FIGMA', color: 'border-purple-500/40 text-purple-400 bg-purple-950/40 shadow-purple-500/20' },
    { label: 'CANVA', color: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/40 shadow-cyan-500/20' },
  ];

  // Typing effect
  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 45);

    return () => clearInterval(typeInterval);
  }, []);

  // Progress counter
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 350);
          return 100;
        }
        // Random increment for organic feel
        const inc = Math.floor(Math.random() * 6) + 4;
        return Math.min(prev + inc, 100);
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07030d] text-white select-none px-4"
    >
      {/* Background glow circle */}
      <div className="absolute w-96 h-96 bg-purple-700/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-xl w-full text-center">
        {/* Top Glowing Badges */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2.5 sm:gap-3 mb-8"
        >
          {techBadges.map((badge, idx) => (
            <motion.div
              key={badge.label}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold tracking-wider backdrop-blur-md shadow-lg ${badge.color}`}
            >
              {badge.label}
            </motion.div>
          ))}
        </motion.div>

        {/* Main Typed Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-[70px] sm:min-h-[85px] flex items-center justify-center"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight font-heading text-white">
            {typedText}
            <span className="inline-block w-1.5 h-8 sm:h-12 bg-purple-500 ml-1.5 align-middle animate-pulse" />
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xs sm:text-sm font-mono text-purple-300/60 uppercase tracking-[0.25em] mt-3"
        >
          ... LOADING EXPERIENCE ...
        </motion.p>

        {/* Circular Progress & Percentage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col items-center gap-3"
        >
          <div className="relative flex items-center justify-center">
            {/* Progress circle SVG */}
            <svg className="w-16 h-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="3"
                className="text-purple-950/60"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="3"
                className="text-purple-500 transition-all duration-150 ease-out"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 26}
                strokeDashoffset={2 * Math.PI * 26 * (1 - progress / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-mono text-xs font-semibold text-purple-200">
              {progress}%
            </span>
          </div>

          <button
            onClick={onComplete}
            className="text-[11px] font-mono text-purple-400/50 hover:text-purple-300 transition-colors uppercase tracking-widest mt-2 cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
