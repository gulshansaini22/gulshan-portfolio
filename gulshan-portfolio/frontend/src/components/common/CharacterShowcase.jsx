import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from 'framer-motion';
import { FiCode } from 'react-icons/fi';
import { FaReact, FaJava } from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';

/**
 * CharacterShowcase Component
 * 
 * Cinematic 3D Character Stage with:
 * 1. Window-wide cursor tracking with cushioned spring physics
 * 2. Continuous idle breathing, posture shifts, and studio light glint
 * 3. Scroll-linked depth parallax via useScroll
 * 4. Multi-layer depth (back glow, stage pedestal, character, floating satellite tech pills)
 * 5. Touch device & accessibility reduction detection
 */
export default function CharacterShowcase({
  imageSrc = null,
  alt = "Gulshan Saini — Full-Stack Developer Character",
  className = "",
}) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll parallax integration
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const scrollRotateZ = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);

  // Normalized mouse coordinates from center of character stage [-1, 1]
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  // Soft spring physics configuration for organic human-like responsiveness
  const springConfig = { damping: 24, stiffness: 130, mass: 0.6 };
  
  // 3D rotations based on mouse position
  const rotateX = useSpring(useTransform(rawMouseY, [-1, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(rawMouseX, [-1, 1], [-7, 7]), springConfig);
  
  // Subtle positional shifts for 3D parallax depth
  const charParallaxX = useSpring(useTransform(rawMouseX, [-1, 1], [-10, 10]), springConfig);
  const charParallaxY = useSpring(useTransform(rawMouseY, [-1, 1], [-8, 8]), springConfig);
  
  // Ambient back-glow shifts in opposite direction for cinematic depth
  const glowParallaxX = useSpring(useTransform(rawMouseX, [-1, 1], [18, -18]), springConfig);
  const glowParallaxY = useSpring(useTransform(rawMouseY, [-1, 1], [14, -14]), springConfig);

  // Window-wide cursor tracking over Hero section
  useEffect(() => {
    if (prefersReducedMotion) return;

    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return; // Optimize for touch/mobile devices

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate normalized offset from container center with smooth limits
      const distanceX = (e.clientX - centerX) / (window.innerWidth / 2);
      const distanceY = (e.clientY - centerY) / (window.innerHeight / 2);

      rawMouseX.set(Math.max(-1, Math.min(1, distanceX)));
      rawMouseY.set(Math.max(-1, Math.min(1, distanceY)));
    };

    const handleMouseLeaveWindow = () => {
      rawMouseX.set(0);
      rawMouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [rawMouseX, rawMouseY, prefersReducedMotion]);

  return (
    <div 
      ref={containerRef}
      className={`relative flex items-center justify-center w-full max-w-lg mx-auto select-none ${className}`}
      style={{ perspective: 1100 }}
    >
      {/* ========================================================================= */}
      {/* 1. LAYER 0: AMBIENT CINEMATIC BACK-GLOW                                   */}
      {/* ========================================================================= */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : glowParallaxX,
          y: prefersReducedMotion ? 0 : glowParallaxY,
        }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.3 }
            : {
                scale: [1, 1.08, 1],
                opacity: [0.25, 0.42, 0.25],
              }
        }
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-tr from-accent-purple/35 via-accent-violet/25 to-accent-blue/30 rounded-full blur-3xl -z-10 pointer-events-none transform-gpu"
        aria-hidden="true"
      />
      
      <div 
        className="absolute w-60 h-60 bg-accent-cyan/15 rounded-full blur-2xl -z-10 pointer-events-none translate-y-14" 
        aria-hidden="true" 
      />

      {/* ========================================================================= */}
      {/* 2. LAYER 1: SATELLITE TECH BADGES (Multi-depth orbiting indicators)       */}
      {/* ========================================================================= */}
      
      {/* Top-Left: React.js Badge */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { y: [-5, 5, -5] }
        }
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 left-0 sm:-left-4 z-20 hidden xs:flex items-center gap-2 bg-bg-surface/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-primary pointer-events-none transform-gpu"
      >
        <FaReact className="text-accent-cyan text-sm animate-spin-slow" />
        <span className="font-mono font-medium">React.js</span>
      </motion.div>

      {/* Top-Right: Java & Python Badge */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { y: [5, -5, 5] }
        }
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        className="absolute top-5 -right-2 sm:-right-5 z-20 flex items-center gap-2 bg-bg-surface/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-primary pointer-events-none transform-gpu"
      >
        <FaJava className="text-[#f89820] text-sm" />
        <span className="font-mono font-medium">Java & Python</span>
      </motion.div>

      {/* Bottom-Left: DSA & Algorithms Badge */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { y: [-4, 4, -4] }
        }
        transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        className="absolute -bottom-3 -left-1 sm:left-0 z-20 flex items-center gap-2 bg-bg-surface/90 border border-purple-500/25 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-secondary pointer-events-none transform-gpu"
      >
        <FiCode className="text-accent-purple text-sm" />
        <span className="font-mono text-purple-300">DSA & Algorithms</span>
      </motion.div>

      {/* Bottom-Right: MySQL Database Badge */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : { y: [4, -4, 4] }
        }
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-2 -right-2 sm:right-2 z-20 hidden xs:flex items-center gap-2 bg-bg-surface/90 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-glass-card text-xs text-text-secondary pointer-events-none transform-gpu"
      >
        <SiMysql className="text-[#00758f] text-base" />
        <span className="font-mono">MySQL</span>
      </motion.div>

      {/* ========================================================================= */}
      {/* 3. LAYER 2: 3D INTERACTIVE PEDESTAL STAGE                                 */}
      {/* ========================================================================= */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          y: prefersReducedMotion ? 0 : scrollParallaxY,
          rotateZ: prefersReducedMotion ? 0 : scrollRotateZ,
          transformStyle: "preserve-3d",
        }}
        whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-full aspect-[3/4] max-w-[340px] sm:max-w-[380px] flex items-center justify-center cursor-pointer group transform-gpu"
      >
        {/* Outer Frosted Glass Pedestal Frame */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent p-[1px] shadow-2xl backdrop-blur-md -z-10 group-hover:from-accent-purple/40 group-hover:via-white/[0.08] transition-colors duration-500">
          <div className="w-full h-full rounded-3xl bg-bg-surface/65 overflow-hidden" />
        </div>

        {/* Character Image Container with Natural Breathing & Shift Motion */}
        {imageSrc && (
          <motion.div
            style={{
              x: prefersReducedMotion ? 0 : charParallaxX,
              y: prefersReducedMotion ? 0 : charParallaxY,
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    // Natural slow breathing cycle with subtle weight shift
                    y: isHovered ? -5 : [0, -7, 0],
                    scale: isHovered ? 1.02 : [1, 1.015, 1],
                    rotate: isHovered ? 0 : [-0.6, 0.6, -0.6],
                  }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full h-full flex items-center justify-center p-2.5 sm:p-3 overflow-hidden rounded-3xl origin-bottom transform-gpu"
          >
            {/* The Character Image */}
            <img
              src={imageSrc}
              alt={alt}
              className="w-full h-full object-contain rounded-2xl filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.01]"
              loading="eager"
            />

            {/* Subtle Studio Light Reflection Sweep (Glint) */}
            {!prefersReducedMotion && (
              <motion.div
                animate={{
                  x: ['-120%', '220%'],
                  opacity: [0, 0.14, 0],
                }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  repeatDelay: 4.8,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none rounded-2xl"
                aria-hidden="true"
              />
            )}

            {/* Bottom Dark Vignette to smoothly ground into pedestal */}
            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-bg-surface/90 via-bg-surface/30 to-transparent pointer-events-none rounded-b-3xl" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
