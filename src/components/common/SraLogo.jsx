import React from 'react';

/**
 * Clean Text-Based SVG Logo for SRA Industry
 * Displays "SRA" on top and "INDUSTRY" below
 */
export default function SraLogo({ className = 'h-11 w-auto', variant = 'black' }) {
  const isWhite = variant === 'white';
  const mainColor = isWhite ? '#FFFFFF' : '#000000';
  const subColor = isWhite ? '#FACC15' : '#000000';
  const lineColor = isWhite ? '#FACC15' : '#000000';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 68"
      className={className}
      fill="none"
      role="img"
      aria-label="SRA Industry Logo"
    >
      {/* Top "SRA" */}
      <text
        x="90"
        y="36"
        textAnchor="middle"
        fill={mainColor}
        fontFamily="Montserrat, sans-serif"
        fontWeight="800"
        fontSize="38"
        letterSpacing="4"
      >
        SRA
      </text>

      {/* Subtle Divider Line */}
      <rect x="26" y="42" width="128" height="2" rx="1" fill={lineColor} />

      {/* Bottom "INDUSTRY" */}
      <text
        x="90"
        y="60"
        textAnchor="middle"
        fill={subColor}
        fontFamily="Montserrat, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="6"
      >
        INDUSTRY
      </text>
    </svg>
  );
}
