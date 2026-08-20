import React from 'react';
import { motion } from 'motion/react';
import { User, Calendar, MapPin, GraduationCap, Briefcase, Sparkles, Quote } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const infoCards = [
    {
      label: 'Nama',
      value: PERSONAL_INFO.name,
      icon: <User size={16} className="text-purple-400" />,
    },
    {
      label: 'Umur',
      value: PERSONAL_INFO.age,
      icon: <Calendar size={16} className="text-pink-400" />,
    },
    {
      label: 'Gender',
      value: PERSONAL_INFO.gender,
      icon: <Sparkles size={16} className="text-indigo-400" />,
    },
    {
      label: 'Pendidikan',
      value: PERSONAL_INFO.education,
      icon: <GraduationCap size={16} className="text-emerald-400" />,
    },
    {
      label: 'Status',
      value: PERSONAL_INFO.status,
      icon: <Briefcase size={16} className="text-cyan-400" />,
    },
    {
      label: 'Location',
      value: PERSONAL_INFO.location,
      icon: <MapPin size={16} className="text-rose-400" />,
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 px-4 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-500/25 text-purple-300 text-xs font-mono tracking-widest uppercase mb-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
          ABOUT
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight"
        >
          A bit about myself.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Stylized Signature Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 h-full"
        >
          <div className="relative rounded-3xl bg-[#110724] border border-purple-500/20 p-8 sm:p-10 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[440px] overflow-hidden group shadow-xl">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/15 via-transparent to-purple-950/40 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

            {/* Decorative tech grid lines */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#8b5cf615_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf615_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Signature Graphic */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="text-xs font-mono tracking-widest text-purple-400/60 uppercase mb-4">
                DIGITAL IDENTITY
              </span>
              
              <h3 className="font-signature text-7xl sm:text-8xl md:text-9xl text-transparent bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text font-bold select-none drop-shadow-[0_0_25px_rgba(168,85,247,0.35)] transform -rotate-3 transition-transform group-hover:scale-105 duration-300">
                {PERSONAL_INFO.nickname}
              </h3>

              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent mt-4 mb-3" />

              <p className="text-xs font-mono text-purple-300/80 font-medium">
                {PERSONAL_INFO.name}
              </p>
              <p className="text-[11px] text-purple-400/50 mt-0.5">
                Junior Developer & Designer
              </p>
            </div>

            {/* Corner visual marks */}
            <div className="absolute top-4 left-4 text-purple-500/30 text-xs font-mono">+</div>
            <div className="absolute top-4 right-4 text-purple-500/30 text-xs font-mono">+</div>
            <div className="absolute bottom-4 left-4 text-purple-500/30 text-xs font-mono">+</div>
            <div className="absolute bottom-4 right-4 text-purple-500/30 text-xs font-mono">+</div>
          </div>
        </motion.div>

        {/* Right Column: Bio Paragraph & Bento Cards */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Bio Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-3.5 text-purple-200/90 leading-relaxed text-sm sm:text-base"
          >
            <p>
              Halo! Nama saya <span className="text-white font-semibold">{PERSONAL_INFO.name}</span>. Saya adalah seorang pelajar yang senang mencoba hal-hal baru dan aktif dalam berbagai kegiatan di sekolah, terutama dalam bidang organisasi dan kepanitiaan.
            </p>
            <p className="text-purple-300/85 text-sm">
              Saya memiliki ketertarikan pada dunia teknologi, kreativitas, dan organisasi. Saya juga senang bekerja sama dengan orang lain, belajar dari pengalaman, serta mengembangkan kemampuan diri agar menjadi lebih baik.
            </p>
            <p className="text-purple-300/75 text-sm">
              Saya percaya bahwa setiap pengalaman, baik keberhasilan maupun kesalahan, dapat menjadi pembelajaran untuk berkembang. Ke depannya, saya ingin terus meningkatkan kemampuan, menjadi pribadi yang lebih bertanggung jawab, percaya diri, dan bisa memberikan kontribusi positif bagi orang-orang di sekitar saya.
            </p>
          </motion.div>

          {/* 6 Bento Info Grid Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2"
          >
            {infoCards.map((card, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#120826]/70 border border-purple-500/15 hover:border-purple-500/35 transition-all group backdrop-blur-sm shadow-sm"
              >
                <div className="w-9 h-9 rounded-xl bg-purple-950/80 border border-purple-500/25 flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0">
                  {card.icon}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-mono text-purple-300/60 uppercase tracking-wider">
                    {card.label}
                  </span>
                  <span className="text-sm font-semibold text-white truncate">
                    {card.value}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Developer Motto Quote Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative p-5 rounded-2xl bg-gradient-to-r from-[#140a2c] to-[#100624] border border-purple-500/20 mt-2 shadow-lg"
          >
            <Quote size={20} className="text-purple-400/40 mb-2" />
            <p className="text-xs sm:text-sm italic text-purple-200/90 leading-relaxed">
              "{PERSONAL_INFO.developerMotto}"
            </p>
            <p className="text-[11px] font-mono text-purple-400 font-semibold mt-3 flex items-center gap-1.5">
              <span>—</span>
              <span>{PERSONAL_INFO.mottoAuthor}</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
