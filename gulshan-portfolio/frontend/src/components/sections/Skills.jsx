import React, { useState, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FaJava,
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaCss3Alt,
} from 'react-icons/fa';
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiMysql,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { TbBinaryTree } from 'react-icons/tb';
import { FiLayers, FiDatabase } from 'react-icons/fi';
import { skillsData } from '../../data/portfolioData';

const TechStack3D = React.lazy(() => import('../3d/TechStack3D'));

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTooltip, setActiveTooltip] = useState(null);

  const getSkillIcon = (id) => {
    const iconClass = 'text-2xl sm:text-3xl transition-transform duration-200';
    switch (id) {
      case 'java': return <FaJava className={`${iconClass} text-[#c97014]`} />;
      case 'python': return <FaPython className={`${iconClass} text-[#306998]`} />;
      case 'cpp': return <SiCplusplus className={`${iconClass} text-[#00599c]`} />;
      case 'c': return <SiC className={`${iconClass} text-[#5c6c7c]`} />;
      case 'javascript': return <SiJavascript className={`${iconClass} text-[#c9a408]`} />;

      case 'react': return <FaReact className={`${iconClass} text-[#2b89a8]`} />;
      case 'tailwind': return <SiTailwindcss className={`${iconClass} text-[#0e8ea8]`} />;
      case 'html5': return <SiHtml5 className={`${iconClass} text-[#d34720]`} />;
      case 'css3': return <FaCss3Alt className={`${iconClass} text-[#1572b6]`} />;

      case 'mysql': return <SiMysql className={`${iconClass} text-[#00758f]`} />;
      case 'git': return <FaGitAlt className={`${iconClass} text-[#d94629]`} />;
      case 'github': return <FaGithub className={`${iconClass} text-[#F2ECE2]`} />;
      case 'vscode': return <VscCode className={`${iconClass} text-[#007acc]`} />;
      case 'dsa': return <TbBinaryTree className={`${iconClass} text-[#3d7a5c]`} />;
      case 'oop': return <FiLayers className={`${iconClass} text-[#6b5342]`} />;
      case 'dbms': return <FiDatabase className={`${iconClass} text-[#E05A40]`} />;

      default: return <FiLayers className={`${iconClass} text-[#E05A40]`} />;
    }
  };

  // Top 12 core technologies rendered as tactile matte-ceramic 3D polyhedrons
  const core3DSkills = [
    ...skillsData.programming,
    ...skillsData.web,
    ...skillsData.toolsAndFundamentals.filter((s) => ['mysql', 'git', 'github'].includes(s.id)),
  ];

  // Remaining fundamentals & IDE displayed cleanly underneath
  const fundamentalsSkills = skillsData.toolsAndFundamentals.filter((s) =>
    ['vscode', 'dsa', 'oop', 'dbms'].includes(s.id)
  );

  // Clean fallback / mobile icon grid
  const FallbackGrid = (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#1F1C19]/90 border border-[#342F2A]">
      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        role="list"
        aria-label="Core Technologies"
      >
        {core3DSkills.map((skill) => (
          <div
            key={skill.id}
            role="listitem"
            className="flex flex-col items-center justify-center p-3.5 rounded-xl bg-[#141311] border border-[#342F2A]"
          >
            <div className="mb-2">{getSkillIcon(skill.id)}</div>
            <span className="text-xs font-semibold text-[#F2ECE2] text-center">{skill.name}</span>
            <span className="text-[10px] font-mono text-[#988F82] text-center mt-0.5">
              {skill.note.split(',')[0]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="skills"
      className="w-full bg-[#1B1917]/55 text-[#F2ECE2] px-4 sm:px-6 md:px-8 lg:px-10 py-20 sm:py-24 border-t border-[#342F2A]"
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
            My Toolkit
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2ECE2]">
            Tech Stack.
          </h2>
        </motion.div>

        {/* Desktop & Tablet: Single Shared 3D Ceramic Tech Stack */}
        <div className="hidden md:block">
          <Suspense fallback={FallbackGrid}>
            <TechStack3D skills={core3DSkills} fallback={FallbackGrid} />
          </Suspense>
        </div>

        {/* Mobile: Fast Clean Grid */}
        <div className="md:hidden">{FallbackGrid}</div>

        {/* CS Fundamentals & Primary Environment Row */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="p-6 rounded-2xl bg-[#1F1C19]/90 backdrop-blur-sm border border-[#342F2A] shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#2F2A25]">
            <div>
              <h3 className="text-base font-bold text-[#F2ECE2] tracking-tight">
                Core CS Fundamentals &amp; Environment
              </h3>
              <p className="text-xs text-[#C2B9AC] mt-0.5">
                Foundations practiced daily alongside hands-on development
              </p>
            </div>
            <span className="text-[11px] font-mono text-[#E05A40] px-2.5 py-0.5 rounded-full bg-[#2F201C] border border-[#6E392E] self-start sm:self-auto">
              4 essentials
            </span>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
            role="list"
            aria-label="Core CS Fundamentals and Environment"
          >
            {fundamentalsSkills.map((skill) => (
              <motion.div
                key={skill.id}
                role="listitem"
                tabIndex={0}
                onMouseEnter={() => setActiveTooltip(skill.id)}
                onMouseLeave={() => setActiveTooltip(null)}
                onFocus={() => setActiveTooltip(skill.id)}
                onBlur={() => setActiveTooltip(null)}
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                className="relative flex items-center gap-3.5 p-3.5 rounded-xl bg-[#141311] border border-[#342F2A] hover:border-[#6E6256] transition-colors"
              >
                <div className="shrink-0 p-1.5 rounded-lg bg-[#1F1C19] border border-[#342F2A]">
                  {getSkillIcon(skill.id)}
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-[#F2ECE2] block truncate">
                    {skill.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#988F82] block truncate mt-0.5">
                    {skill.note}
                  </span>
                </div>
                {activeTooltip === skill.id && (
                  <div
                    role="tooltip"
                    className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 rounded-md bg-[#2A2520] border border-[#3E3730] text-[10px] font-mono text-[#F2ECE2] shadow-md whitespace-nowrap hidden sm:block"
                  >
                    {skill.note}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
