import React from 'react';

export const HeroComicIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 135"
    className="w-full h-auto max-h-36 select-none"
    role="img"
    aria-label="手繪漫畫風格的阿蘇火山、熊本城與阿蘇男孩號火車插畫"
  >
    {/* Background clouds */}
    <path
      d="M28 42 Q35 28 50 32 Q60 22 72 34 Q82 34 80 45 Q55 48 28 42 Z"
      fill="#FFFDF9"
      stroke="#1E1B18"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M325 32 Q335 20 348 26 Q360 18 370 29 Q380 32 374 42 Q348 44 325 32 Z"
      fill="#FFFDF9"
      stroke="#1E1B18"
      strokeWidth="2"
      strokeLinejoin="round"
    />

    {/* Mt. Aso Volcano */}
    <path
      d="M155 108 L205 42 L226 44 L276 108 Z"
      fill="#A3B18A"
      stroke="#1E1B18"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Volcano smoke puff */}
    <path
      d="M214 38 Q208 26 218 20 Q228 10 242 16 Q252 24 240 33 Q226 38 214 38 Z"
      fill="#F4B942"
      fillOpacity="0.35"
      stroke="#1E1B18"
      strokeWidth="1.8"
      strokeDasharray="3 2"
    />

    {/* Kumamoto Castle Silhouette */}
    <g transform="translate(30, 56)">
      <path d="M5 52 L14 32 L50 32 L59 52 Z" fill="#D6CCC2" stroke="#1E1B18" strokeWidth="2.2" />
      <rect x="17" y="18" width="30" height="14" fill="#FFFDF9" stroke="#1E1B18" strokeWidth="2" />
      <path d="M12 18 L32 6 L52 18 Z" fill="#2B2D42" stroke="#1E1B18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 8 L32 0 L44 8 Z" fill="#D94E34" stroke="#1E1B18" strokeWidth="1.8" strokeLinejoin="round" />
    </g>

    {/* Hakata Ramen Bowl on Right */}
    <g transform="translate(332, 66)">
      <path d="M6 18 Q6 40 28 40 Q50 40 50 18 Z" fill="#D94E34" stroke="#1E1B18" strokeWidth="2.2" />
      <ellipse cx="28" cy="18" rx="22" ry="6" fill="#F4B942" stroke="#1E1B18" strokeWidth="2" />
      <path d="M18 14 Q24 8 30 14 M28 12 Q35 6 40 13" fill="none" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
      {/* Steam */}
      <path d="M20 6 Q17 1 21 -3 M34 6 Q31 1 35 -3" fill="none" stroke="#1E1B18" strokeWidth="1.6" strokeLinecap="round" />
    </g>

    {/* Railway Track */}
    <line x1="10" y1="112" x2="410" y2="112" stroke="#1E1B18" strokeWidth="2.5" strokeLinecap="round" />
    <path
      d="M25 112 L22 118 M50 112 L47 118 M75 112 L72 118 M100 112 L97 118 M125 112 L122 118 M150 112 L147 118 M175 112 L172 118 M200 112 L197 118 M225 112 L222 118 M250 112 L247 118 M275 112 L272 118 M300 112 L297 118 M325 112 L322 118 M350 112 L347 118 M375 112 L372 118"
      stroke="#1E1B18"
      strokeWidth="2"
    />

    {/* Aso Boy! Inspired Train */}
    <g transform="translate(115, 74)">
      {/* Carriage 2 */}
      <rect x="0" y="6" width="84" height="28" rx="6" fill="#FFFDF9" stroke="#1E1B18" strokeWidth="2.4" />
      <rect x="0" y="24" width="84" height="10" rx="2" fill="#1E1B18" />
      <rect x="10" y="12" width="14" height="9" rx="2" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="1.6" />
      <rect x="30" y="12" width="14" height="9" rx="2" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="1.6" />
      <rect x="50" y="12" width="14" height="9" rx="2" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="1.6" />
      {/* Connector */}
      <rect x="84" y="16" width="8" height="12" fill="#57534E" stroke="#1E1B18" strokeWidth="1.8" />
      {/* Panorama Head Car */}
      <path
        d="M92 6 L166 6 Q184 6 188 22 L188 34 L92 34 Z"
        fill="#FFFDF9"
        stroke="#1E1B18"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M92 24 L188 24 L188 34 L92 34 Z" fill="#1E1B18" />
      {/* Panorama Window */}
      <path
        d="M150 10 L166 10 Q178 10 182 21 L150 21 Z"
        fill="#F4B942"
        stroke="#1E1B18"
        strokeWidth="1.8"
      />
      <rect x="102" y="11" width="16" height="9" rx="2" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="1.6" />
      <rect x="124" y="11" width="16" height="9" rx="2" fill="#BAE6FD" stroke="#1E1B18" strokeWidth="1.6" />
      {/* Cute dog mascot badge */}
      <circle cx="138" cy="29" r="3.5" fill="#D94E34" />
      {/* Wheels */}
      <circle cx="18" cy="36" r="4.5" fill="#D94E34" stroke="#1E1B18" strokeWidth="2" />
      <circle cx="66" cy="36" r="4.5" fill="#D94E34" stroke="#1E1B18" strokeWidth="2" />
      <circle cx="110" cy="36" r="4.5" fill="#D94E34" stroke="#1E1B18" strokeWidth="2" />
      <circle cx="168" cy="36" r="4.5" fill="#D94E34" stroke="#1E1B18" strokeWidth="2" />
    </g>

    {/* Comic Speech Bubble */}
    <g transform="translate(238, 12)">
      <rect x="0" y="0" width="84" height="26" rx="12" fill="#FFFDF9" stroke="#1E1B18" strokeWidth="2" />
      <path d="M18 25 L12 34 L28 25" fill="#FFFDF9" stroke="#1E1B18" strokeWidth="2" strokeLinejoin="round" />
      <line x1="19" y1="25" x2="27" y2="25" stroke="#FFFDF9" strokeWidth="3" />
      <text x="42" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D94E34">
        出發進行！
      </text>
    </g>
  </svg>
);
