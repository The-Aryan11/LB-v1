import React from 'react';
import { CategoryId } from '../data/menuData';

interface CategoryIconProps {
  category: CategoryId;
  active?: boolean;
}

/**
 * Custom creative vector emblems displayed above each category label
 * (inspired by Cakebee's top-icon category navigation bar, rendered in our
 * Lemon Yellow, Blush Pink, Woody Orange, and Chocolate Brown abstract palette).
 */
export const CategoryLogoIcon: React.FC<CategoryIconProps> = ({ category, active = false }) => {
  const ringFill = active ? '#F6D854' : '#FCECEF';

  switch (category) {
    case 'all':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          <path
            d="M28 13C32 18 32 24 28 28C24 24 24 18 28 13Z"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <path
            d="M28 43C32 38 32 32 28 28C24 32 24 38 28 43Z"
            fill="#F6D854"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <path
            d="M13 28C18 24 24 24 28 28C24 32 18 32 13 28Z"
            fill="#D47238"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <path
            d="M43 28C38 24 32 24 28 28C32 32 38 32 43 28Z"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <circle cx="28" cy="28" r="4" fill="#3B2118" />
        </svg>
      );

    case 'cakes':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          {/* Pedestal */}
          <path d="M16 42H40" stroke="#3B2118" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M28 38V42" stroke="#3B2118" strokeWidth="2.4" />
          {/* Bottom tier */}
          <rect
            x="15"
            y="26"
            width="26"
            height="12"
            rx="3"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
          />
          {/* Top tier */}
          <rect
            x="19"
            y="17"
            width="18"
            height="9"
            rx="2.5"
            fill="#D47238"
            stroke="#3B2118"
            strokeWidth="2"
          />
          {/* Ribbon bow & cream drip */}
          <path
            d="M15 30C18 32 21 29 24 31C27 33 30 29 33 31C36 33 39 30 41 30"
            stroke="#3B2118"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M28 17C24 13 22 10 25 9C27 8 28 12 28 17ZM28 17C32 13 34 10 31 9C29 8 28 12 28 17Z"
            fill="#F6D854"
            stroke="#3B2118"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'cupcakes':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          {/* Fluted wrapper */}
          <path
            d="M17 28H39L35.5 42H20.5L17 28Z"
            fill="#D47238"
            stroke="#3B2118"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M23 28L24.5 42M33 28L31.5 42" stroke="#3B2118" strokeWidth="1.5" />
          {/* Frosted swirl */}
          <path
            d="M15.5 28C15.5 23 20 21 28 21C36 21 40.5 23 40.5 28H15.5Z"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <path
            d="M20 21C20 16.5 24 14.5 29 14.5C33.5 14.5 36 17 36 21"
            fill="#F6D854"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <circle cx="28" cy="12" r="2.8" fill="#3B2118" />
        </svg>
      );

    case 'pastries':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          {/* Triangle layered pastry slice */}
          <path
            d="M14 38L41 38L41 25L14 33V38Z"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M14 33L41 25L36 18L14 30V33Z"
            fill="#F6D854"
            stroke="#3B2118"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Ganache stripe */}
          <path d="M14 35.5L41 31" stroke="#3B2118" strokeWidth="2.2" />
          {/* Decorative fruit jewel */}
          <circle cx="33" cy="16" r="3" fill="#D47238" stroke="#3B2118" strokeWidth="1.8" />
        </svg>
      );

    case 'lb-special':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          {/* Ribbon crest shield */}
          <path
            d="M18 16H38V31C38 38 28 43 28 43C28 43 18 38 18 31V16Z"
            fill="#3B2118"
          />
          <path
            d="M21 20C24 18 32 18 35 20C35 28 28 36 28 36C28 36 21 28 21 20Z"
            fill="#D47238"
          />
          {/* Blossom silk ribbon swirl */}
          <path
            d="M21 27C25 22 31 32 35 25"
            stroke="#F6D854"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="28" cy="14" r="3" fill="#F4C2CA" stroke="#3B2118" strokeWidth="1.8" />
        </svg>
      );

    case 'snacks':
      return (
        <svg viewBox="0 0 56 56" fill="none" className="w-12 h-12" aria-hidden="true">
          <circle cx="28" cy="28" r="24" fill={ringFill} />
          {/* Tea cake loaf slice */}
          <path
            d="M14 25C14 20 19 17 25 17C31 17 34 20 34 25L32 40H16L14 25Z"
            fill="#F6D854"
            stroke="#3B2118"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="21" cy="26" r="1.7" fill="#D47238" />
          <circle cx="27" cy="24" r="1.7" fill="#3B2118" />
          <circle cx="25" cy="32" r="1.7" fill="#F4C2CA" stroke="#3B2118" strokeWidth="1" />
          {/* Teacup companion */}
          <path
            d="M32 29H43V35C43 38 40.5 40 37.5 40C34.5 40 32 38 32 35V29Z"
            fill="#F4C2CA"
            stroke="#3B2118"
            strokeWidth="2"
          />
          <path
            d="M43 31C45.5 31 46 35 43 35"
            stroke="#3B2118"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};
