import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiInfo, FiX, FiCheck } from 'react-icons/fi';
import { projectsData, projectFilterCategories } from '../../data/portfolioData';
import SpotlightCard from '../common/SpotlightCard';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && activeProjectModal) {
        setActiveProjectModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProjectModal]);

  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="w-full text-[#F2ECE2] px-4 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 border-t border-[#342F2A]"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-start md:items-center md:text-center"
        >
          <span className="text-[11px] font-mono font-medium text-[#E05A40] tracking-[0.2em] uppercase mb-2">
            Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2ECE2] mb-3">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[#C2B9AC] max-w-xl">
            Real projects built with React, Java, and Python — focused on usability, clean code, and practical problem solving.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#1B1917]/80 border border-[#342F2A]">
            {projectFilterCategories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  className={`px-4 py-2 rounded-lg text-xs font-mono font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-[#E05A40] text-[#FFFBF7] shadow-sm'
                      : 'text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#1F1C19]/80'
                  }`}
                >
                  {cat.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="h-full"
              >
                <SpotlightCard className="group h-full">
                  <div className="h-full p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      {/* Top Row */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-mono font-medium text-[#E05A40] px-2.5 py-1 rounded-md bg-[#2F201C] border border-[#6E392E]">
                          {project.categoryLabel}
                        </span>
                        <span className="text-xs font-mono text-[#988F82]">
                          #{project.number}
                        </span>
                      </div>

                      {/* Project Title */}
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F2ECE2] mb-2 group-hover:text-[#E05A40] transition-colors">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-[#C2B9AC] leading-relaxed mb-5 line-clamp-2">
                        {project.shortDescription}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-1.5 mb-6 text-xs text-[#C2B9AC]">
                        {project.highlights.slice(0, 2).map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#E05A40] mt-0.5 font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#2F2A25] mb-5">
                        {project.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#1B1917]/70 text-[#DCD3C5] border border-[#342F2A]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <motion.a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
                              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2A2520] hover:bg-[#352F29] text-[#F2ECE2] border border-[#3E3730] text-xs font-mono font-medium transition-colors"
                              aria-label={`View ${project.title} on GitHub`}
                            >
                              <FiGithub size={13} />
                              <span>Code</span>
                            </motion.a>
                          )}

                          {project.liveUrl && (
                            <motion.a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
                              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#26231F] hover:bg-[#302B26] text-[#F2ECE2] border border-[#4A423A] text-xs font-mono font-medium transition-colors"
                              aria-label={`View live demo of ${project.title}`}
                            >
                              <FiExternalLink size={13} className="text-[#E05A40]" />
                              <span>Live Demo</span>
                            </motion.a>
                          )}
                        </div>

                        <motion.button
                          type="button"
                          onClick={() => setActiveProjectModal(project)}
                          whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
                          whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                          className="inline-flex items-center gap-1 text-xs font-mono text-[#C2B9AC] hover:text-[#E05A40] transition-colors p-1"
                          aria-label={`View details of ${project.title}`}
                        >
                          <FiInfo size={13} />
                          <span>Details</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0908]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl bg-[#1F1C19] border border-[#342F2A] rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#342F2A] bg-[#1B1917]">
                <div>
                  <span className="text-[11px] font-mono text-[#E05A40] uppercase tracking-wider">
                    {activeProjectModal.categoryLabel}
                  </span>
                  <h4 className="font-display text-xl font-semibold text-[#F2ECE2]">
                    {activeProjectModal.title}
                  </h4>
                </div>
                <motion.button
                  type="button"
                  whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
                  onClick={() => setActiveProjectModal(null)}
                  className="p-1.5 rounded-lg text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#1F1C19] transition-colors"
                  aria-label="Close project modal"
                >
                  <FiX size={18} />
                </motion.button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm text-[#C2B9AC] leading-relaxed">
                  {activeProjectModal.shortDescription}
                </p>

                <div>
                  <h5 className="text-xs font-mono uppercase text-[#988F82] mb-2">
                    Key Implementation Points:
                  </h5>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#DCD3C5]">
                    {activeProjectModal.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <FiCheck className="text-[#E05A40] mt-1 shrink-0" size={13} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-xs font-mono uppercase text-[#988F82] mb-2">
                    Technologies Used:
                  </h5>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProjectModal.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#1B1917] border border-[#342F2A] text-[#F2ECE2]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#2F2A25] flex flex-wrap items-center gap-3">
                  {activeProjectModal.githubUrl && (
                    <motion.a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A2520] hover:bg-[#352F29] text-[#F2ECE2] border border-[#3E3730] text-xs font-mono font-medium transition-colors"
                    >
                      <FiGithub size={14} />
                      <span>View GitHub Repository</span>
                    </motion.a>
                  )}
                  {activeProjectModal.liveUrl && (
                    <motion.a
                      href={activeProjectModal.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#26231F] hover:bg-[#302B26] text-[#F2ECE2] border border-[#4A423A] text-xs font-mono font-semibold transition-colors"
                    >
                      <FiExternalLink size={14} className="text-[#E05A40]" />
                      <span>Open Live Site</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
