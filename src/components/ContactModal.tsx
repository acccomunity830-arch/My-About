import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Copy, Check, Mail, MessageSquare, User, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, defaultSubject = '' }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: defaultSubject || 'Kolaborasi Proyek / Pertanyaan',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#6366f1', '#ec4899', '#ffffff'],
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#a855f7', '#8b5cf6', '#38bdf8', '#34d399'],
    });

    // Also trigger mailto as a fallback
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md -z-10"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#110724] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden my-auto"
        >
          {/* Top glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 hover:text-white hover:bg-purple-900 transition-colors z-10 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2.5">
              <Sparkles size={13} className="text-purple-400" />
              <span>Get In Touch</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Kirim Pesan ke Febriansyah
            </h3>
            <p className="text-xs sm:text-sm text-purple-200/70 mt-1.5">
              Ada ide kolaborasi, tawaran proyek, atau ingin diskusi teknologi?
            </p>
          </div>

          {/* Copy Direct Email Bar */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 mb-6">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail size={16} className="text-purple-400 flex-shrink-0" />
              <span className="text-xs sm:text-sm font-mono text-purple-200 truncate">
                {PERSONAL_INFO.email}
              </span>
            </div>
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-purple-200 hover:text-white text-xs font-mono font-medium transition-colors cursor-pointer flex-shrink-0"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-400" />
                  <span className="text-emerald-400">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-full bg-purple-600/30 border border-purple-400/40 flex items-center justify-center mx-auto text-purple-300">
                <Check size={24} />
              </div>
              <h4 className="text-lg font-bold font-heading text-white">
                Pesan Siap Dikirim!
              </h4>
              <p className="text-xs sm:text-sm text-purple-200/80">
                Aplikasi email Anda sedang dibuka. Terima kasih telah menghubungi!
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors cursor-pointer"
              >
                Selesai
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                  Nama Anda
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/50" />
                  <input
                    type="text"
                    required
                    placeholder="Masukkan nama atau institusi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                  Email Anda
                </label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-purple-400/50" />
                  <input
                    type="email"
                    required
                    placeholder="email.anda@contoh.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                  Pesan
                </label>
                <div className="relative">
                  <MessageSquare size={15} className="absolute left-3.5 top-3.5 text-purple-400/50" />
                  <textarea
                    required
                    rows={3}
                    placeholder="Tuliskan pesan atau detail proyek Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send size={16} />
                <span>Kirim Pesan</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
