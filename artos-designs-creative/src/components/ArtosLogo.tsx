import React from 'react';

interface ArtosLogoProps {
  className?: string;
  compact?: boolean;
  showWordmark?: boolean;
}

/**
 * Minimal architectural monogram combining a geometric roofline/house outline
 * with the structural letter "A".
 */
export const ArtosLogo: React.FC<ArtosLogoProps> = ({
  className = '',
  compact = false,
  showWordmark = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 32 : 40}
        height={compact ? 32 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500"
        aria-hidden="true"
      >
        {/* Outer architectural house frame */}
        <path
          d="M10 54V28L32 10L54 28V54"
          stroke="#F5F3EE"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Ground datum line */}
        <path
          d="M5 54H59"
          stroke="#91A88F"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        {/* Inner letter A integrated into the roof geometry */}
        <path
          d="M19 54L32 22L45 54"
          stroke="#F5F3EE"
          strokeWidth="2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Structural crossbar / lintel */}
        <path
          d="M24 41H40"
          stroke="#91A88F"
          strokeWidth="2"
          strokeLinecap="square"
        />
        {/* Subtle vertical axis accent */}
        <path
          d="M32 10V16"
          stroke="#91A88F"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-semibold tracking-[0.28em] text-[#F5F3EE] transition-all duration-500 ${
              compact ? 'text-sm' : 'text-[15px] md:text-[17px]'
            }`}
          >
            ARTOS
          </span>
          <span
            className={`font-mono tracking-[0.24em] text-[#91A88F] uppercase transition-all duration-500 ${
              compact ? 'text-[7px] mt-1 opacity-85' : 'text-[8px] mt-1.5 opacity-90'
            }`}
          >
            Designs Creative
          </span>
        </div>
      )}
    </div>
  );
};
