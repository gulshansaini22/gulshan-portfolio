import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar } from 'react-icons/fi';
import { experiencesData } from '../../data/portfolioData';
import { soundManager } from '../../utils/soundEffects';

export default function Services() {
  return (
    <section 
      id="experience" 
      className="w-full bg-[#0C0C0C] text-white antialiased px-4 sm:px-6 md:px-8 lg:px-10 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 relative overflow-hidden border-t border-white/10 select-none"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-[#00FF88]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono font-bold text-[#00FF88] uppercase tracking-widest block mb-2">
              02 // TRACK RECORD
            </span>
            <h2 className="font-black uppercase text-center text-white tracking-tight hero-heading text-3xl sm:text-4xl md:text-5xl mb-3">
              EXPERIENCES & TECHNICAL TRAINING
            </h2>
            <p className="text-sm sm:text-base text-[#BBCCD7] max-w-2xl mx-auto">
              Hands-on software development training, intensive algorithmic problem solving, and research modeling contributions.
            </p>
          </motion.div>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {experiencesData.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              onMouseEnter={() => soundManager.play('hover')}
              className={`p-6 sm:p-7 rounded-2xl bg-[#141415] border ${exp.borderColor} hover:bg-[#18181A] shadow-[0_10px_24px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300 hover:scale-[1.02]`}
            >
              <div>
                {/* Header Tag & Period */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase border ${exp.badgeBg}`}>
                    {exp.type}
                  </span>
                  <span className="text-xs font-mono text-[#BBCCD7]/70 flex items-center gap-1">
                    <FiCalendar className="text-[10px]" />
                    {exp.period}
                  </span>
                </div>

                {/* Role Title & Org */}
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white hero-heading mb-1">
                  {exp.role}
                </h3>
                <p className={`text-xs font-mono font-semibold mb-4 ${exp.accentColor}`}>
                  {exp.organization}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#BBCCD7] leading-relaxed mb-6 font-sans">
                  {exp.description}
                </p>

                {/* Deliverables */}
                <div className="space-y-2 mb-6">
                  {exp.deliverables.map((deliv, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#D7E2EA]">
                      <span className={`${exp.accentColor} mt-0.5 font-bold`}>▹</span>
                      <span className="leading-snug">{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {exp.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#BBCCD7]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
