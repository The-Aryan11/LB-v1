import React, { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  title: string;
  objectPosition?: string;
  accentTone?: 'lemon' | 'blush' | 'woody' | 'cocoa';
  className?: string;
}

const FALLBACK_GRADIENTS: Record<string, string> = {
  lemon: 'from-[#FDF3C4] via-[#FCECEF] to-[#F6D854]/40',
  blush: 'from-[#FCECEF] via-[#FFFBF4] to-[#F4C2CA]/50',
  woody: 'from-[#FDF3C4] via-[#F4C2CA]/40 to-[#D47238]/25',
  cocoa: 'from-[#FCECEF] via-[#D47238]/20 to-[#3B2118]/20',
};

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  title,
  objectPosition = '50% 50%',
  accentTone = 'blush',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br ${FALLBACK_GRADIENTS[accentTone]} ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 mb-2 text-[#3B2118]" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#FFFBF4" stroke="#3B2118" strokeWidth="2" />
          <path
            d="M18 36C24 26 40 26 46 36"
            stroke="#D47238"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="32" cy="24" r="4" fill="#F4C2CA" stroke="#3B2118" strokeWidth="1.5" />
        </svg>
        <span className="font-display text-base font-semibold text-[#3B2118]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover transition-transform duration-300 ease-out ${className}`}
    />
  );
};
