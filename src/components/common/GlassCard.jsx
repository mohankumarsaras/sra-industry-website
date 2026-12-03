import React from 'react';

/**
 * Industrial Card following the SRA Industries Design System:
 * - Sharp 0px corners (rounded-none)
 * - Surface Alt (#101218) with 1px solid #1F1F1F border
 * - Flat elevation (no box-shadow)
 */
export default function GlassCard({
  children,
  className = '',
  interactive = false,
  glow = false,
  onClick,
  ...props
}) {
  const interactiveClasses = interactive
    ? 'industrial-card-interactive'
    : '';

  return (
    <div
      onClick={onClick}
      className={`industrial-card rounded-none p-6 relative overflow-hidden text-[#F6F7F8] ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
