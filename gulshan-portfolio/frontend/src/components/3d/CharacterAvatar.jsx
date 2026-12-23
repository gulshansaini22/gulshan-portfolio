import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import characterImage from '../../assets/character/gulshan-3d-avatar.jpg';

/**
 * CharacterAvatar
 * Single consistent stylized 3D female developer avatar recognizably inspired by Gulshan's photo.
 * Features her signature mint-green & white sportswear jacket, glasses, and middle-parted hairstyle.
 * Supports gentle breathing/floating motion and subtle mouse-responsive parallax tilt.
 * Fully respects prefers-reduced-motion.
 */
export default function CharacterAvatar({ className = "" }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Gentle mouse-responsive tilt physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* 3D Tilt Wrapper */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000 }}
        className="w-full max-w-[340px] sm:max-w-[380px] aspect-[3/4] relative cursor-pointer"
      >
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [-4, 4, -4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          style={{
            rotateX: shouldReduceMotion || !isHovered ? 0 : rotateX,
            rotateY: shouldReduceMotion || !isHovered ? 0 : rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="w-full h-full rounded-2xl overflow-hidden relative bg-[#141415] border border-white/10 hover:border-cyan-400/40 shadow-2xl transition-colors duration-300"
        >
          {/* Stylized 3D Avatar Render inspired by Gulshan's photo */}
          <img
            src={characterImage}
            alt="Gulshan Saini — Stylized 3D Developer Avatar"
            className="w-full h-full object-cover object-top"
            loading="eager"
          />

          {/* Soft gradient at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-transparent pointer-events-none" />

          {/* Clean status chip */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-cyan-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Developer Avatar</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
              CS '27
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
