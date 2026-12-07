import React from 'react';

const BRAND_LOGO_SRC = '/assets/aistudio/file_00000000081482118b98722690af8ee7_814b498a.png';

interface ZarasLogoProps {
  variant?: 'white' | 'orange';
  layout?: 'horizontal' | 'stacked';
  className?: string;
}

export function ZarasMark({
  className = 'w-14 h-9',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#FFF6EC] shrink-0 ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="Zaras Enterprise logo"
        className="w-full h-full object-cover object-[50%_47%] scale-[1.06]"
      />
    </span>
  );
}

export function ZarasLogo({
  variant = 'white',
  layout = 'horizontal',
  className = '',
}: ZarasLogoProps) {
  const borderClass =
    variant === 'white'
      ? 'border border-white/45 shadow-[0_2px_8px_rgba(48,38,31,0.16)]'
      : 'border border-[#EEDBCD] shadow-sm';

  const sizeClass =
    layout === 'stacked'
      ? 'w-28 h-[74px] sm:w-32 sm:h-[84px]'
      : 'w-[68px] h-[44px] sm:w-[78px] sm:h-[50px]';

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#FFF6EC] select-none shrink-0 ${borderClass} ${sizeClass} ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="Zaras Enterprise"
        className="w-full h-full object-cover object-[50%_47%] scale-[1.06]"
      />
    </div>
  );
}
