import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiBookOpen,
  FiAward,
  FiCheckCircle,
  FiFileText,
} from 'react-icons/fi';
import {
  personalInfo,
  educationList,
  certificationsList,
} from '../../data/portfolioData';

export default function About({ onOpenResume }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="w-full text-[#F2ECE2] px-4 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 border-t border-[#342F2A]"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-start md:items-center md:text-center"
        >
          <span className="text-[11px] font-mono font-medium text-[#E05A40] tracking-[0.2em] uppercase mb-2">
            Background &amp; Credentials
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2ECE2] mb-3">
            About &amp; Education
          </h2>
          <p className="text-sm sm:text-base text-[#C2B9AC] max-w-xl">
            My academic foundation at Chandigarh University, software development focus, and verified technical training.
          </p>
        </motion.div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Bio */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-7 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] space-y-4 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
              <h3 className="font-display text-xl font-semibold text-[#F2ECE2] tracking-tight">
                Engineering Student &amp; Developer
              </h3>

              <p className="text-sm text-[#DCD3C5] leading-relaxed font-sans">
                {personalInfo.aboutText}
              </p>

              <p className="text-sm text-[#DCD3C5] leading-relaxed font-sans">
                Outside of curriculum coursework, I dedicate time to building personal web projects, practicing algorithmic problems on platforms, and experimenting with automation scripts.
              </p>

              {/* Summary Stats Table */}
              <div className="pt-4 border-t border-[#2F2A25] space-y-2.5 text-xs font-mono">
                <div className="flex justify-between py-1 border-b border-[#1B1917]">
                  <span className="text-[#988F82]">University</span>
                  <span className="text-[#F2ECE2] font-medium">{personalInfo.institution}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#1B1917]">
                  <span className="text-[#988F82]">Degree</span>
                  <span className="text-[#F2ECE2] font-medium">B.E. Computer Science</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#1B1917]">
                  <span className="text-[#988F82]">Duration</span>
                  <span className="text-[#F2ECE2] font-medium">{personalInfo.batch}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#1B1917]">
                  <span className="text-[#988F82]">CGPA</span>
                  <span className="text-[#E05A40] font-semibold">{personalInfo.cgpa}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#988F82]">Location</span>
                  <span className="text-[#F2ECE2] font-medium">{personalInfo.location}</span>
                </div>
              </div>

              <div className="pt-2">
                <motion.button
                  type="button"
                  onClick={onOpenResume}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#26231F] hover:bg-[#302B26] border border-[#4A423A] text-[#F2ECE2] text-xs font-mono font-medium transition-colors"
                >
                  <FiFileText className="text-[#E05A40]" />
                  <span>View Full In-Browser Resume</span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Academic Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#E05A40] uppercase tracking-wider">
                <FiBookOpen />
                <span>Academic Education</span>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <motion.div
                    key={edu.id}
                    whileHover={shouldReduceMotion ? {} : { y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="p-5 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] hover:border-[#6E6256] transition-colors space-y-2 shadow-[0_6px_20px_rgba(0,0,0,0.35)]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm sm:text-base font-bold text-[#F2ECE2]">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-[#E05A40] shrink-0">
                        {edu.duration}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#C2B9AC]">
                      <span className="font-medium text-[#DCD3C5]">{edu.institution}</span>
                      <span>•</span>
                      <span className="font-mono text-[#E05A40] font-medium">{edu.score}</span>
                    </div>

                    <p className="text-xs text-[#C2B9AC] leading-relaxed pt-1">
                      {edu.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Training & Certifications */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-xs font-mono font-medium text-[#E05A40] uppercase tracking-wider">
                <FiAward />
                <span>Technical Training &amp; Certifications</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {certificationsList.map((cert) => (
                  <motion.div
                    key={cert.id}
                    whileHover={shouldReduceMotion ? {} : { y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="p-4 rounded-xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] hover:border-[#6E6256] transition-colors flex flex-col justify-between shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-[11px] font-mono text-[#E05A40]">
                          {cert.period}
                        </span>
                        <FiCheckCircle className="text-[#E05A40] text-xs shrink-0" />
                      </div>

                      <h5 className="text-xs sm:text-sm font-semibold text-[#F2ECE2] mb-1">
                        {cert.title}
                      </h5>

                      <p className="text-[11px] font-mono text-[#988F82] mb-2">
                        {cert.issuer}
                      </p>

                      <p className="text-xs text-[#C2B9AC] leading-relaxed">
                        {cert.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
