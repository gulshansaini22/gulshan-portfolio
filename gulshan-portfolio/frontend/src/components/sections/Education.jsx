import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiBookOpen, 
  FiAward, 
  FiCalendar, 
  FiShield, 
} from 'react-icons/fi';
import { FaReact, FaJava } from 'react-icons/fa';
import { SiGooglecloud } from 'react-icons/si';
import { educationData, certificationsData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

export default function Education() {
  const getCertIcon = (badge) => {
    switch (badge) {
      case 'Web Development':
        return <FaReact className="text-[#61dafb]" />;
      case 'Core CS & DSA':
        return <FaJava className="text-[#f89820]" />;
      case 'Cybersecurity':
        return <FiShield className="text-[#10b981]" />;
      case 'AI & Cloud':
        return <SiGooglecloud className="text-[#4285f4]" />;
      default:
        return <FiAward className="text-accent-purple" />;
    }
  };

  return (
    <section id="education" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeading
          eyebrow="ACADEMIC & PROFESSIONAL PATH"
          title="Education & Certifications"
          subtitle="My academic milestones in Computer Science Engineering and industry-recognized certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Academic Education Timeline (7 Cols)                        */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
              <div className="w-9 h-9 rounded-xl bg-accent-purple/10 border border-accent-purple/25 flex items-center justify-center text-accent-purple text-lg shadow-sm">
                <FiBookOpen />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Academic Journey
              </h3>
            </div>

            {/* Timeline Wrapper */}
            <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-8 sm:space-y-10">
              {educationData.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative group"
                >
                  {/* Timeline Bullet Node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-bg-dark border-2 border-accent-purple group-hover:border-accent-cyan transition-colors flex items-center justify-center shadow-glow-purple/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple group-hover:bg-accent-cyan transition-colors" />
                  </div>

                  {/* Card Container */}
                  <div className="bg-bg-surface/50 hover:bg-bg-surface/80 border border-white/[0.08] hover:border-accent-purple/30 backdrop-blur-md rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-glass-card">
                    {/* Header Row: Duration & Score */}
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-accent-purple">
                        <FiCalendar className="text-xs" />
                        {item.duration}
                      </span>
                      {item.score && (
                        <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan">
                          {item.score}
                        </span>
                      )}
                    </div>

                    {/* Degree & Institution */}
                    <h4 className="text-lg font-bold font-display text-white mb-1">
                      {item.degree}
                    </h4>
                    <p className="text-xs sm:text-sm font-medium text-text-secondary mb-3">
                      {item.institution} {item.location ? `• ${item.location}` : ''}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Coursework Pills */}
                    {item.coursework && (
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
                        {item.coursework.map((course, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-text-secondary"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Certifications & Training Badges (5 Cols)                  */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-start">
            <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
              <div className="w-9 h-9 rounded-xl bg-accent-blue/10 border border-accent-blue/25 flex items-center justify-center text-accent-blue text-lg shadow-sm">
                <FiAward />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Certifications & Training
              </h3>
            </div>

            {/* Certifications Card Grid */}
            <div className="space-y-4">
              {certificationsData.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="bg-bg-surface/50 hover:bg-bg-surface/80 border border-white/[0.08] hover:border-accent-blue/40 backdrop-blur-md rounded-2xl p-5 transition-all duration-300 shadow-glass-card group"
                >
                  <div className="flex items-start gap-4">
                    {/* Certification Icon */}
                    <div 
                      className="w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/10 text-xl shadow-inner group-hover:scale-105 transition-transform"
                      style={{
                        backgroundColor: `${cert.accentColor}18`,
                      }}
                    >
                      {getCertIcon(cert.badge)}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Badge & Period */}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-accent-cyan">
                          {cert.badge}
                        </span>
                        <span className="text-[11px] font-mono text-text-muted">
                          {cert.period}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-sm sm:text-base font-bold font-display text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-accent-blue group-hover:bg-clip-text transition-colors mb-1 leading-snug">
                        {cert.title}
                      </h4>

                      {/* Issuer */}
                      <p className="text-xs font-mono text-accent-purple mb-2">
                        {cert.issuer}
                      </p>

                      {/* Description */}
                      <p className="text-xs text-text-muted leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
