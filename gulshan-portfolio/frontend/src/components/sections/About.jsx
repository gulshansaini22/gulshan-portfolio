import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiUser, 
  FiCode, 
  FiLayers, 
  FiZap, 
  FiCoffee
} from 'react-icons/fi';
import { aboutData } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

/**
 * Immersive About Section with Storytelling and Engineering Principles
 */
export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: custom * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  const getPrincipleIcon = (iconName) => {
    switch (iconName) {
      case 'FiCode': return <FiCode className="text-accent-cyan" />;
      case 'FiLayers': return <FiLayers className="text-accent-purple" />;
      case 'FiZap': return <FiZap className="text-emerald-400" />;
      default: return <FiCode className="text-accent-purple" />;
    }
  };

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 1. Section Header */}
        <SectionHeading
          eyebrow={aboutData.eyebrow}
          title={aboutData.heading}
          subtitle={aboutData.description}
        />

        {/* 2. Top Storytelling & Narrative Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          {/* Main Narrative (7 Cols) */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-7 bg-bg-surface/40 hover:bg-bg-surface/65 border border-white/[0.08] backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-glass-card space-y-4"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-medium text-accent-purple mb-2">
              <FiUser className="text-sm" />
              <span>ENGINEERING JOURNEY</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-display text-white leading-snug">
              Computer Science student, problem solver, and builder.
            </h3>

            {aboutData.narrative.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-text-secondary leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between flex-wrap gap-2 text-xs font-mono text-text-muted">
              <span>Chandigarh University (2023 – 2027)</span>
              <span className="text-accent-purple">Sirsa, Haryana, India</span>
            </div>
          </motion.div>

          {/* Quick Metrics & Stats Column (5 Cols) */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {aboutData.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-bg-surface/40 border border-white/[0.08] backdrop-blur-md rounded-2xl p-5 shadow-glass-card flex flex-col justify-between"
              >
                <span className="text-xs font-mono text-text-muted uppercase tracking-wider block mb-2">
                  {stat.label}
                </span>
                <span className="text-2xl sm:text-3xl font-extrabold font-display text-white block mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-mono text-accent-cyan">
                  {stat.caption}
                </span>
              </div>
            ))}

            {/* Strengths Card (spans 2 cols) */}
            <div className="col-span-2 bg-bg-surface/40 border border-white/[0.08] backdrop-blur-md rounded-2xl p-5 shadow-glass-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
                  Interpersonal Strengths
                </span>
                <FiCoffee className="text-accent-purple text-sm" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {aboutData.interpersonalSkills.map((skill, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-text-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {aboutData.principles.map((principle, idx) => (
            <motion.div
              key={idx}
              custom={idx + 2}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-bg-surface/40 hover:bg-bg-surface/65 border border-white/[0.08] hover:border-accent-purple/30 backdrop-blur-md rounded-2xl p-6 shadow-glass-card transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-lg mb-4 shadow-inner">
                {getPrincipleIcon(principle.icon)}
              </div>
              <h4 className="text-base font-bold font-display text-white mb-2">
                {principle.title}
              </h4>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                {principle.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
