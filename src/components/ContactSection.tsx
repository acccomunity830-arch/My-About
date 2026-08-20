import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, Send, MessageCircle, ArrowUpRight } from 'lucide-react';
import { ContactModal } from './ContactModal';
import { PERSONAL_INFO } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  // Social cards: Instagram and WhatsApp
  const socialLinks = [
    {
      name: 'Instagram',
      handle: '@rx.yannz',
      url: 'https://www.instagram.com/rx.yannz?igsh=MTJ3YnY2cGZhZHgxcg==',
      icon: <Instagram size={24} className="text-purple-300 group-hover:text-pink-400 transition-colors" />,
      color: 'border-purple-500/20 hover:border-pink-500/50 hover:bg-purple-950/40',
      badge: 'Follow & DM',
    },
    {
      name: 'WhatsApp',
      handle: '085693279701',
      url: 'https://wa.me/6285693279701?text=Halo%20Febriansyah,%20saya%20tertarik%20untuk%20berkolaborasi!',
      icon: (
        <svg
          className="w-6 h-6 fill-current text-purple-300 group-hover:text-emerald-400 transition-colors"
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      ),
      color: 'border-purple-500/20 hover:border-emerald-500/50 hover:bg-emerald-950/20',
      badge: 'Chat Langsung',
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 max-w-4xl mx-auto text-center z-10">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-600/15 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-500/25 text-purple-300 text-xs font-mono tracking-widest uppercase mb-4"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
        CONTACT
      </motion.div>

      {/* Main Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-5xl md:text-6xl font-bold font-heading text-white tracking-tight mb-4"
      >
        Let's work together.
      </motion.h2>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-sm sm:text-base text-purple-200/80 max-w-xl mx-auto leading-relaxed mb-10"
      >
        Saya terbuka untuk kolaborasi, belajar bareng, dan proyek desain maupun coding! Hubungi saya lewat WhatsApp, Instagram, atau Email di bawah ini.
      </motion.p>

      {/* Social Cards Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mb-10"
      >
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            className={`group relative flex flex-col items-center justify-center p-6 rounded-2xl bg-[#110724]/70 border ${social.color} backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_10px_25px_-5px_rgba(147,51,234,0.3)] cursor-pointer`}
          >
            <div className="mb-3 transform group-hover:scale-110 transition-transform">
              {social.icon}
            </div>
            <span className="text-sm font-semibold text-white group-hover:text-purple-200 transition-colors">
              {social.name}
            </span>
            <span className="text-[11px] font-mono text-purple-400/70 group-hover:text-purple-300 transition-colors mt-0.5">
              {social.handle}
            </span>
            <div className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-mono text-purple-400/50 group-hover:text-purple-300 transition-colors">
              <span>{social.badge}</span>
              <ArrowUpRight size={12} />
            </div>
          </a>
        ))}
      </motion.div>

      {/* Direct Contact Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href={PERSONAL_INFO.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border border-emerald-400/30 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(52,211,153,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <MessageCircle size={16} className="text-emerald-100" />
          <span>Chat WhatsApp ({PERSONAL_INFO.whatsapp})</span>
        </a>

        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_25px_rgba(147,51,234,0.45)] hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Send size={16} className="text-purple-200" />
          <span>Kirim Email</span>
        </button>

        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-mono text-purple-300 bg-[#160a30]/80 hover:bg-purple-900/40 border border-purple-500/25 hover:border-purple-400/50 backdrop-blur-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Mail size={16} className="text-purple-400" />
          <span>{PERSONAL_INFO.email}</span>
        </a>
      </motion.div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};

