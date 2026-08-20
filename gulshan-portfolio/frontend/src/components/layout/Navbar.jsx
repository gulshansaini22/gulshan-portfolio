import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { personalInfo, navLinks, socialLinks } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import Button from '../common/Button';

/**
 * Floating / Sticky Navbar Component
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useScrollSpy(navLinks.map((link) => link.id));

  // Detect scroll to toggle compact glass navbar style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const githubLink = socialLinks.find((s) => s.name === 'GitHub') || { url: 'https://github.com' };
  const linkedinLink = socialLinks.find((s) => s.name === 'LinkedIn') || { url: 'https://linkedin.com' };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 sm:py-3.5 bg-bg-dark/85 backdrop-blur-xl border-b border-glass-border shadow-lg shadow-black/20'
          : 'py-5 sm:py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* 1. Brand Logo / Name */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 text-text-primary focus:outline-none"
            aria-label="Gulshan - Home"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-blue p-[1px] shadow-sm">
              <div className="w-full h-full rounded-[7px] bg-bg-dark flex items-center justify-center font-display font-bold text-sm text-white group-hover:bg-transparent transition-colors">
                G
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-text-primary group-hover:text-white transition-colors">
                {personalInfo.name}
              </span>
            </div>
          </a>

          {/* 2. Desktop Navigation Links (Centered) */}
          <nav className="hidden lg:flex items-center gap-1 bg-bg-surface/50 border border-white/[0.06] backdrop-blur-md px-3 py-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-gradient-to-r from-accent-purple/30 to-accent-blue/30 border border-accent-purple/40 rounded-full -z-10 shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* 3. Right Action Area (Socials, Resume Button, Mobile Hamburger) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Social Icons (GitHub, LinkedIn) */}
            <div className="hidden sm:flex items-center gap-1.5 border-r border-white/10 pr-3">
              <a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-colors"
                aria-label="GitHub Profile"
              >
                <FiGithub className="text-base" />
              </a>
              <a
                href={linkedinLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/[0.06] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin className="text-base" />
              </a>
            </div>

            {/* Resume CTA Button */}
            <Button
              as="a"
              href={personalInfo.resumeUrl}
              variant="outline"
              size="sm"
              icon={<FiDownload className="text-xs" />}
              iconPosition="right"
              className="hidden sm:inline-flex"
            >
              Resume
            </Button>

            {/* Mobile Menu Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-xl bg-bg-surface/80 border border-white/10 text-text-primary flex items-center justify-center hover:bg-white/[0.08] focus:outline-none"
              aria-label={isMobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            >
              {isMobileMenuOpen ? <FiX className="text-lg" /> : <FiMenu className="text-lg" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Responsive Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden border-b border-glass-border bg-bg-dark/95 backdrop-blur-2xl px-4 pt-3 pb-6 shadow-2xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-accent-purple/15 text-white font-semibold border border-accent-purple/30'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />}
                  </a>
                );
              })}

              {/* Mobile Socials & Resume CTA */}
              <div className="pt-4 mt-2 border-t border-white/[0.08] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <a
                    href={githubLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-bg-surface border border-white/10 text-text-secondary hover:text-text-primary"
                    aria-label="GitHub Profile"
                  >
                    <FiGithub className="text-base" />
                  </a>
                  <a
                    href={linkedinLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-bg-surface border border-white/10 text-text-secondary hover:text-text-primary"
                    aria-label="LinkedIn Profile"
                  >
                    <FiLinkedin className="text-base" />
                  </a>
                </div>

                <Button
                  as="a"
                  href={personalInfo.resumeUrl}
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="primary"
                  size="sm"
                  icon={<FiDownload className="text-xs" />}
                  iconPosition="right"
                >
                  Resume
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
