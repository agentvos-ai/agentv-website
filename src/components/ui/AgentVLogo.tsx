import React from 'react';

export interface AgentVMarkProps {
  readonly variant?: 'light' | 'dark';
  readonly size?: 'sm' | 'md';
  readonly className?: string;
}

/**
 * Crisp geometric SVG brand mark for AgentV.
 * Designed for razor-sharp rendering at 16px, 28px, and 32px across light and navy surfaces.
 */
export const AgentVMark: React.FC<AgentVMarkProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const dimensions = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const containerBg = variant === 'dark' ? '#11203D' : '#0B162C';
  const containerBorder = variant === 'dark' ? 'rgba(148, 163, 184, 0.35)' : '#0B162C';
  const hexStroke = variant === 'dark' ? '#34D399' : '#10B981';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${dimensions} shrink-0 ${className}`}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill={containerBg}
        stroke={containerBorder}
        strokeWidth="1.5"
      />
      {/* Precision verification hexagon */}
      <path
        d="M18 6.5L27.5 12V24L18 29.5L8.5 24V12L18 6.5Z"
        stroke={hexStroke}
        strokeWidth="1.75"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* Bold geometric V verification chevron */}
      <path
        d="M13 13.5L18 23.5L23 13.5"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Verification node */}
      <circle cx="18" cy="23.5" r="1.75" fill={hexStroke} />
    </svg>
  );
};

export interface AgentVLogoProps {
  readonly variant?: 'light' | 'dark';
  readonly size?: 'sm' | 'md';
  readonly subtitle?: string;
}

export const AgentVLogo: React.FC<AgentVLogoProps> = ({
  variant = 'light',
  size = 'md',
  subtitle,
}) => {
  const textColor = variant === 'dark' ? 'text-white' : 'text-ink-primary';
  const accentColor = variant === 'dark' ? 'text-brand-emerald-bright' : 'text-brand-emerald';
  const subtitleColor = variant === 'dark' ? 'text-slate-400' : 'text-ink-muted';

  return (
    <div className="inline-flex items-center gap-2.5">
      <AgentVMark variant={variant} size={size} />
      <div className="flex flex-col">
        <span className={`font-bold ${size === 'sm' ? 'text-base' : 'text-lg'} ${textColor} tracking-tight leading-none`}>
          Agent<span className={accentColor}>V</span>
        </span>
        {subtitle && (
          <span className={`text-[11px] font-medium ${subtitleColor} mt-0.5 leading-none`}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

export default AgentVLogo;
