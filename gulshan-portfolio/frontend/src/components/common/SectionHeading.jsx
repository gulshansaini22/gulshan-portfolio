import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable SectionHeading Component
 * Provides unified typography, eyebrow chip, and subtle scroll entrance animation.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClasses = {
    center: 'text-center mx-auto items-center',
    left: 'text-left items-start',
    right: 'text-right items-end',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignClasses[align] || alignClasses.center} ${className}`}
    >
      {/* Eyebrow Chip */}
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs font-mono font-semibold tracking-wider uppercase mb-3 sm:mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-purple" />
          {eyebrow}
        </span>
      )}

      {/* Main Heading */}
      {title && (
        <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold font-display tracking-tight text-white leading-tight mb-4">
          {title}
        </h2>
      )}

      {/* Supporting Subtitle / Paragraph */}
      {subtitle && (
        <p className="text-sm sm:text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
