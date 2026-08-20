import React from 'react';
import { motion } from 'motion/react';
import { Layers, Wrench, FolderGit2, Calendar, Cpu } from 'lucide-react';
import { SKILLS_LIST, TOOLS_LIST, STATS } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-500/25 text-purple-300 text-xs font-mono tracking-widest uppercase mb-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
          SKILLS
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight"
        >
          Tech Stack.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
        {/* Left Column: Proficiency Level Skill Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="flex items-center justify-between pb-2 border-b border-purple-500/15">
            <span className="text-sm font-mono text-purple-300/80 font-semibold uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-purple-400" />
              Proficiency Level
            </span>
          </div>

          <div className="space-y-4 pt-1">
            {SKILLS_LIST.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center text-xs sm:text-sm font-medium">
                  <span className="text-purple-100 flex items-center gap-2 font-mono">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                    {skill.name}
                  </span>
                  <span className="font-mono text-xs text-purple-300/70">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="h-2 w-full bg-[#180d30] rounded-full overflow-hidden p-0.5 border border-purple-500/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 shadow-[0_0_10px_rgba(168,85,247,0.4)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Tools & Technologies and Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-6 flex flex-col justify-between gap-8"
        >
          {/* Tools & Tech Chips */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-purple-500/15">
              <span className="text-sm font-mono text-purple-300/80 font-semibold uppercase tracking-wider flex items-center gap-2">
                <Wrench size={16} className="text-purple-400" />
                Tools & Technologies
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {TOOLS_LIST.map((tool, idx) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04 }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#120726]/80 border border-purple-500/20 hover:border-purple-400/50 text-xs font-mono text-purple-200 hover:text-white transition-all transform hover:-translate-y-0.5 shadow-sm"
                >
                  {tool}
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3 Stat Highlight Cards */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
            {STATS.map((stat, idx) => {
              const icons = [
                <FolderGit2 key="1" size={18} className="text-purple-400 mb-1" />,
                <Calendar key="2" size={18} className="text-pink-400 mb-1" />,
                <Cpu key="3" size={18} className="text-cyan-400 mb-1" />,
              ];

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#160a30]/80 to-[#100624]/80 border border-purple-500/20 text-center shadow-lg hover:border-purple-400/40 transition-colors"
                >
                  {icons[idx]}
                  <span className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono text-purple-300/60 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
