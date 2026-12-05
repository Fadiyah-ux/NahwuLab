import React from 'react';

interface SmartKibLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showBrandText?: boolean;
  clickable?: boolean;
  variant?: 'badge' | 'pure';
  inverted?: boolean;
  accentColor?: 'pink' | 'yellow' | 'orange' | 'cyan';
  onClick?: () => void;
}

export const SmartKibLogo: React.FC<SmartKibLogoProps> = ({
  size = 'md',
  showTagline = true,
  showBrandText = true,
  clickable = false,
  variant = 'badge',
  inverted = false,
  accentColor = 'pink',
  onClick,
}) => {
  const logoSrc = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_07.24.01_c027d32d.jpeg';

  const sizeMap = {
    sm: {
      img: 'w-9 h-9 rounded-xl',
      box: 'w-9 h-9 rounded-xl',
      title: 'text-lg',
      tagline: 'text-[10px]',
    },
    md: {
      img: 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl',
      box: 'w-12 h-12 sm:w-14 sm:h-14 rounded-2xl',
      title: 'text-xl sm:text-2xl',
      tagline: 'text-xs',
    },
    lg: {
      img: 'w-20 h-20 sm:w-24 sm:h-24 rounded-3xl',
      box: 'w-20 h-20 sm:w-24 sm:h-24 rounded-3xl',
      title: 'text-2xl sm:text-3xl',
      tagline: 'text-xs sm:text-sm',
    },
    xl: {
      img: 'w-32 h-32 sm:w-36 sm:h-36 rounded-[2.5rem]',
      box: 'w-32 h-32 sm:w-36 sm:h-36 rounded-[2.5rem]',
      title: 'text-3xl sm:text-4xl',
      tagline: 'text-sm sm:text-base',
    },
  };

  const current = sizeMap[size];

  const getAccentClass = () => {
    if (inverted) {
      if (accentColor === 'yellow') return 'text-[#FFD233]';
      if (accentColor === 'orange') return 'text-[#FF6B00]';
      if (accentColor === 'cyan') return 'text-[#00D2FF]';
      return 'text-[#FF2D78]';
    }
    if (accentColor === 'yellow') return 'text-[#EAB308]';
    if (accentColor === 'orange') return 'text-[#FF6B00]';
    if (accentColor === 'cyan') return 'text-[#00D2FF]';
    return 'text-[#FF2D78]';
  };

  return (
    <div
      onClick={clickable ? onClick : undefined}
      className={`inline-flex items-center gap-3 select-none ${
        clickable ? 'cursor-pointer group' : ''
      }`}
    >
      {/* New SmartKib Logo */}
      {variant === 'badge' ? (
        <div
          className={`${current.box} ${
            inverted
              ? 'bg-[#0B1531] shadow-md shadow-black/25'
              : 'bg-[#0B1531] shadow-md shadow-[#0C122C]/20'
          } flex items-center justify-center relative overflow-hidden shrink-0 transition-transform ${
            clickable ? 'group-hover:scale-105' : ''
          }`}
        >
          <img
            src={logoSrc}
            alt="SmartKib Logo"
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <img
          src={logoSrc}
          alt="SmartKib Logo"
          className={`${current.img} object-cover shadow-md transition-transform ${
            clickable ? 'group-hover:scale-105' : ''
          }`}
        />
      )}

      {/* Brand Text */}
      {showBrandText && (
        <div>
          <div
            className={`font-black tracking-tight ${current.title} flex items-center leading-none ${
              inverted ? 'text-white' : 'text-[#0C122C]'
            }`}
          >
            <span>Smart</span>
            <span className={getAccentClass()}>
              Kib
            </span>
          </div>
          {showTagline && (
            <p
              className={`${current.tagline} font-semibold mt-1 ${
                inverted ? 'text-white/80' : 'text-slate-500'
              }`}
            >
              Kajian Nahwu, Sharaf &amp; I&apos;rab Interaktif
            </p>
          )}
        </div>
      )}
    </div>
  );
};
