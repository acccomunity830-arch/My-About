import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ParticleBackground } from './components/ParticleBackground';
import { HireModal } from './components/HireModal';
import { SourceCodeModal } from './components/SourceCodeModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [sourceCodeModalOpen, setSourceCodeModalOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07030d] text-slate-100 selection:bg-purple-600 selection:text-white overflow-x-hidden font-sans">
      {/* Intro Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex flex-col min-h-screen"
      >
        {/* Interactive starry particle canvas */}
        <ParticleBackground />

        {/* Floating Top Navbar */}
        <Navbar
          onHireClick={() => setHireModalOpen(true)}
          onSourceCodeClick={() => setSourceCodeModalOpen(true)}
        />

        <main className="flex-grow">
          {/* Hero Section */}
          <HeroSection
            onContactClick={() => scrollTo('contact')}
            onAboutMe={() => scrollTo('about')}
            onSourceCodeClick={() => setSourceCodeModalOpen(true)}
          />

          {/* Marquee Ticker 1 */}
          <MarqueeTicker />

          {/* About Section */}
          <AboutSection />

          {/* Skills Section */}
          <SkillsSection />

          {/* Marquee Ticker 2 (Reverse) */}
          <MarqueeTicker reverse />

          {/* Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer onSourceCodeClick={() => setSourceCodeModalOpen(true)} />

        {/* Hire Me / Collaboration Modal */}
        <HireModal
          isOpen={hireModalOpen}
          onClose={() => setHireModalOpen(false)}
        />

        {/* Source Code & PDF Exporter Modal */}
        <SourceCodeModal
          isOpen={sourceCodeModalOpen}
          onClose={() => setSourceCodeModalOpen(false)}
        />
      </motion.div>
    </div>
  );
}
