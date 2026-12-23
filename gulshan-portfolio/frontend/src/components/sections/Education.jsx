import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiAward, 
  FiCalendar, 
  FiBookOpen, 
  FiMapPin, 
  FiX, 
  FiCheck,
  FiShield
} from 'react-icons/fi';
import { FaReact, FaJava } from 'react-icons/fa';
import { SiGooglecloud } from 'react-icons/si';
import { educationData, certificationsData } from '../../data/portfolioData';
import { soundManager } from '../../utils/soundEffects';

function getCertIcon(badge) {
  switch (badge) {
    case 'Web Development': return <FaReact className="text-[#00F0FF]" />;
    case 'Core CS & DSA': return <FaJava className="text-[#00FF88]" />;
    case 'AI & Cloud': return <SiGooglecloud className="text-[#D980FA]" />;
    case 'Cybersecurity': return <FiShield className="text-[#FFB800]" />;
    default: return <FiAward className="text-[#00F0FF]" />;
  }
}

export default function Education() {
  const [activeCert, setActiveCert] = useState(null);

  const handleOpenCert = (cert) => {
    soundManager.play('modal');
    setActiveCert(cert);
  };

  const handleCloseCert = () => {
    soundManager.play('click');
    setActiveCert(null);
  };

  return (
    <div className="space-y-0 select-none">
      
      {/* ======================================================== */}
      {/* 1. 3D CERTIFICATIONS GALLERY WALL SECTION                */}
      {/* ======================================================== */}
      <section 
        id="certifications" 
        className="w-full bg-[#080808] text-white antialiased px-4 sm:px-6 md:px-8 lg:px-10 pt-20 sm:pt-28 pb-20 sm:pb-28 relative overflow-hidden border-t border-white/10"
      >
        <div className="absolute top-1/4 -right-32 w-80 h-80 rounded-full bg-[#00F0FF]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14 relative z-10">
          
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141415] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-widest mb-3">
                <FiAward className="text-sm" />
                <span>STUDY & CREDENTIALS // CHAPTER 05</span>
              </div>

              <h2 className="font-black uppercase text-center text-white tracking-tight hero-heading text-3xl sm:text-5xl md:text-6xl mb-3">
                MILESTONES & <span className="bg-gradient-to-r from-[#00F0FF] via-[#00FF88] to-[#D980FA] bg-clip-text text-transparent">CERTIFICATIONS.</span>
              </h2>

              <p className="text-xs sm:text-sm font-mono text-[#BBCCD7]/70 uppercase tracking-widest max-w-xl mx-auto">
                Certificates are milestones • The real achievement is continuous mastery
              </p>
            </motion.div>
          </div>

          {/* 3D CERTIFICATES WALL GALLERY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {certificationsData.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => soundManager.play('hover')}
                onClick={() => handleOpenCert(cert)}
                style={{ perspective: 1000 }}
                className="group cursor-pointer"
              >
                <div
                  className={`p-5 sm:p-6 rounded-2xl bg-[#141415]/90 border ${cert.neonBorder} hover:border-[#00F0FF] backdrop-blur-xl shadow-[0_10px_24px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_30px_rgba(0,240,255,0.25)] h-full relative overflow-hidden`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2.5 rounded-xl bg-black/60 border border-white/10 text-lg shadow-inner">
                        {getCertIcon(cert.badge)}
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${cert.tagBg}`}>
                        {cert.badge}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-black uppercase tracking-tight hero-heading text-white mb-1.5 group-hover:text-[#00F0FF] transition-colors">
                      {cert.title}
                    </h3>

                    <p className={`text-xs font-mono font-semibold mb-2 ${cert.accentColor}`}>
                      {cert.issuer}
                    </p>

                    <p className="text-xs text-[#BBCCD7] leading-relaxed font-sans mb-4">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#BBCCD7]/70">
                    <span className="flex items-center gap-1">
                      <FiCalendar /> {cert.period}
                    </span>
                    <span className="text-[#00FF88] font-bold flex items-center gap-1">
                      <FiCheck /> Verified
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. ACADEMIC EDUCATION JOURNEY SECTION                    */}
      {/* ======================================================== */}
      <section 
        id="education" 
        className="w-full bg-[#0C0C0C] text-white antialiased px-4 sm:px-6 md:px-8 lg:px-10 pt-16 sm:pt-20 md:pt-24 pb-16 sm:pb-20 relative overflow-hidden border-t border-white/10"
      >
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full bg-[#FF3388]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14 relative z-10">
          
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141415] border border-[#00FF88]/40 text-xs font-mono font-bold text-[#00FF88] uppercase tracking-widest mb-3">
                <FiBookOpen className="text-sm" />
                <span>ACADEMICS // CHAPTER 06</span>
              </div>

              <h2 className="font-black uppercase text-center text-white tracking-tight hero-heading text-3xl sm:text-5xl md:text-6xl mb-3">
                ACADEMIC <span className="bg-gradient-to-r from-[#00FF88] via-[#00F0FF] to-[#D980FA] bg-clip-text text-transparent">FOUNDATIONS.</span>
              </h2>

              <p className="text-xs sm:text-sm font-mono text-[#BBCCD7]/70 uppercase tracking-widest max-w-xl mx-auto">
                Undergraduate degree in Computer Science Engineering alongside distinguished secondary coursework.
              </p>
            </motion.div>
          </div>

          <div className="space-y-6">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                onMouseEnter={() => soundManager.play('hover')}
                className={`p-6 sm:p-8 rounded-3xl bg-[#141415]/90 border ${edu.borderColor} hover:bg-[#18181A] backdrop-blur-xl shadow-[0_10px_24px_rgba(0,0,0,0.85)] transition-all duration-300`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border ${edu.badgeBg}`}>
                        {edu.duration}
                      </span>
                      <span className="text-xs font-mono text-[#00FF88] font-bold">
                        {edu.score}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight hero-heading text-white">
                      {edu.degree}
                    </h3>

                    <p className={`text-sm font-mono font-semibold mt-1 ${edu.accentColor}`}>
                      {edu.institution} {edu.location ? `• ${edu.location}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-[#BBCCD7]/70">
                    <FiMapPin className={edu.accentColor} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#BBCCD7] leading-relaxed mb-5 font-sans">
                  {edu.description}
                </p>

                {/* Coursework Pills */}
                {edu.coursework && (
                  <div className="pt-4 border-t border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#BBCCD7]/70 block mb-2 font-bold">
                      KEY COURSEWORK & FOCUS AREAS:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-[#BBCCD7]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* CERTIFICATE DETAIL INSPECTION MODAL                      */}
      {/* ======================================================== */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative w-full max-w-lg bg-[#141415] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-black/60 border border-white/10 text-xl">
                    {getCertIcon(activeCert.badge)}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                      {activeCert.issuer}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {activeCert.title}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={handleCloseCert}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white"
                >
                  <FiX size={16} />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#BBCCD7] leading-relaxed">
                {activeCert.description}
              </p>

              <div className="p-3 rounded-xl bg-black/50 border border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-[#BBCCD7]">Status:</span>
                <span className="text-[#00FF88] font-bold flex items-center gap-1">
                  <FiCheck /> Verified Credential
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <button
                  onClick={handleCloseCert}
                  className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
