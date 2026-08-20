import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Sparkles, Check, MessageSquare, Phone, Mail, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HireModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HireModal: React.FC<HireModalProps> = ({ isOpen, onClose }) => {
  const [projectType, setProjectType] = useState('Website / Web App');
  const [timeline, setTimeline] = useState('1 - 2 Minggu');
  const [message, setMessage] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const projectTypes = [
    'Website / Landing Page',
    'Web Application (React)',
    'Frontend Slicing',
    'Custom Script / Python',
    'Lainnya / Kolaborasi'
  ];

  const timelines = ['< 1 Minggu', '1 - 2 Minggu', '1 Bulan', 'Fleksibel'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#a855f7', '#6366f1', '#ec4899', '#38bdf8'],
    });

    const subject = `Tawaran Proyek: ${projectType} - dari ${clientName}`;
    const body = `Halo Febriansyah Azhari,\n\nNama: ${clientName}\nEmail: ${clientEmail}\nJenis Proyek: ${projectType}\nEstimasi Timeline: ${timeline}\n\nDetail Proyek:\n${message}`;

    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md -z-10"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#110724] border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden my-auto"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 hover:text-white hover:bg-purple-900 transition-colors z-10 cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-950/70 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2.5">
              <Sparkles size={13} className="text-purple-400" />
              <span>Hire / Collaboration</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Mulai Proyek Bersama
            </h3>
            <p className="text-xs sm:text-sm text-purple-200/70 mt-1.5">
              Ceritakan kebutuhan website atau aplikasi yang ingin Anda kembangkan.
            </p>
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
                Brief Terkirim!
              </h4>
              <p className="text-xs sm:text-sm text-purple-200/80">
                Email Anda siap dikirimkan langsung ke Febriansyah Azhari.
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-6 py-2 rounded-xl text-xs font-semibold text-white bg-purple-600 hover:bg-purple-500 transition-colors cursor-pointer"
              >
                Tutup
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                  Jenis Proyek
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {projectTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        projectType === type
                          ? 'bg-purple-600 text-white border border-purple-400/40 shadow-sm'
                          : 'bg-[#160a30] text-purple-300/70 border border-purple-500/20 hover:border-purple-400/40 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                    Nama Anda / Brand
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama Anda"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                    Email Kontak
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@anda.com"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-purple-300/80 mb-1.5 uppercase tracking-wider">
                  Detail Kebutuhan
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Jelaskan gambaran proyek, target waktu, atau referensi desain..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#160a30] border border-purple-500/20 focus:border-purple-400 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-purple-400/30 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Send size={15} />
                <span>Kirim Brief Proyek</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
