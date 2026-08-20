import React from 'react';

/**
 * Reusable Badge component for status indicators, tech pills, and section chips.
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  dotColor = 'bg-accent-emerald',
  icon,
  className = '',
  ...props
}) {
  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5 gap-1.5",
    md: "text-xs px-3.5 py-1 gap-2",
    lg: "text-sm px-4 py-1.5 gap-2.5",
  };

  const variantStyles = {
    // Default subtle glass pill
    default: "bg-white/[0.04] text-text-secondary border border-white/[0.08]",
    
    // Status active pill with soft emerald border
    status: "bg-accent-emerald/[0.08] text-accent-emerald border border-accent-emerald/25",
    
    // Purple accent pill
    purple: "bg-accent-purple/[0.1] text-purple-300 border border-accent-purple/30 shadow-glow-purple/20",
    
    // Blue accent pill
    blue: "bg-accent-blue/[0.1] text-blue-300 border border-accent-blue/30 shadow-glow-blue/20",
    
    // Solid elevated pill
    elevated: "bg-bg-surface text-text-primary border border-glass-border shadow-sm",
  };

  return (
    <div
      className={`inline-flex items-center font-medium rounded-full backdrop-blur-md transition-colors ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.default} ${className}`}
      {...props}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColor}`} />
        </span>
      )}
      {icon && <span className="text-current">{icon}</span>}
      <span>{children}</span>
    </div>
  );
}
