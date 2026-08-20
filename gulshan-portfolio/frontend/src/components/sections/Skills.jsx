import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiDatabase, 
  FiServer, 
  FiGithub, 
  FiCode, 
  FiLayers,
  FiTerminal,
  FiX, 
  FiInfo,
} from 'react-icons/fi';
import { 
  FaReact, 
  FaJava, 
  FaPython, 
  FaNodeJs, 
  FaGitAlt, 
} from 'react-icons/fa';
import { 
  SiC, 
  SiCplusplus, 
  SiJavascript, 
  SiHtml5, 
  SiCss, 
  SiTailwindcss, 
  SiVite, 
  SiSpringboot, 
  SiFirebase, 
  SiMysql,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { skillsSectionData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

/**
 * Helper to map icon names to React Icon components
 */
function getSkillIcon(iconName, className = "text-xl") {
  switch (iconName) {
    case 'FaJava': return <FaJava className={className} />;
    case 'FaPython': return <FaPython className={className} />;
    case 'SiC': return <SiC className={className} />;
    case 'SiCplusplus': return <SiCplusplus className={className} />;
    case 'SiJavascript': return <SiJavascript className={className} />;
    case 'FaReact': return <FaReact className={className} />;
    case 'SiHtml5': return <SiHtml5 className={className} />;
    case 'SiCss':
    case 'SiCss3': return <SiCss className={className} />;
    case 'SiTailwindcss': return <SiTailwindcss className={className} />;
    case 'SiVite': return <SiVite className={className} />;
    case 'FaNodeJs': return <FaNodeJs className={className} />;
    case 'SiSpringboot': return <SiSpringboot className={className} />;
    case 'SiMysql': return <SiMysql className={className} />;
    case 'FiDatabase': return <FiDatabase className={className} />;
    case 'FiServer': return <FiServer className={className} />;
    case 'FiLayers': return <FiLayers className={className} />;
    case 'FiTerminal': return <FiTerminal className={className} />;
    case 'FaGitAlt': return <FaGitAlt className={className} />;
    case 'FiGithub': return <FiGithub className={className} />;
    case 'VscCode':
    case 'SiVisualstudiocode': return <VscCode className={className} />;
    case 'SiFirebase': return <SiFirebase className={className} />;
    default: return <FiCode className={className} />;
  }
}

/**
 * Skills Section Component with Interactive Constellation & Filter Matrix
 */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filteredSkills = activeCategory === 'all'
    ? skillsSectionData.skills
    : skillsSectionData.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      {/* 1. Subtle Decorative Background Constellation Lines */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden opacity-25" aria-hidden="true">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="constellation-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="20%" cy="30%" r="200" fill="url(#constellation-glow)" />
          <circle cx="80%" cy="65%" r="250" fill="url(#constellation-glow)" />
          {/* Subtle network lines */}
          <line x1="15%" y1="20%" x2="35%" y2="40%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="35%" y1="40%" x2="65%" y2="35%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="65%" y1="35%" x2="85%" y2="60%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2. SECTION HEADER */}
        <SectionHeading
          eyebrow={skillsSectionData.eyebrow}
          title={skillsSectionData.heading}
          subtitle={skillsSectionData.description}
        />

        {/* 3. CATEGORY FILTER TABS */}
        <div className="flex items-center justify-start sm:justify-center mb-10 overflow-x-auto no-scrollbar pb-2 pt-1 px-1">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-bg-surface/60 border border-white/[0.08] backdrop-blur-md shadow-inner">
            {skillsSectionData.categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedSkill(null); // reset detail popup when filtering
                  }}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 whitespace-nowrap focus:outline-none select-none cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillCategory"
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

        {/* 4. SKILLS INTERACTIVE MATRIX GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const isSelected = selectedSkill?.id === skill.id;

              return (
                <motion.div
                  layout
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.92, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 15 }}
                  transition={{ duration: 0.35, delay: index * 0.02 }}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedSkill(isSelected ? null : skill)}
                  className={`group relative bg-bg-surface/50 hover:bg-bg-surface/80 border backdrop-blur-md rounded-2xl p-5 cursor-pointer transition-all duration-300 shadow-glass-card flex flex-col justify-between overflow-hidden ${
                    isSelected 
                      ? 'border-accent-purple shadow-glow-purple/30 bg-bg-surface/90 ring-1 ring-accent-purple/50' 
                      : 'border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {/* Subtle top-right ambient hover glow */}
                  <div 
                    className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                    style={{ backgroundColor: skill.accentColor }}
                  />

                  {/* Top Card Row: Icon & Category Tag */}
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      {/* Technology Icon Frame */}
                      <div 
                        className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 transition-transform duration-300 group-hover:scale-110 shadow-sm"
                        style={{
                          backgroundColor: `${skill.accentColor}18`, // 10% opacity hex
                          color: skill.accentColor,
                        }}
                      >
                        {getSkillIcon(skill.iconName, "text-xl")}
                      </div>

                      {/* Category Label Pill */}
                      <span className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-text-muted group-hover:text-text-secondary transition-colors">
                        {skill.categoryLabel}
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-base font-bold font-display text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-accent-purple group-hover:bg-clip-text transition-colors mb-2">
                      {skill.name}
                    </h3>

                    {/* One-Line Purpose */}
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">
                      {skill.purpose}
                    </p>
                  </div>

                  {/* Bottom Interactive Trigger Note */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-text-muted">
                    <span className="flex items-center gap-1 text-text-secondary group-hover:text-accent-purple transition-colors">
                      <FiInfo className="text-xs" />
                      <span>{isSelected ? "Active details" : "Click for overview"}</span>
                    </span>
                    <span 
                      className="w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: skill.accentColor }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* 5. INTERACTIVE DETAIL DRAWER / POPOVER (Appears when a skill is clicked) */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
              className="mt-8 p-5 sm:p-6 rounded-2xl bg-bg-surface/90 border border-accent-purple/40 backdrop-blur-xl shadow-glow-purple/20 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-text-secondary hover:text-white transition-colors"
                aria-label="Close skill details"
              >
                <FiX className="text-sm" />
              </button>

              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center border border-white/10 shadow-sm"
                  style={{
                    backgroundColor: `${selectedSkill.accentColor}25`,
                    color: selectedSkill.accentColor,
                  }}
                >
                  {getSkillIcon(selectedSkill.iconName, "text-2xl")}
                </div>

                <div className="space-y-1 pr-6">
                  <div className="flex items-center gap-2">
                    <h4 className="text-lg font-bold font-display text-white">
                      {selectedSkill.name}
                    </h4>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-white/[0.05] text-accent-purple border border-accent-purple/20">
                      {selectedSkill.categoryLabel}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {selectedSkill.purpose}
                  </p>

                  <p className="text-[11px] font-mono text-text-muted pt-1">
                    Applied across coursework at Chandigarh University, full-stack projects, and continuous problem-solving.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
