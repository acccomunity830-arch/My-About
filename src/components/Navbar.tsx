import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, ChevronRight, Menu, X, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onHireClick: () => void;
  onSourceCodeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onHireClick, onSourceCodeClick }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 py-4 sm:py-6 pointer-events-none">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-6 px-3 sm:px-5 py-2.5 rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-[#0e0720]/85 border-purple-500/30 shadow-[0_8px_30px_rgb(0,0,0,0.45)] backdrop-blur-xl'
            : 'bg-[#120a28]/70 border-purple-500/20 backdrop-blur-md'
        }`}
      >
        {/* Brand / Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 px-2.5 py-1.5 rounded-full hover:bg-purple-950/40 transition-colors group cursor-pointer"
        >
          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 group-hover:scale-105 transition-transform">
            <Code2 size={14} className="text-purple-400" />
          </span>
          <span className="font-heading font-bold text-sm tracking-wide text-white group-hover:text-purple-300 transition-colors">
            {PERSONAL_INFO.nickname}
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-[#1a0f35]/50 px-2 py-1 rounded-full border border-purple-500/10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-purple-200/70 hover:text-white hover:bg-purple-900/20'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-purple-600/30 border border-purple-400/40 -z-10 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right CTA Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onSourceCodeClick}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-full text-xs font-semibold text-purple-200 bg-purple-950/60 hover:bg-purple-900/80 border border-purple-500/30 hover:border-purple-400/50 shadow-[0_0_12px_rgba(168,85,247,0.2)] transition-all cursor-pointer"
            title="Lihat Semua Source Code & Download PDF"
          >
            <Code2 size={13} className="text-pink-400" />
            <span className="hidden sm:inline">Source Code / PDF</span>
            <span className="sm:hidden">Code</span>
          </button>

          <button
            onClick={onHireClick}
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 border border-purple-400/30 shadow-[0_0_15px_rgba(147,51,234,0.35)] hover:shadow-[0_0_22px_rgba(168,85,247,0.55)] transition-all transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <span>Hire Me</span>
            <ChevronRight size={13} className="text-purple-200" />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full bg-purple-950/60 border border-purple-500/20 text-purple-200 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden fixed top-20 left-4 right-4 bg-[#110726]/95 border border-purple-500/30 rounded-2xl p-4 shadow-2xl backdrop-blur-2xl z-50 flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-purple-600/30 text-white border border-purple-400/30 font-semibold'
                    : 'text-purple-200/80 hover:bg-purple-950/40 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.id && <Sparkles size={14} className="text-purple-400" />}
              </button>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSourceCodeClick();
              }}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-purple-200 bg-purple-950/80 border border-purple-500/40 mt-2"
            >
              <div className="flex items-center gap-2">
                <Code2 size={16} className="text-pink-400" />
                <span>Source Code & PDF Exporter</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-600/40 text-purple-200">PDF</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
