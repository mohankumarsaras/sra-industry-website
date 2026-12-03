import React from 'react';

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={`flex flex-col max-w-3xl mb-11 sm:mb-13 ${alignmentClasses[align]} ${className}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#101218] border border-[#1F1F1F] text-[#4175FC] text-[14px] font-bold uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 bg-[#4175FC]" />
          {badge}
        </div>
      )}

      {title && (
        <h2 className="text-[28px] sm:text-[34px] md:text-[36px] font-bold uppercase text-white leading-[1.2] tracking-normal">
          {title}
        </h2>
      )}

      {subtitle && (
        <p className="mt-4 text-[14px] sm:text-[15px] text-[#F6F7F8]/80 leading-[1.86] max-w-2xl font-normal">
          {subtitle}
        </p>
      )}
    </div>
  );
}
