import React from 'react';

/**
 * Primary & Secondary Button following the SRA Industries Design System:
 * - Pill-shaped (9999px)
 * - Primary: #000080 navy background, #FFFFFF text, flat (no shadow)
 * - Secondary / Outline: #FFFFFF text on #101218 / transparent with 1px border
 * - Focus: dotted thin outline
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const baseStyles =
    'relative inline-flex items-center justify-center font-normal rounded-full transition-colors duration-200 focus:outline-none focus-visible:outline-dotted focus-visible:outline-1 cursor-pointer whitespace-nowrap shrink-0';

  const variants = {
    primary:
      'bg-[#000080] hover:bg-[#192B70] text-white border-0',
    accent:
      'bg-[#4175FC] hover:bg-[#2F63EB] text-white border-0',
    secondary:
      'bg-[#101218] hover:bg-[#1F1F1F] text-white border border-[#1F1F1F] hover:border-[#4175FC]',
    outline:
      'bg-transparent hover:bg-[#000080] text-white border border-white/30 hover:border-[#000080]',
    ghost:
      'bg-transparent text-white/70 hover:text-white hover:bg-[#101218]',
  };

  const sizes = {
    sm: 'text-[14px] px-5 py-2.5 min-h-[40px] gap-2',
    md: 'text-[15px] px-[30px] py-[14px] min-h-[43px] leading-none gap-2.5',
    lg: 'text-[15px] px-8 py-4 min-h-[48px] leading-none gap-2.5',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2 w-full text-center">
        {Icon && iconPosition === 'left' && (
          <Icon className="w-4 h-4 shrink-0 text-white" />
        )}
        <span className="text-white truncate">{children}</span>
        {Icon && iconPosition === 'right' && (
          <Icon className="w-4 h-4 shrink-0 text-white transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
    </button>
  );
}
