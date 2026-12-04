import React from 'react';

interface LavenshineLogoProps {
  variant?: 'compact' | 'crest';
  className?: string;
}

/**
 * Royal & dramatic Lavenshine Blossom emblem:
 * Combines an imperial patisserie crown, baroque rosette seal, and
 * Crumbl-inspired sweeping folded silk ribbon tails in Chocolate Brown,
 * Woody Orange, Blush Pink, and Lemon Gold.
 */
export const LavenshineRibbonMark: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle dramatic lemon-gold & blush royal aura */}
    <circle cx="48" cy="50" r="39" fill="#FDF3C4" />
    <circle
      cx="48"
      cy="50"
      r="36"
      stroke="#F6D854"
      strokeWidth="2.5"
      strokeDasharray="4 3"
    />

    {/* Royal 3-peak Patisserie Crown at the apex */}
    <path
      d="M31 23L27 11L39 17L48 6L57 17L69 11L65 23H31Z"
      fill="#F6D854"
      stroke="#3B2118"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Crown jewel accents in Blush Pink & Woody Orange */}
    <circle cx="48" cy="6" r="2.6" fill="#D47238" stroke="#3B2118" strokeWidth="1.5" />
    <circle cx="27" cy="11" r="2.2" fill="#F4C2CA" stroke="#3B2118" strokeWidth="1.4" />
    <circle cx="69" cy="11" r="2.2" fill="#F4C2CA" stroke="#3B2118" strokeWidth="1.4" />

    {/* Sweeping left & right dramatic silk ribbon wings behind the crest */}
    <path
      d="M10 66C14 54 22 48 34 50L30 68C22 69 15 70 8 73L13 65L10 66Z"
      fill="#F4C2CA"
      stroke="#3B2118"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M86 66C82 54 74 48 62 50L66 68C74 69 81 70 88 73L83 65L86 66Z"
      fill="#F4C2CA"
      stroke="#3B2118"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />

    {/* Royal Heraldic Chocolate Brown Shield Medallion */}
    <path
      d="M25 26H71V51C71 67 48 79 48 79C48 79 25 67 25 51V26Z"
      fill="#3B2118"
      stroke="#D47238"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Inner Lemon-Gold Fillet Frame */}
    <path
      d="M30 31H66V50.5C66 62.5 48 72.5 48 72.5C48 72.5 30 62.5 30 50.5V31Z"
      stroke="#F6D854"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />

    {/* Flowing Crumbl-inspired Silk Ribbon Monogram Swirl ('LB') inside shield */}
    <path
      d="M36 40V57H47"
      stroke="#F6D854"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M48 39H56C59.5 39 61 41.5 60.5 44C60 46.2 57.8 47.5 55 47.8C58.8 48.2 61.5 50.2 61 53.5C60.5 56.5 57.5 58 53.5 58H47"
      stroke="#F4C2CA"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Dramatic Woody Orange & Chocolate Flowing Ribbon Scroll at the Base */}
    <path
      d="M14 78C28 71 40 83 48 83C56 83 68 71 82 78L77 86C65 81 55 90 48 90C41 90 31 81 19 86L14 78Z"
      fill="#D47238"
      stroke="#3B2118"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M27 77C35 76 42 82 48 82C54 82 61 76 69 77"
      stroke="#F6D854"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const LavenshineLogo: React.FC<LavenshineLogoProps> = ({
  variant = 'compact',
  className = '',
}) => {
  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group ${className}`}>
        <LavenshineRibbonMark className="w-11 h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
        <span className="relative inline-flex flex-col justify-center leading-none">
          <span className="font-display text-[19px] sm:text-[21px] font-bold uppercase tracking-[0.07em] text-[#2B160F] drop-shadow-[0_1px_0_rgba(246,216,84,0.6)]">
            <span className="text-[1.18em] text-[#B55720]">L</span>avenshine{' '}
            <span className="text-[1.18em] text-[#B55720]">B</span>lossom
          </span>
          {/* Dramatic silk ribbon underline flourish */}
          <svg
            viewBox="0 0 220 8"
            fill="none"
            className="w-full h-1.5 mt-0.5"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2 5C48 1 102 7 156 3C182 1 204 2 218 5"
              stroke="#D47238"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M16 6.5C68 3 128 7.5 202 4"
              stroke="#3B2118"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <div className="inline-flex items-center gap-4">
        <LavenshineRibbonMark className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0" />
        <div>
          <span className="block font-display text-2xl sm:text-[32px] font-bold uppercase tracking-[0.07em] text-[#2B160F] leading-none drop-shadow-[0_1px_0_rgba(246,216,84,0.65)]">
            <span className="text-[1.16em] text-[#B55720]">L</span>avenshine{' '}
            <span className="text-[1.16em] text-[#B55720]">B</span>lossom
          </span>
          {/* Dramatic royal silk ribbon underline flourish */}
          <svg
            viewBox="0 0 260 14"
            fill="none"
            className="w-56 sm:w-64 h-3 mt-1.5"
            aria-hidden="true"
          >
            <path
              d="M2 8C52 1 118 13 176 5C210 1 236 3 258 8"
              stroke="#D47238"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M16 11C74 5 142 13 224 7"
              stroke="#F4C2CA"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M40 9C95 6 155 10 212 6"
              stroke="#3B2118"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.45"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
