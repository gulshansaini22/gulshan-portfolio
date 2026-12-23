import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  FiCompass, 
  FiCpu, 
  FiLayers, 
  FiTerminal, 
  FiAward, 
  FiArrowRight, 
  FiArrowLeft,
  FiZap,
  FiCode
} from 'react-icons/fi';
import { soundManager } from '../../utils/soundEffects';

const TIMELINE_DATA = [
  {
    year: '2026',
    title: 'AI & Full-Stack Platform Engineering',
    tagline: 'NEXT-GEN ARCHITECTURES & AUTOMATION',
    description: 'Engineering high-performance full-stack applications with AI integrations, automated cloud microservices, reactive UI pipelines, and enterprise-grade system resilience.',
    skills: ['React 19', 'Full-Stack Node/Express', 'AI/LLM Pipelines', 'Cloud Architecture', 'Real-Time WebSockets'],
    accent: '#00F0FF',
    glow: 'rgba(0, 240, 255, 0.4)',
    stat: '99.9% Uptime Mindset',
    icon: FiCpu,
  },
  {
    year: '2025',
    title: 'Core Computer Science & Systems Mastery',
    tagline: 'ALGORITHMS, DATA STRUCTURES & SQL ENGINE',
    description: 'Deep-diving into algorithmic complexity, advanced Java OOP paradigms, relational database indexing, and scalable distributed system design patterns.',
    skills: ['Data Structures & Algorithms', 'Core Java', 'DBMS & PostgreSQL', 'System Design', 'Operating Systems'],
    accent: '#00FF88',
    glow: 'rgba(0, 255, 136, 0.4)',
    stat: '500+ Problems Solved',
    icon: FiTerminal,
  },
  {
    year: '2024',
    title: 'Full-Stack Foundations & Modern UI Physics',
    tagline: 'MODERN JAVASCRIPT & REACT ECOSYSTEM',
    description: 'Built interactive digital products, full-stack REST API backends, reactive state management architectures, and 3D web graphics pipelines.',
    skills: ['JavaScript (ESNext)', 'React & Tailwind', 'REST API Design', 'Three.js & Canvas', 'Git & CI/CD'],
    accent: '#D980FA',
    glow: 'rgba(217, 128, 250, 0.4)',
    stat: '15+ Projects Shipped',
    icon: FiLayers,
  },
  {
    year: '2023',
    title: 'Origins & Engineering Odyssey',
    tagline: 'CHANDIGARH UNIVERSITY · COMPUTER SCIENCE',
    description: 'Commenced Bachelor of Engineering in Computer Science (Class of 2027), establishing strong mathematical, computational, and software engineering cornerstones.',
    skills: ['C / C++', 'Object-Oriented Programming', 'Computational Logic', 'Web Standards', 'Data Analysis'],
    accent: '#FFB800',
    glow: 'rgba(255, 184, 0, 0.4)',
    stat: '7.2 CGPA Foundation',
    icon: FiAward,
  },
];

