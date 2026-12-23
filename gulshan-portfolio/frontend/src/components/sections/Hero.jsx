import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown, FiArrowRight, FiFileText, FiMail, FiMapPin } from 'react-icons/fi';
import { personalInfo, heroHighlights } from '../../data/portfolioData';
import SpotlightCard from '../common/SpotlightCard';

export default function Hero({ onOpenResume }) {
  const shouldReduceMotion = useReducedMotion();
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Date().toLocaleTimeString('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setIstTime(formatted);
      } catch {
        setIstTime('--:--:--');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-20 md:pt-32 md:pb-20 select-none overflow-hidden"
    >
      {/* Subtle outlined sage serif watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <motion.span
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hero-watermark font-display font-medium italic tracking-[0.04em] leading-none whitespace-nowrap text-[19vw] sm:text-[16vw] lg:text-[14vw] -translate-y-4 sm:-translate-y-6"
        >
          {personalInfo.firstName}
        </motion.span>
      </div>

      {/* Delicate 4-corner editorial notes */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-2 absolute top-24 left-8 text-[10px] font-mono uppercase tracking-[0.24em] text-[#988F82]"
      >
        <span className="w-5 h-px bg-[#E05A40]/70" />
        <span>Portfolio · {personalInfo.graduationYear}</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-2 absolute top-24 right-8 text-[10px] font-mono uppercase tracking-[0.22em] text-[#988F82]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#E05A40]" />
        <span>{istTime ? `${istTime} IST` : 'IST'} · India</span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:flex items-center gap-2 absolute bottom-8 left-8 text-[10px] font-mono uppercase tracking-[0.22em] text-[#988F82]"
      >
        <span>B.E. CSE · {personalInfo.institution}</span>
      </div>

      <a
        href="#projects"
        className="hidden md:inline-flex items-center gap-2 absolute bottom-8 right-8 text-[10px] font-mono uppercase tracking-[0.24em] text-[#C2B9AC] hover:text-[#E05A40] transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown className="text-[#E05A40]" />
        </motion.span>
      </a>

      {/* Main Centered Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 md:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Availability Pill */}
          <motion.div variants={itemVariants} className="mb-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#26231F] border border-[#3E3730] text-[11px] font-medium text-[#F2ECE2] shadow-[0_2px_10px_rgba(0,0,0,0.4)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E05A40] opacity-65" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E05A40]" />
              </span>
              <span>{personalInfo.statusText}</span>
            </div>
          </motion.div>

          {/* Editorial Serif Greeting */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.025em] leading-[1.04] text-[#F2ECE2] mb-5"
          >
            Hi, I&apos;m{' '}
            <span className="italic font-medium text-[#E05A40]">
              {personalInfo.firstName}.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-base sm:text-xl md:text-2xl font-medium text-[#9BB095] mb-5 tracking-tight"
          >
            {personalInfo.title}
          </motion.h2>

          {/* Short Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-[#C2B9AC] max-w-xl font-normal leading-relaxed mb-10"
          >
            {personalInfo.shortDescription}
          </motion.p>

          {/* Primary Action Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-12"
          >
            <motion.a
              href="#projects"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#E05A40] hover:bg-[#CB4D35] text-[#FFFBF7] font-medium text-sm transition-colors shadow-[0_8px_22px_rgba(217,75,52,0.22)]"
            >
              <span>View Projects</span>
              <FiArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenResume}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -2 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1F1C19] hover:bg-[#26231F] border border-[#342F2A] hover:border-[#6E6256] text-[#F2ECE2] font-medium text-sm transition-colors"
            >
              <FiFileText className="text-sm text-[#9BB095]" />
              <span>Resume</span>
            </motion.button>

            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-[#C2B9AC] hover:text-[#E05A40] text-sm font-medium underline underline-offset-4 decoration-[#342F2A] hover:decoration-[#E05A40] transition-colors"
            >
              <FiMail className="text-sm" />
              <span>Get in touch</span>
            </motion.a>
          </motion.div>

          {/* Sage Highlight Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl pt-8 border-t border-[#342F2A] text-left"
          >
            {heroHighlights.map((item, idx) => (
              <SpotlightCard key={idx} className="p-4 rounded-xl">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#E05A40] block mb-1">
                  {item.label}
                </span>
                <span className="text-sm font-semibold text-[#F2ECE2] block">
                  {item.value}
                </span>
                <span className="text-[11px] text-[#C2B9AC] block mt-0.5 leading-snug">
                  {item.sub}
                </span>
              </SpotlightCard>
            ))}
          </motion.div>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            className="mt-6 flex items-center justify-center gap-1.5 text-[11px] text-[#C2B9AC] font-mono"
          >
            <FiMapPin className="text-[#E05A40] text-xs" />
            <span>{personalInfo.location}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
