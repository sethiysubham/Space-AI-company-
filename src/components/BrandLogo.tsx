interface BrandLogoProps {
  className?: string;
  size?: number;
}

export function BrandLogo({ className = '', size = 34 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="srs-orbit-grad" x1="4" y1="32" x2="36" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="srs-planet-grad" x1="12" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="65%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#050811" />
        </linearGradient>
      </defs>
      {/* Core planet */}
      <circle cx="20" cy="20" r="8.5" fill="url(#srs-planet-grad)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" />
      {/* Precision latitude arc */}
      <path d="M13.5 23C16.5 21 23.5 21 26.5 23" stroke="rgba(56,189,248,0.6)" strokeWidth="1" strokeLinecap="round" />
      {/* Primary tilted orbital ring */}
      <ellipse
        cx="20"
        cy="20"
        rx="16.5"
        ry="6.8"
        transform="rotate(-24 20 20)"
        stroke="url(#srs-orbit-grad)"
        strokeWidth="1.7"
      />
      {/* Secondary AI neural arc */}
      <path
        d="M11 8.5C16.8 4.8 25.5 5.4 30.8 10.6"
        stroke="rgba(99,102,241,0.7)"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
      {/* Orbital satellite node */}
      <circle cx="33.5" cy="14" r="2.6" fill="#38BDF8" />
      <circle cx="33.5" cy="14" r="1" fill="#FFFFFF" />
    </svg>
  );
}
