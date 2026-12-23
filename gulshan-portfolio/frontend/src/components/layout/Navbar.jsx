import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMenu,
  FiX,
  FiFileText,
} from 'react-icons/fi';
import { navLinks, socialLinks } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeSection = useScrollSpy(navLinks.map((link) => link.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const githubLink = socialLinks.find((s) => s.name === 'GitHub') || { url: 'https://github.com/gulshansaini22' };
  const linkedinLink = socialLinks.find((s) => s.name === 'LinkedIn') || { url: 'https://www.linkedin.com/in/gulshan-saini-23533428a' };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 sm:py-3 bg-[#141311]/90 backdrop-blur-xl border-b border-[#342F2A] shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
          : 'py-4 sm:py-5 bg-transparent border-b border-[#342F2A]/70'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Monogram */}
          <motion.a
            href="#hero"
            onClick={handleNavClick}
            whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            className="group flex items-center gap-2.5 text-[#F2ECE2] focus:outline-none"
            aria-label="Gulshan Saini - Home"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E05A40] text-[#FFFBF7] flex items-center justify-center font-bold text-xs tracking-wide group-hover:bg-[#E05A40] transition-colors shadow-sm">
              GS
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm sm:text-base tracking-tight text-[#F2ECE2] group-hover:text-[#E05A40] transition-colors">
                Gulshan Saini
              </span>
              <span className="text-[10px] font-mono text-[#9BB095] px-1.5 py-0.5 rounded bg-[#26231F] border border-[#342F2A] hidden sm:inline">
                CS &apos;27
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#1F1C19]/85 border border-[#342F2A] backdrop-blur-md px-1.5 py-1 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-[#E05A40] font-semibold'
                      : 'text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#26231F]/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-[#2F201C] border border-[#6E392E] rounded-full -z-10"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:flex items-center gap-1">
              <motion.a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#26231F] transition-colors"
                aria-label="GitHub Profile"
              >
                <FiGithub size={16} />
              </motion.a>
              <motion.a
                href={linkedinLink.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#C2B9AC] hover:text-[#E05A40] hover:bg-[#2F201C] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={16} />
              </motion.a>
            </div>

            <motion.button
              type="button"
              onClick={onOpenResume}
              whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -1 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1F1C19] hover:bg-[#26231F] text-[#F2ECE2] border border-[#342F2A] hover:border-[#6E6256] text-xs font-medium transition-colors"
            >
              <FiFileText size={13} className="text-[#E05A40]" />
              <span>Resume</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center bg-[#1F1C19] border border-[#342F2A] text-[#F2ECE2]"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-[#141311]/98 border-b border-[#342F2A] backdrop-blur-xl overflow-hidden"
          >
            <div className="px-5 py-4 space-y-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#E05A40] bg-[#2F201C] border border-[#6E392E] font-semibold'
                        : 'text-[#C2B9AC] hover:text-[#F2ECE2] hover:bg-[#26231F]/70'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-3 border-t border-[#342F2A] flex items-center justify-between">
                <motion.button
                  type="button"
                  whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
                  onClick={() => {
                    handleNavClick();
                    if (onOpenResume) onOpenResume();
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#E05A40] text-[#FFFBF7] font-medium text-xs shadow-sm"
                >
                  <FiFileText size={13} />
                  <span>View Resume</span>
                </motion.button>

                <div className="flex items-center gap-3">
                  <a
                    href={githubLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-[#C2B9AC] hover:text-[#F2ECE2]"
                    aria-label="GitHub"
                  >
                    <FiGithub size={18} />
                  </a>
                  <a
                    href={linkedinLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-[#C2B9AC] hover:text-[#E05A40]"
                    aria-label="LinkedIn"
                  >
                    <FiLinkedin size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
