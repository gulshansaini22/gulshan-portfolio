import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiExternalLink, 
  FiGithub, 
  FiFolder, 
  FiCheckCircle,
  FiFileText,
  FiActivity,
  FiLayers,
  FiBook
} from 'react-icons/fi';
import { projectsData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'Web Development', label: 'Web Applications' },
    { id: 'Python / Automation', label: 'Python & Automation' },
    { id: 'Machine Learning / Research', label: 'ML & Research' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  const getProjectIcon = (category, id) => {
    if (id === 'library-management-system') return <FiBook className="text-accent-cyan" />;
    switch (category) {
      case 'Web Development':
        return <FiLayers className="text-accent-cyan" />;
      case 'Python / Automation':
        return <FiFileText className="text-accent-purple" />;
      case 'Machine Learning / Research':
        return <FiActivity className="text-emerald-400" />;
      default:
        return <FiFolder className="text-accent-purple" />;
    }
  };

  return (
    <section id="projects" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeading
          eyebrow="ENGINEERING CASE STUDIES"
          title="Featured Software Projects"
          subtitle="Real-world web applications, Python automation tools, and research models built with modern software architecture."
        />

        {/* Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center mb-12 overflow-x-auto no-scrollbar pb-2 pt-1 px-1">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-bg-surface/60 border border-white/[0.08] backdrop-blur-md shadow-inner">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 whitespace-nowrap focus:outline-none select-none cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 bg-gradient-to-r from-accent-purple/40 to-accent-blue/40 border border-accent-purple/50 rounded-xl -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative bg-bg-surface/40 hover:bg-bg-surface/75 border border-white/[0.08] hover:border-accent-purple/40 backdrop-blur-xl rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-glass-card hover:shadow-glow-purple/20 transition-all duration-300 overflow-hidden"
              >
                {/* Ambient Light */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent-purple/10 rounded-full blur-3xl -z-10 pointer-events-none group-hover:bg-accent-purple/25 transition-colors duration-500" />

                <div>
                  {/* Card Header Row */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                      {getProjectIcon(project.category, project.id)}
                    </div>
                    
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/25 text-purple-300 font-medium">
                      {project.category}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-purple-200 group-hover:to-accent-cyan group-hover:bg-clip-text transition-colors mb-2 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-xs text-accent-cyan/90 font-mono mb-4">
                    {project.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2 mb-6">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-text-muted">
                        <FiCheckCircle className="text-accent-emerald text-sm flex-shrink-0 mt-0.5" />
                        <span className="leading-snug text-text-secondary">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Tech Tags & Links */}
                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06] mb-5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-text-secondary group-hover:text-text-primary transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex items-center gap-3">
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <Button
                        as="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="sm"
                        icon={<FiExternalLink className="text-xs" />}
                        iconPosition="right"
                        className="flex-1"
                      >
                        Live Demo
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button
                        as="a"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="sm"
                        icon={<FiGithub className="text-xs" />}
                        iconPosition="left"
                        className="flex-1"
                      >
                        GitHub Repo
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
