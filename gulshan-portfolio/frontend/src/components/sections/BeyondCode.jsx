import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiGlobe, 
  FiCompass, 
  FiZap 
} from 'react-icons/fi';
import { beyondCodeData } from '../../data/portfolioData';
import { soundManager } from '../../utils/soundEffects';

export default function BeyondCode() {
  return (
    <section 
      id="beyond" 
      className="w-full bg-[#080808] text-white antialiased px-4 sm:px-6 md:px-8 lg:px-10 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 relative overflow-hidden border-t border-white/10 select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 rounded-full bg-[#FF3388]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-[#00F0FF]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono font-bold text-[#FF3388] uppercase tracking-widest block mb-2">
              {beyondCodeData.eyebrow}
            </span>
            <h2 className="font-black uppercase text-center text-white tracking-tight hero-heading text-3xl sm:text-4xl md:text-5xl mb-3">
              BEYOND THE CODE
            </h2>
            <p className="text-sm sm:text-base text-[#BBCCD7] max-w-2xl mx-auto">
              {beyondCodeData.description}
            </p>
          </motion.div>
        </div>

        {/* 1. Spoken Languages Cards Grid */}
        <div>
          <div className="flex items-center gap-2 mb-4 text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
            <FiGlobe />
            <span>COMMUNICATION & SPOKEN LANGUAGES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {beyondCodeData.languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => soundManager.play('hover')}
                className={`p-5 rounded-2xl bg-[#141415] border ${lang.neonBorder} shadow-[0_10px_24px_rgba(0,0,0,0.85)] flex flex-col justify-between hover:scale-105 transition-all duration-300 ${lang.glowShadow}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h4 className="text-xl font-black uppercase tracking-tight hero-heading text-white">
                      {lang.name}
                    </h4>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${lang.tagBg}`}>
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="text-xs text-[#BBCCD7] font-mono">
                    {lang.level}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#BBCCD7]/60">
                  <span>Fluency Status</span>
                  <span className={lang.accentColor}>● Active</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Four Core Mindset Pillars */}
        <div>
          <div className="flex items-center gap-2 mb-4 text-xs font-mono font-bold text-[#00FF88] uppercase tracking-wider">
            <FiCompass />
            <span>CORE MINDSET & VALUES</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {beyondCodeData.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.keyword}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => soundManager.play('hover')}
                className={`p-5 rounded-2xl bg-[#141415] border ${pillar.border} hover:bg-[#18181A] shadow-[0_10px_24px_rgba(0,0,0,0.85)] flex flex-col justify-between hover:scale-105 transition-all duration-300 ${pillar.glow}`}
              >
                <div>
                  <span className="font-black text-2xl sm:text-3xl block hero-heading mb-1" style={{ color: pillar.accent }}>
                    {pillar.keyword}
                  </span>
                  <h4 className="text-sm font-bold uppercase tracking-tight text-white mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#BBCCD7] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[10px] font-mono text-[#BBCCD7]/60">
                  <FiZap style={{ color: pillar.accent }} />
                  <span>Principle 0{index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
