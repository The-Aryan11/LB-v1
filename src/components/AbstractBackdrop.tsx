import React from 'react';

/**
 * Seamless abstract organic artwork integrating Lemon Yellow, Blush Pink,
 * Woody Orange, and Chocolate Brown ribbon geometry across the page.
 */
export const HeroAbstractBackdrop: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Soft Lemon Yellow organic sweep top-left */}
    <svg
      viewBox="0 0 800 600"
      fill="none"
      className="absolute -top-24 -left-24 w-[620px] h-[520px] opacity-80"
    >
      <path
        d="M-60 120C40 20 210 -20 330 50C450 120 420 290 290 360C160 430 -20 390 -60 260Z"
        fill="#FDF3C4"
      />
      <path
        d="M40 220C140 160 280 185 375 265"
        stroke="#F6D854"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>

    {/* Blush Pink & Woody Orange abstract curve bottom-left / center */}
    <svg
      viewBox="0 0 700 500"
      fill="none"
      className="absolute -bottom-24 right-1/3 w-[520px] h-[400px] opacity-85"
    >
      <path
        d="M40 420C90 260 270 190 420 245C570 300 620 440 530 490C440 540 120 510 40 420Z"
        fill="#FCECEF"
      />
      <path
        d="M120 390C215 310 355 305 495 360"
        stroke="#D47238"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M160 415C260 360 385 365 510 405"
        stroke="#3B2118"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.25"
      />
    </svg>
  </div>
);

export const SectionRibbonDivider: React.FC<{ variant?: 'warm' | 'blush' }> = ({
  variant = 'warm',
}) => (
  <div className="w-full overflow-hidden py-2" aria-hidden="true">
    <svg
      viewBox="0 0 1440 56"
      fill="none"
      preserveAspectRatio="none"
      className="w-full h-10 sm:h-12"
    >
      <path
        d="M0 32C240 6 480 54 720 28C960 2 1200 48 1440 22"
        stroke={variant === 'warm' ? '#F6D854' : '#F4C2CA'}
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M0 38C280 52 520 12 780 34C1040 56 1260 16 1440 32"
        stroke="#D47238"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M0 24C210 42 540 14 820 26C1100 38 1280 18 1440 26"
        stroke="#3B2118"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.22"
      />
    </svg>
  </div>
);
