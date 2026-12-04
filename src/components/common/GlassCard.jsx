import React from 'react';

/**
 * White Highlight Card with smooth rounded edges and clear shadows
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
    ? 'yellow-theme-card-interactive'
    : '';

  return (
    <div
      onClick={onClick}
      className={`yellow-theme-card rounded-2xl p-6 relative overflow-hidden text-black ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