export default function ChronoJourney3D() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [8, 0, -8]);
  const translateY = useTransform(smoothProgress, [0, 1], [40, -40]);

  const handleSelect = (idx) => {
    soundManager.play('tab');
    setActiveIdx(idx);
  };

  const handlePrev = () => {
    if (activeIdx > 0) {
      soundManager.play('click');
      setActiveIdx(activeIdx - 1);
    }
  };

  const handleNext = () => {
    if (activeIdx < TIMELINE_DATA.length - 1) {
      soundManager.play('click');
      setActiveIdx(activeIdx + 1);
    }
  };

  const currentItem = TIMELINE_DATA[activeIdx];

  return (
    <section
      id="chrono"
      ref={sectionRef}
      className="relative min-h-screen py-24 sm:py-32 bg-[#0C0C0C] text-[#D7E2EA] overflow-hidden select-none flex flex-col justify-center"
    >
      {/* 3D Grid & Background Laser Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,240,255,0.08)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/30 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full relative z-10">
        
        {/* SECTION HEADER: High-Fashion Kinetic Chrono Typography */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141415] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-widest mb-3">
            <FiCompass className="animate-spin text-sm" style={{ animationDuration: '8s' }} />
            <span>CHRONO TIMELINE // CHAPTER 02</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
            A JOURNEY THROUGH <span className="bg-gradient-to-r from-[#00F0FF] via-[#00FF88] to-[#D980FA] bg-clip-text text-transparent">TIME.</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-mono text-[#BBCCD7]/70 uppercase tracking-widest max-w-xl">
            Ideas • Experiences • Systems • Projects • Growth
          </p>
        </div>

        {/* 3D PERSPECTIVE TIMELINE STAGE */}
        <motion.div
          style={{
            perspective: 1400,
            rotateX,
            translateY,
          }}
          className="w-full flex flex-col items-center"
        >
          {/* TIMELINE TIME SCRUBBER RAIL */}
          <div className="flex items-center justify-between w-full max-w-3xl mb-8 px-2 sm:px-6 relative">
            {/* Connecting Laser Line */}
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[2px] bg-white/15 z-0" />
            
            {TIMELINE_DATA.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => soundManager.play('hover')}
                  className="relative z-10 flex flex-col items-center group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-mono font-black text-xs sm:text-sm transition-all duration-300 ${
                      isActive
                        ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.8)] scale-110'
                        : 'bg-[#141415] text-[#BBCCD7] border border-white/20 group-hover:border-white/60 group-hover:scale-105'
                    }`}
                    style={{
                      borderColor: isActive ? item.accent : undefined,
                      boxShadow: isActive ? `0 0 25px ${item.glow}` : undefined,
                    }}
                  >
                    {item.year.slice(2)}
                  </div>
                  <span
                    className={`mt-2 text-[10px] font-mono tracking-wider uppercase transition-colors ${
                      isActive ? 'text-white font-bold' : 'text-[#BBCCD7]/50 group-hover:text-white'
                    }`}
                  >
                    {item.year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* MAIN 3D HOLOGRAPHIC CHRONO CARD */}
          <div className="w-full max-w-4xl relative">
            <motion.div
              key={currentItem.year}
              initial={{ opacity: 0, scale: 0.94, z: -80 }}
              animate={{ opacity: 1, scale: 1, z: 0 }}
              exit={{ opacity: 0, scale: 0.94, z: -80 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl p-6 sm:p-10 bg-[#141415]/90 border backdrop-blur-2xl relative overflow-hidden shadow-2xl transition-all duration-500"
              style={{
                transformStyle: 'preserve-3d',
                borderColor: `${currentItem.accent}60`,
                boxShadow: `0 20px 60px -15px ${currentItem.glow}`,
              }}
            >
              {/* Background Ambient Glow */}
              <div
                className="absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-40 transition-all duration-700"
                style={{ backgroundColor: currentItem.accent }}
              />

              {/* CARD TOP ROW */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg border"
                    style={{
                      backgroundColor: '#0C0C0C',
                      borderColor: currentItem.accent,
                      color: currentItem.accent,
                    }}
                  >
                    <currentItem.icon />
                  </div>
                  <div>
                    <span
                      className="text-xs font-mono font-bold tracking-widest uppercase block"
                      style={{ color: currentItem.accent }}
                    >
                      {currentItem.tagline}
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-white">
                      YEAR {currentItem.year}
                    </span>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-black/60 border border-white/15 text-xs font-mono font-bold text-white shadow-inner flex items-center gap-2">
                  <FiZap style={{ color: currentItem.accent }} />
                  <span>{currentItem.stat}</span>
                </div>
              </div>

              {/* CARD TITLE & DESCRIPTION */}
              <div className="space-y-4 mb-8 relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug">
                  {currentItem.title}
                </h3>
                <p className="text-sm sm:text-base text-[#BBCCD7] leading-relaxed">
                  {currentItem.description}
                </p>
              </div>

              {/* CARD SKILLS CHIPS */}
              <div className="relative z-10 mb-8">
                <span className="text-[11px] font-mono text-[#BBCCD7]/60 uppercase tracking-widest block mb-2.5">
                  CORE TECH & MILESTONES
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentItem.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      onMouseEnter={() => soundManager.play('hover')}
                      className="px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs font-mono text-white/90 hover:border-white/40 hover:scale-105 transition-all shadow-sm flex items-center gap-1.5"
                    >
                      <FiCode className="text-[10px]" style={{ color: currentItem.accent }} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* CARD CONTROLS FOOTER */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 relative z-10">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={activeIdx === 0}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-white transition-colors"
                    aria-label="Previous milestone"
                  >
                    <FiArrowLeft />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={activeIdx === TIMELINE_DATA.length - 1}
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 disabled:opacity-30 disabled:pointer-events-none border border-white/10 text-white transition-colors"
                    aria-label="Next milestone"
                  >
                    <FiArrowRight />
                  </button>
                  <span className="text-xs font-mono text-[#BBCCD7]/60 ml-2">
                    0{activeIdx + 1} / 0{TIMELINE_DATA.length}
                  </span>
                </div>

                <a
                  href="#projects"
                  onClick={() => soundManager.play('click')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-white hover:text-[#00F0FF] transition-colors"
                >
                  <span>SEE PROJECTS</span>
                  <FiArrowRight />
                </a>
              </div>
            </motion.div>
          </div>

          {/* CHRONO STATS SUMMARY STRIP */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mt-8">
            <div className="p-4 rounded-2xl bg-[#141415] border border-white/10 text-center">
              <strong className="text-2xl sm:text-3xl font-black text-white block">4+</strong>
              <span className="text-[11px] font-mono text-[#00F0FF] uppercase tracking-wider">Years Growth</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#141415] border border-white/10 text-center">
              <strong className="text-2xl sm:text-3xl font-black text-white block">15+</strong>
              <span className="text-[11px] font-mono text-[#00FF88] uppercase tracking-wider">Projects Built</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#141415] border border-white/10 text-center">
              <strong className="text-2xl sm:text-3xl font-black text-white block">500+</strong>
              <span className="text-[11px] font-mono text-[#D980FA] uppercase tracking-wider">DSA Solved</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#141415] border border-white/10 text-center">
              <strong className="text-2xl sm:text-3xl font-black text-white block">∞</strong>
              <span className="text-[11px] font-mono text-[#FFB800] uppercase tracking-wider">Passion to Build</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
