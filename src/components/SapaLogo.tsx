import React from 'react';

interface SapaEmblemProps {
  className?: string;
  light?: boolean;
}

export const SapaEmblem: React.FC<SapaEmblemProps> = ({
  className = 'w-14 h-10',
  light = false,
}) => {
  const maroon = light ? '#FFF3B0' : '#540B0E';
  const brick = light ? '#FFFFFF' : '#9E2A2B';
  const gold = '#E09F3E';

  return (
    <svg
      viewBox="0 0 96 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left figure */}
      <circle cx="24" cy="22" r="5.5" fill={gold} />
      <path
        d="M11 45C11 36.2 16.8 31 24 31C28.1 31 31.6 32.7 34 35.6"
        stroke={gold}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Right figure */}
      <circle cx="72" cy="22" r="5.5" fill={gold} />
      <path
        d="M85 45C85 36.2 79.2 31 72 31C67.9 31 64.4 32.7 62 35.6"
        stroke={gold}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Center primary figure */}
      <circle cx="48" cy="14.5" r="7" fill={brick} />
      <path
        d="M31 48C31 35.5 38.6 28 48 28C57.4 28 65 35.5 65 48"
        stroke={maroon}
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        d="M36 48C36 39.2 41.4 33.5 48 33.5C54.6 33.5 60 39.2 60 48"
        stroke={brick}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

interface SapaLockupProps {
  compact?: boolean;
  light?: boolean;
}

export const SapaLockup: React.FC<SapaLockupProps> = ({
  compact = false,
  light = false,
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <SapaEmblem className={compact ? 'w-9 h-6' : 'w-12 h-8'} light={light} />
      <span
        className={`font-display font-bold tracking-tight ${
          compact ? 'text-xl' : 'text-2xl'
        } ${light ? 'text-white' : 'text-[#540B0E]'}`}
      >
        SAPA
      </span>
    </div>
  );
};

export const CorporateSkylineBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Ambient soft blurred color blobs */}
      <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#FFF3B0]/55 blur-3xl" />
      <div className="absolute top-1/3 -left-24 w-72 h-72 rounded-full bg-[#E09F3E]/18 blur-3xl" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#335C67]/12 blur-3xl" />

      {/* Subtle architectural corporate skyline vector matching mockup */}
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 w-full h-[55%] opacity-[0.09] text-[#540B0E]"
        fill="currentColor"
      >
        <rect x="40" y="160" width="90" height="260" rx="2" />
        <rect x="145" y="110" width="110" height="310" rx="2" />
        <rect x="275" y="190" width="85" height="230" rx="2" />
        <rect x="380" y="70" width="130" height="350" rx="2" />
        <rect x="530" y="140" width="95" height="280" rx="2" />
        <rect x="645" y="95" width="115" height="325" rx="2" />
        <rect x="780" y="175" width="95" height="245" rx="2" />
        <rect x="895" y="60" width="140" height="360" rx="2" />
        <rect x="1055" y="145" width="110" height="275" rx="2" />
        {/* Window grid lines */}
        <g fill="#FAF8F5" opacity="0.55">
          <rect x="400" y="95" width="18" height="24" />
          <rect x="430" y="95" width="18" height="24" />
          <rect x="460" y="95" width="18" height="24" />
          <rect x="400" y="135" width="18" height="24" />
          <rect x="430" y="135" width="18" height="24" />
          <rect x="460" y="135" width="18" height="24" />
          <rect x="915" y="90" width="22" height="26" />
          <rect x="950" y="90" width="22" height="26" />
          <rect x="985" y="90" width="22" height="26" />
          <rect x="915" y="132" width="22" height="26" />
          <rect x="950" y="132" width="22" height="26" />
          <rect x="985" y="132" width="22" height="26" />
        </g>
      </svg>

      {/* Top Maroon/Gold decorative wave */}
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-24 md:h-32"
      >
        <path
          d="M0,0 L480,0 C340,75 190,115 0,130 Z"
          fill="#540B0E"
        />
        <path
          d="M0,122 C175,108 320,66 452,0 L485,0 C345,78 195,122 0,136 Z"
          fill="#E09F3E"
        />
      </svg>

      {/* Bottom Teal/Gold/Maroon decorative wave */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-28 md:h-36"
      >
        <path
          d="M0,170 C340,120 690,210 1050,155 C1220,130 1340,95 1440,65 L1440,220 L0,220 Z"
          fill="#335C67"
          opacity="0.9"
        />
        <path
          d="M0,192 C360,150 760,215 1140,140 C1280,112 1375,85 1440,68 L1440,220 L0,220 Z"
          fill="#E09F3E"
          opacity="0.85"
        />
        <path
          d="M0,202 C380,164 780,222 1170,150 C1295,127 1380,104 1440,86 L1440,220 L0,220 Z"
          fill="#540B0E"
        />
      </svg>
    </div>
  );
};
