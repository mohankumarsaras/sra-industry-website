import React from 'react';

/**
 * Rounded Button with clear shadows for Yellow, Black & White theme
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
    'relative inline-flex items-center justify-center font-bold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0';

  const variants = {
    // Primary: Solid Black button with crisp White text and clear shadow
    primary:
      'bg-black hover:bg-neutral-800 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5',

    // Secondary: Pure White highlight button with Black text and clear shadow
    secondary:
      'bg-white hover:bg-neutral-50 text-black shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-black/10',

    // Outline: Black border with white hover
    outline:
      'bg-transparent hover:bg-white text-black border-2 border-black shadow-sm hover:shadow-md',

    // Ghost
    ghost:
      'bg-transparent text-black hover:bg-white/60',
  };

  const sizes = {
    sm: 'text-xs sm:text-sm px-5 py-2.5 gap-2',
    md: 'text-sm sm:text-base px-6 py-3 gap-2.5',
    lg: 'text-base sm:text-lg px-8 py-3.5 gap-2.5',
  };

  const isPrimary = variant === 'primary';

  return (
    <button
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2 w-full text-center">
        {Icon && iconPosition === 'left' && (
          <Icon className={`w-4 h-4 shrink-0 ${isPrimary ? 'text-white' : 'text-black'}`} />
        )}
        <span className={`truncate ${isPrimary ? 'text-white' : 'text-black'}`}>{children}</span>
        {Icon && iconPosition === 'right' && (
          <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${isPrimary ? 'text-white' : 'text-black'}`} />
        )}
      </span>
    </button>
  );
}
