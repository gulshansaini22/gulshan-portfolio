import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable animated Button component with glassmorphism variants.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as = 'button',
  href,
  onClick,
  icon,
  iconPosition = 'right',
  className = '',
  target,
  rel,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple/50 select-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 gap-1.5",
    md: "text-sm px-5 py-2.5 gap-2",
    lg: "text-base px-6 py-3 gap-2.5",
  };

  const variantStyles = {
    // Primary: glowing gradient with subtle border
    primary: "bg-gradient-to-r from-accent-purple via-accent-violet to-accent-blue text-white shadow-glow-purple/40 hover:shadow-glow-purple border border-white/20 hover:brightness-110",
    
    // Secondary: deep glass with white border highlight
    secondary: "bg-bg-surface/80 hover:bg-bg-surface text-text-primary border border-glass-border hover:border-glass-border-hover backdrop-blur-md shadow-sm",
    
    // Outline: subtle bordered button with purple hover glow
    outline: "bg-transparent text-text-primary border border-white/15 hover:border-accent-purple/60 hover:bg-accent-purple/10",
    
    // Ghost: clean text with soft hover background
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/[0.06]",
    
    // Glass: ultra-frosted pill
    glass: "bg-white/[0.05] hover:bg-white/[0.1] text-text-primary border border-white/[0.08] backdrop-blur-md",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02, y: -1 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 25 },
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="text-current">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="text-current transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </>
  );

  if (as === 'a' || href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={`group ${combinedClasses}`}
        target={target}
        rel={target === '_blank' ? (rel || 'noopener noreferrer') : rel}
        {...motionProps}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`group ${combinedClasses}`}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
}
