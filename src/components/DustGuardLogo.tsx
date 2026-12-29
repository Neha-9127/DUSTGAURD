import React from 'react';

interface DustGuardLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showTagline?: boolean;
  showText?: boolean;
  darkMode?: boolean;
  className?: string;
}

export const DustGuardLogo: React.FC<DustGuardLogoProps> = ({
  size = 'md',
  showTagline = true,
  showText = true,
  darkMode = true, // Black theme active
  className = '',
}) => {
  // Dimension mappings
  const dimensions = {
    sm: { iconWidth: 38, iconHeight: 38, textSize: 'text-lg', tagSize: 'text-[9px]', gap: 'gap-2.5' },
    md: { iconWidth: 44, iconHeight: 44, textSize: 'text-xl', tagSize: 'text-[10px]', gap: 'gap-3' },
    lg: { iconWidth: 54, iconHeight: 54, textSize: 'text-2xl', tagSize: 'text-xs', gap: 'gap-3.5' },
    hero: { iconWidth: 72, iconHeight: 72, textSize: 'text-3.5xl sm:text-4xl', tagSize: 'text-xs sm:text-sm', gap: 'gap-4' },
  }[size];

  return (
    <div className={`flex items-center ${dimensions.gap} select-none ${className}`}>
      {/* Inline SVG Shield Icon with Animated Falling Masterbatch Particles */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          width={dimensions.iconWidth}
          height={dimensions.iconHeight}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible drop-shadow-[0_4px_12px_rgba(16,185,129,0.3)]"
        >
          <defs>
            {/* Green-to-Teal Gradient (#16A34A to #0D9488) */}
            <linearGradient id="shieldGradient" x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>

            {/* Subtle inner shield glow */}
            <linearGradient id="innerShieldGlow" x1="32" y1="12" x2="32" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
            </linearGradient>

            {/* Falling Particles Animation Styles */}
            <style>
              {`
                @keyframes fallDown1 {
                  0% { transform: translateY(-7px) scale(0.9); opacity: 0; }
                  20% { opacity: 1; }
                  75% { transform: translateY(11px) scale(0.8); opacity: 0.95; }
                  100% { transform: translateY(18px) scale(0.4); opacity: 0; }
                }
                @keyframes fallDown2 {
                  0% { transform: translateY(-8px) scale(0.85); opacity: 0; }
                  25% { opacity: 1; }
                  80% { transform: translateY(12px) scale(0.75); opacity: 0.9; }
                  100% { transform: translateY(19px) scale(0.35); opacity: 0; }
                }
                @keyframes fallDown3 {
                  0% { transform: translateY(-6px) scale(0.95); opacity: 0; }
                  15% { opacity: 1; }
                  70% { transform: translateY(10px) scale(0.85); opacity: 0.95; }
                  100% { transform: translateY(17px) scale(0.4); opacity: 0; }
                }
                .dot-fall-1 { animation: fallDown1 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
                .dot-fall-2 { animation: fallDown2 2.6s cubic-bezier(0.4, 0, 0.2, 1) 0.5s infinite; }
                .dot-fall-3 { animation: fallDown3 2.4s cubic-bezier(0.4, 0, 0.2, 1) 1.1s infinite; }
                .dot-fall-4 { animation: fallDown1 2.5s cubic-bezier(0.4, 0, 0.2, 1) 1.5s infinite; }
              `}
            </style>
          </defs>

          {/* 1. Shield Shape with Rounded Top */}
          <path
            d="M32 9C46 9 52 14 52 25C52 41 32 55 32 55C32 55 12 41 12 25C12 14 18 9 32 9Z"
            fill="url(#shieldGradient)"
          />
          <path
            d="M32 9.5C45.5 9.5 51.5 14.3 51.5 25C51.5 40.5 32 54.2 32 54.2C32 54.2 12.5 40.5 12.5 25C12.5 14.3 18.5 9.5 32 9.5Z"
            fill="url(#innerShieldGlow)"
          />

          {/* 2. White Funnel / Filter Shape Inside Shield */}
          <path
            d="M21 21.5H43C42.4 22.8 36.5 33 36.5 34V40.5C36.5 41 36 41.5 35.5 41.5H28.5C28 41.5 27.5 41 27.5 40.5V34C27.5 33 21.6 22.8 21 21.5Z"
            fill="#FFFFFF"
            filter="drop-shadow(0 1px 3px rgba(0,0,0,0.3))"
          />
          {/* Funnel inlet rim highlight */}
          <ellipse cx="32" cy="21.5" rx="11" ry="2.2" fill="#F0FDF4" />
          <ellipse cx="32" cy="21.5" rx="8" ry="1.4" fill="#CBD5E1" opacity="0.7" />

          {/* 3. 7 Scattered Small Dots Falling into the Funnel (White with outline vs Black) */}
          {/* Dot 1: White TiO2 particle (left) */}
          <g className="dot-fall-1">
            <circle cx="24" cy="11" r="2.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.9" />
          </g>

          {/* Dot 2: Black Carbon Black particle (center-left) */}
          <g className="dot-fall-2">
            <circle cx="28.5" cy="8.5" r="2.2" fill="#0F172A" stroke="#64748B" strokeWidth="0.5" />
          </g>

          {/* Dot 3: White TiO2 particle (center) */}
          <g className="dot-fall-3">
            <circle cx="32" cy="12.5" r="2.4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.9" />
          </g>

          {/* Dot 4: Black Carbon Black particle (center-right) */}
          <g className="dot-fall-4">
            <circle cx="35.5" cy="9" r="2.2" fill="#0F172A" stroke="#64748B" strokeWidth="0.5" />
          </g>

          {/* Dot 5: White TiO2 particle (right) */}
          <g className="dot-fall-2">
            <circle cx="40" cy="11.5" r="2.2" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.9" />
          </g>

          {/* Dot 6: Black Carbon Black particle (outer left) */}
          <g className="dot-fall-3">
            <circle cx="21" cy="14" r="1.8" fill="#0F172A" stroke="#64748B" strokeWidth="0.5" />
          </g>

          {/* Dot 7: White TiO2 particle (inside funnel lip) */}
          <g className="dot-fall-1">
            <circle cx="38" cy="14.5" r="1.9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="0.9" />
          </g>

          {/* 4. Clean-Air Swoosh in Light Mint (#BBF7D0) */}
          <g transform="translate(0, 0)">
            <path
              d="M26 45.5C28.5 48.5 34.5 49 37.5 44.5C36 46 32 47 29.5 46C27.5 45.2 26.5 44.8 26 45.5Z"
              fill="#BBF7D0"
            />
            <path
              d="M24.5 47.8C27 49.8 31 50.2 33.5 48.2C31.5 49 28 48.8 26 48C25 47.6 24.5 47.5 24.5 47.8Z"
              fill="#BBF7D0"
              opacity="0.8"
            />
          </g>
        </svg>
      </div>

      {/* 5. Typography: White & Vibrant Teal in Poppins for High Contrast on Black */}
      {showText && (
        <div className="flex flex-col justify-center leading-none">
          <div className={`font-['Poppins',sans-serif] font-bold tracking-tight ${dimensions.textSize} leading-tight`}>
            <span className={darkMode ? 'text-white' : 'text-[#14532D]'}>Dust</span>
            <span className={darkMode ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}>Guard</span>
          </div>

          {showTagline && (
            <span
              className={`font-['Inter',sans-serif] font-semibold uppercase tracking-wider ${dimensions.tagSize} mt-0.5 ${
                darkMode ? 'text-emerald-400/80' : 'text-slate-500'
              }`}
            >
              Smart Dust Control
            </span>
          )}
        </div>
      )}
    </div>
  );
};
