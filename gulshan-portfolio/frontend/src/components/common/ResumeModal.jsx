import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiX,
  FiDownload,
  FiMail,
  FiMapPin,
  FiBookOpen,
  FiAward,
  FiCode,
} from 'react-icons/fi';
import {
  personalInfo,
  educationList,
  certificationsList,
  projectsData,
} from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('full');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0A0908]/80 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal Content Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl bg-[#1F1C19] border border-[#342F2A] rounded-2xl shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#342F2A] bg-[#1B1917]">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-[#E05A40]" />
              <div>
                <h3 className="font-display font-semibold text-[#F2ECE2] text-base sm:text-lg">
                  {personalInfo.name} — Resume
                </h3>
                <span className="text-[11px] font-mono text-[#C2B9AC]">
                  {personalInfo.title}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2A2520] hover:bg-[#352F29] text-[#F2ECE2] border border-[#3E3730] text-xs font-mono transition-colors"
              >
                <FiDownload size={13} />
                <span>Print / Save</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="p-1.5 rounded-lg text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#1F1C19] transition-colors"
                aria-label="Close resume modal"
              >
                <FiX size={18} />
              </motion.button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 px-5 py-2.5 bg-[#141311] border-b border-[#342F2A] overflow-x-auto">
            {[
              { id: 'full', label: 'Full Overview' },
              { id: 'education', label: 'Education' },
              { id: 'projects', label: 'Projects' },
              { id: 'skills', label: 'Skills' },
              { id: 'certifications', label: 'Certifications' },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#2F201C] text-[#E05A40] border border-[#6E392E] font-medium'
                    : 'text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#1B1917]/60'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-[#F2ECE2] text-sm">
            {/* Contact & Bio Card */}
            <div className="p-4 rounded-xl bg-[#141311] border border-[#342F2A] space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="font-display font-semibold text-[#F2ECE2] text-base">
                    {personalInfo.name}
                  </h4>
                  <p className="text-xs text-[#E05A40] font-mono">
                    {personalInfo.institution} • B.E. Computer Science ({personalInfo.batch})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#C2B9AC] font-mono">
                  <span className="flex items-center gap-1">
                    <FiMapPin size={12} className="text-[#E05A40]" />
                    <span>{personalInfo.location}</span>
                  </span>
                  <span>•</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-1 text-[#DCD3C5] hover:text-[#E05A40]"
                  >
                    <FiMail size={12} className="text-[#E05A40]" />
                    <span>{personalInfo.email}</span>
                  </a>
                </div>
              </div>

              <p className="text-xs text-[#DCD3C5] leading-relaxed pt-1">
                {personalInfo.aboutText}
              </p>
            </div>

            {/* Education */}
            {(activeTab === 'full' || activeTab === 'education') && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E05A40] uppercase">
                  <FiBookOpen />
                  <span>Education</span>
                </div>

                <div className="space-y-3">
                  {educationList.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-3.5 rounded-xl bg-[#141311] border border-[#342F2A] space-y-1"
                    >
                      <div className="flex justify-between items-center text-xs gap-2">
                        <span className="font-semibold text-[#F2ECE2]">{edu.degree}</span>
                        <span className="text-[#E05A40] font-mono shrink-0">{edu.duration}</span>
                      </div>
                      <div className="text-xs text-[#C2B9AC] flex gap-2">
                        <span>{edu.institution}</span>
                        <span>•</span>
                        <span className="font-mono text-[#E05A40] font-medium">{edu.score}</span>
                      </div>
                      <p className="text-xs text-[#C2B9AC] leading-relaxed pt-1">
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {(activeTab === 'full' || activeTab === 'projects') && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E05A40] uppercase">
                  <FiCode />
                  <span>Key Projects</span>
                </div>

                <div className="space-y-3">
                  {projectsData.map((project) => (
                    <div
                      key={project.id}
                      className="p-3.5 rounded-xl bg-[#141311] border border-[#342F2A] space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-[#F2ECE2]">
                          {project.title}
                        </span>
                        <div className="flex gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-mono text-[#C2B9AC] hover:text-[#F2ECE2]"
                            >
                              Code
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-mono text-[#E05A40] hover:underline"
                            >
                              Demo
                            </a>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[#C2B9AC]">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1B1917] text-[#DCD3C5] border border-[#342F2A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills */}
            {(activeTab === 'full' || activeTab === 'skills') && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E05A40] uppercase">
                  <FiAward />
                  <span>Technical Skills</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#141311] border border-[#342F2A]">
                    <span className="text-[#E05A40] font-mono block mb-1">Programming Languages</span>
                    <span className="text-[#DCD3C5] leading-relaxed">
                      Java, Python, C++, C, JavaScript (ES6+)
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141311] border border-[#342F2A]">
                    <span className="text-[#E05A40] font-mono block mb-1">Web Development</span>
                    <span className="text-[#DCD3C5] leading-relaxed">
                      React.js, Tailwind CSS, HTML5, CSS3, REST APIs
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141311] border border-[#342F2A]">
                    <span className="text-[#E05A40] font-mono block mb-1">Databases &amp; Tools</span>
                    <span className="text-[#DCD3C5] leading-relaxed">
                      MySQL, Git, GitHub, VS Code
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#141311] border border-[#342F2A]">
                    <span className="text-[#E05A40] font-mono block mb-1">Core CS Fundamentals</span>
                    <span className="text-[#DCD3C5] leading-relaxed">
                      Data Structures &amp; Algorithms, OOP, DBMS, OS Basics
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Certifications */}
            {(activeTab === 'full' || activeTab === 'certifications') && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#E05A40] uppercase">
                  <FiAward />
                  <span>Technical Training &amp; Certifications</span>
                </div>

                <div className="space-y-2">
                  {certificationsList.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3 rounded-xl bg-[#141311] border border-[#342F2A] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-[#F2ECE2] block">
                          {cert.title}
                        </span>
                        <span className="text-[#C2B9AC] font-mono">
                          {cert.issuer}
                        </span>
                      </div>
                      <span className="text-[#E05A40] font-mono text-[11px] shrink-0">
                        {cert.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="px-5 py-3 border-t border-[#342F2A] bg-[#1B1917] flex items-center justify-between text-xs text-[#C2B9AC] font-mono">
            <span>Chandigarh University • Class of 2027</span>
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={onClose}
              className="px-3 py-1 rounded bg-[#1F1C19] hover:bg-[#26231F] border border-[#342F2A] text-[#F2ECE2] transition-colors"
            >
              Close
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
