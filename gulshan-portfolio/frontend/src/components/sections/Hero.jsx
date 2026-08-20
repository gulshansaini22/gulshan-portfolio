import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMail, FiGithub, FiLinkedin, FiChevronDown } from 'react-icons/fi';
import { personalInfo, socialLinks } from '../../data/portfolioData';
import Button from '../common/Button';
import Badge from '../common/Badge';
import CharacterShowcase from '../common/CharacterShowcase';
import femaleDevCharacter from '../../assets/character/female-dev-character.jpg';

/**
 * Cinematic Hero Section Component
 */
export default function Hero() {
  const githubLink = socialLinks.find((s) => s.name === 'GitHub') || { url: 'https://github.com/gulshansaini22' };
  const linkedinLink = socialLinks.find((s) => s.name === 'LinkedIn') || { url: 'https://linkedin.com' };

  // Motion variants for smooth staggered reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Cinematic Personal Identity & CTAs (7 Cols on Desktop)       */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
            {/* 1. Status Badge */}
            <motion.div variants={itemVariants} className="mb-4 sm:mb-5">
              <Badge variant="status" dot size="md">
                {personalInfo.statusText || "Open to Full-Stack & Software Engineering Roles"}
              </Badge>
            </motion.div>

            {/* 2. Personal Brand Heading */}
            <motion.div variants={itemVariants} className="space-y-1 mb-4">
              <span className="text-xs sm:text-sm font-mono font-medium text-accent-purple tracking-widest uppercase block">
                Computer Science Student & Developer
              </span>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-display tracking-tight text-white leading-[1.08]">
                {personalInfo.name}
              </h1>
            </motion.div>

            {/* 3. Subtitle / Positioning Statement */}
            <motion.div variants={itemVariants} className="mb-4">
              <h2 className="text-lg sm:text-2xl font-semibold font-display text-text-primary/90">
                {personalInfo.title}
              </h2>
            </motion.div>

            {/* 4. Compelling Introduction */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-text-secondary max-w-xl leading-relaxed mb-6"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* 5. Quick Metrics Strip */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-lg mb-8 text-left"
            >
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
                <span className="text-[10px] font-mono uppercase text-text-muted block">Education</span>
                <span className="text-xs sm:text-sm font-bold text-white block truncate">Chandigarh Univ.</span>
                <span className="text-[11px] font-mono text-accent-cyan">7.2 CGPA • 2027</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md">
                <span className="text-[10px] font-mono uppercase text-text-muted block">Core Stack</span>
                <span className="text-xs sm:text-sm font-bold text-white block truncate">Java • React • SQL</span>
                <span className="text-[11px] font-mono text-accent-purple">DSA & Python</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-md col-span-2 sm:col-span-1">
                <span className="text-[10px] font-mono uppercase text-text-muted block">GitHub</span>
                <span className="text-xs sm:text-sm font-bold text-white block truncate">@gulshansaini22</span>
                <span className="text-[11px] font-mono text-emerald-400">Public Repos</span>
              </div>
            </motion.div>

            {/* 6. Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4 w-full mb-8"
            >
              <Button
                as="a"
                href="#projects"
                variant="primary"
                size="lg"
                icon={<FiArrowRight className="text-base" />}
                iconPosition="right"
              >
                Explore Projects
              </Button>

              <Button
                as="a"
                href="#contact"
                variant="secondary"
                size="lg"
                icon={<FiMail className="text-base text-accent-purple" />}
                iconPosition="left"
              >
                Get in Touch
              </Button>
            </motion.div>

            {/* 7. Quick Handles Row */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 text-xs sm:text-sm text-text-muted pt-2 border-t border-white/[0.06] w-full max-w-md justify-center lg:justify-start"
            >
              <span className="font-mono text-text-secondary">Profiles:</span>
              <div className="flex items-center gap-3">
                <a
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-text-secondary hover:text-white transition-colors"
                >
                  <FiGithub className="text-sm" />
                  <span className="font-mono">github/gulshansaini22</span>
                </a>
                <span>•</span>
                <a
                  href={linkedinLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-text-secondary hover:text-white transition-colors"
                >
                  <FiLinkedin className="text-sm text-[#0a66c2]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Interactive 3D Character Stage (5 Cols)                     */}
          {/* ========================================================================= */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex items-center justify-center w-full mt-4 lg:mt-0"
          >
            <CharacterShowcase imageSrc={femaleDevCharacter} />
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-text-muted text-xs pointer-events-none select-none"
      >
        <span className="font-mono text-[11px] tracking-wider uppercase">Scroll to explore journey</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiChevronDown className="text-base text-accent-purple" />
        </motion.div>
      </motion.div>
    </section>
  );
}
