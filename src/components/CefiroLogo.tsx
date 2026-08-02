import React from 'react';

interface CefiroLogoProps {
  variant?: 'primary' | 'horizontal' | 'wordmark' | 'monogram';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'dark' | 'light' | 'brand';
  className?: string;
}

export const CefiroLogoMark: React.FC<{ sizeClass?: string; color?: string }> = ({
  sizeClass = 'w-10 h-10',
  color = '#A2B9A6',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${sizeClass} shrink-0`}
  >
    {/* Upper wind swirl */}
    <path
      d="M 32 38 C 42 22, 68 20, 76 30 C 82 38, 72 46, 60 42"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Middle wind line feeding into leaf */}
    <path
      d="M 22 56 C 35 54, 48 54, 58 56"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Organic Botanical Leaf */}
    <path
      d="M 58 56 C 62 40, 88 38, 96 56 C 88 74, 62 72, 58 56 Z"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.15"
    />
    {/* Leaf central vein */}
    <path
      d="M 58 56 C 70 56, 84 56, 96 56"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Lower wind swirl */}
    <path
      d="M 26 72 C 38 70, 54 72, 60 80 C 68 90, 52 100, 42 96 C 32 92, 40 80, 52 80"
      stroke={color}
      strokeWidth="4.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const CefiroMonogramSeal: React.FC<{ sizeClass?: string; color?: string }> = ({
  sizeClass = 'w-16 h-16',
  color = '#A2B9A6',
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${sizeClass} shrink-0`}
  >
    {/* Outer geometric thin circle */}
    <circle cx="70" cy="70" r="66" stroke={color} strokeWidth="1.5" strokeDasharray="6 3" />
    {/* Inner solid circle */}
    <circle cx="70" cy="70" r="58" stroke={color} strokeWidth="2" fill="none" />

    {/* Center Mark */}
    <g transform="translate(10, 10)">
      <CefiroLogoMark sizeClass="w-28 h-28" color={color} />
    </g>
  </svg>
);

export const CefiroLogo: React.FC<CefiroLogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  theme = 'dark',
  className = '',
}) => {
  // Color tokens based on design specification
  const sageColor = '#A2B9A6'; // Brand Sage Green
  const textColor = theme === 'dark' ? '#F5F5F4' : theme === 'brand' ? '#333333' : '#333333';
  const subtextColor = theme === 'dark' ? '#A2B9A6' : '#666666';

  // Size mapping
  const sizeConfig = {
    sm: {
      mark: 'w-7 h-7',
      title: 'text-base',
      subtitle: 'text-[9px]',
      gap: 'gap-2',
    },
    md: {
      mark: 'w-9 h-9',
      title: 'text-xl',
      subtitle: 'text-[10px]',
      gap: 'gap-3',
    },
    lg: {
      mark: 'w-12 h-12',
      title: 'text-2xl sm:text-3xl',
      subtitle: 'text-xs',
      gap: 'gap-4',
    },
    xl: {
      mark: 'w-16 h-16',
      title: 'text-4xl',
      subtitle: 'text-sm',
      gap: 'gap-5',
    },
  }[size];

  // 1. PRIMARY VARIANT (Emblem on top, text centered below) - Quadrant 1
  if (variant === 'primary') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <CefiroLogoMark sizeClass={sizeConfig.mark} color={sageColor} />
        <div className="mt-2">
          <span
            className={`font-serif tracking-[0.25em] font-medium block uppercase ${sizeConfig.title}`}
            style={{ color: textColor }}
          >
            CÉFIRO
          </span>
          <span
            className={`font-sans tracking-[0.35em] uppercase font-semibold block mt-0.5 ${sizeConfig.subtitle}`}
            style={{ color: subtextColor }}
          >
            BIO-PIEL
          </span>
        </div>
      </div>
    );
  }

  // 2. WORDMARK VARIANT (Text only) - Quadrant 2
  if (variant === 'wordmark') {
    return (
      <div className={`inline-flex flex-col ${className}`}>
        <span
          className={`font-serif tracking-[0.25em] font-medium block uppercase ${sizeConfig.title}`}
          style={{ color: textColor }}
        >
          CÉFIRO
        </span>
        <span
          className={`font-sans tracking-[0.35em] uppercase font-semibold block ${sizeConfig.subtitle}`}
          style={{ color: subtextColor }}
        >
          BIO-PIEL
        </span>
      </div>
    );
  }

  // 3. MONOGRAM VARIANT (Seal Emblem) - Quadrant 4
  if (variant === 'monogram') {
    return (
      <div className={`inline-flex items-center space-x-3 ${className}`}>
        <CefiroMonogramSeal sizeClass={sizeConfig.mark} color={sageColor} />
        <span
          className={`font-serif font-bold ${sizeConfig.title}`}
          style={{ color: textColor }}
        >
          C
        </span>
      </div>
    );
  }

  // 4. HORIZONTAL VARIANT (Mark on left, stacked text on right) - Quadrant 3 (Default)
  return (
    <div className={`inline-flex items-center ${sizeConfig.gap} ${className}`}>
      <CefiroLogoMark sizeClass={sizeConfig.mark} color={sageColor} />
      <div className="flex flex-col justify-center">
        <span
          className={`font-serif tracking-[0.22em] font-medium leading-none uppercase ${sizeConfig.title}`}
          style={{ color: textColor }}
        >
          CÉFIRO
        </span>
        <span
          className={`font-sans tracking-[0.32em] uppercase font-semibold block mt-1.5 leading-none ${sizeConfig.subtitle}`}
          style={{ color: subtextColor }}
        >
          BIO-PIEL
        </span>
      </div>
    </div>
  );
};
