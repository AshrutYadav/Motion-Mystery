import React from 'react';

interface MuseumIllustrationProps {
  variant?: 'gallery' | 'solved';
}

export const MuseumIllustration: React.FC<MuseumIllustrationProps> = ({
  variant = 'gallery',
}) => {
  return (
    <svg
      viewBox="0 0 360 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        width: '100%',
        height: 'auto',
        maxHeight: 152,
        display: 'block',
        borderRadius: 12,
      }}
      aria-label="Illustrated museum gallery scene"
    >
      <defs>
        <radialGradient id="museumGlow" cx="50%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#1B2E1B" />
          <stop offset="65%" stopColor="#0E1510" />
          <stop offset="100%" stopColor="#080C09" />
        </radialGradient>
        <linearGradient id="pedestalGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A261B" />
          <stop offset="100%" stopColor="#0B100C" />
        </linearGradient>
        <linearGradient id="spotlight" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#B7FF00" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#B7FF00" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Background */}
      <rect width="360" height="180" rx="14" fill="url(#museumGlow)" />

      {/* Perspective floor grid */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        <line x1="0" y1="138" x2="360" y2="138" />
        <line x1="0" y1="154" x2="360" y2="154" />
        <line x1="0" y1="170" x2="360" y2="170" />
        <line x1="80" y1="138" x2="20" y2="180" />
        <line x1="140" y1="138" x2="115" y2="180" />
        <line x1="220" y1="138" x2="245" y2="180" />
        <line x1="280" y1="138" x2="340" y2="180" />
      </g>

      {/* Overhead gallery spotlight cone */}
      <polygon points="150,0 210,0 250,145 110,145" fill="url(#spotlight)" />

      {/* Side framed artwork (left) */}
      <rect
        x="34"
        y="36"
        width="54"
        height="70"
        rx="4"
        fill="#0D130E"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <rect x="42" y="44" width="38" height="54" rx="2" fill="#141F16" />
      <circle cx="61" cy="68" r="10" stroke="#A4AEA5" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Side framed artwork (right) */}
      <rect
        x="272"
        y="40"
        width="54"
        height="64"
        rx="4"
        fill="#0D130E"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      <rect x="280" y="48" width="38" height="48" rx="2" fill="#141F16" />
      <path d="M286 84 L298 66 L312 84 Z" fill="#A4AEA5" fillOpacity="0.2" />

      {/* Center Missing Exhibit Frame OR Restored Frame */}
      {variant === 'gallery' ? (
        <g>
          <rect
            x="138"
            y="22"
            width="84"
            height="62"
            rx="4"
            fill="rgba(183, 255, 0, 0.03)"
            stroke="#B7FF00"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          <text
            x="180"
            y="57"
            textAnchor="middle"
            fill="#B7FF00"
            fontSize="11"
            fontWeight="700"
            letterSpacing="0.1em"
            opacity="0.8"
          >
            MISSING
          </text>
        </g>
      ) : (
        <g>
          <rect
            x="138"
            y="22"
            width="84"
            height="62"
            rx="4"
            fill="#141F16"
            stroke="#B7FF00"
            strokeWidth="2"
          />
          <circle cx="180" cy="53" r="16" fill="#B7FF00" fillOpacity="0.2" stroke="#B7FF00" strokeWidth="1.5" />
          <path d="M172 53 L178 59 L189 47" stroke="#B7FF00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {/* Empty Museum Pedestal */}
      <rect
        x="150"
        y="98"
        width="60"
        height="48"
        rx="4"
        fill="url(#pedestalGrad)"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.2"
      />
      <rect x="144" y="94" width="72" height="7" rx="2" fill="#202E22" stroke="rgba(255,255,255,0.15)" />
      {/* Lime evidence marker on pedestal */}
      <circle cx="180" cy="120" r="9" fill="rgba(183, 255, 0, 0.14)" stroke="#B7FF00" strokeWidth="1.4" />
      <text x="180" y="124" textAnchor="middle" fill="#B7FF00" fontSize="10" fontWeight="800">
        01
      </text>

      {/* Scattered evidence cards on the floor */}
      <g transform="translate(96, 144) rotate(-8)">
        <rect
          width="28"
          height="19"
          rx="3"
          fill="#151F16"
          stroke="#B7FF00"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
        <line x1="5" y1="7" x2="22" y2="7" stroke="#B7FF00" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="12" x2="17" y2="12" stroke="#A4AEA5" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g transform="translate(232, 141) rotate(11)">
        <rect
          width="28"
          height="19"
          rx="3"
          fill="#151F16"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <line x1="5" y1="7" x2="20" y2="7" stroke="#F4F7F2" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="12" x2="16" y2="12" stroke="#A4AEA5" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Small lime floor markers */}
      <circle cx="128" cy="156" r="3" fill="#B7FF00" opacity="0.85" />
      <circle cx="225" cy="152" r="2.5" fill="#B7FF00" opacity="0.6" />
    </svg>
  );
};
