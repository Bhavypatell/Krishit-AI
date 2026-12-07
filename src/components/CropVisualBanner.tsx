import type { CropCategory, CropInfo } from '../../shared/types.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface CropVisualBannerProps {
  crop: CropInfo;
  size?: 'card' | 'detail';
  className?: string;
}

const CATEGORY_PALETTE: Record<
  CropCategory,
  {
    bgLight: string;
    bgDark: string;
    stroke: string;
    accent: string;
    subtext: string;
  }
> = {
  Cereals: {
    bgLight: '#EFEAD9',
    bgDark: '#1C261D',
    stroke: '#8B6F2B',
    accent: '#C9972C',
    subtext: '#5B4D27',
  },
  Pulses: {
    bgLight: '#E8EDE4',
    bgDark: '#18241E',
    stroke: '#3B6E4C',
    accent: '#6A994E',
    subtext: '#34523E',
  },
  Vegetables: {
    bgLight: '#E6EFE9',
    bgDark: '#15251E',
    stroke: '#1B4332',
    accent: '#2D6A4F',
    subtext: '#234D3A',
  },
  Fruits: {
    bgLight: '#F3EAE1',
    bgDark: '#231E19',
    stroke: '#9B4D2B',
    accent: '#C97B36',
    subtext: '#6A3A24',
  },
  'Cash Crops': {
    bgLight: '#EAE9E1',
    bgDark: '#1B221F',
    stroke: '#3D5A4C',
    accent: '#7D8E62',
    subtext: '#3C4D43',
  },
};

function BotanicalGlyph({ category, stroke, accent }: { category: CropCategory; stroke: string; accent: string }) {
  if (category === 'Cereals') {
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-90" fill="none" aria-hidden="true">
        <path d="M60 104V22" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M60 80C44 76 38 66 42 56C50 58 58 66 60 80Z" fill={accent} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
        <path d="M60 66C76 62 82 52 78 42C70 44 62 52 60 66Z" fill={accent} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
        <path d="M60 54C46 50 40 41 44 32C52 34 58 42 60 54Z" fill={accent} fillOpacity="0.28" stroke={stroke} strokeWidth="2" />
        <path d="M60 40C74 36 80 28 76 20C68 22 62 29 60 40Z" fill={accent} fillOpacity="0.28" stroke={stroke} strokeWidth="2" />
        <path d="M60 22L54 10M60 22L66 10" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'Pulses') {
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-90" fill="none" aria-hidden="true">
        <path d="M28 84C36 44 62 24 94 26C86 64 62 88 28 84Z" fill={accent} fillOpacity="0.2" stroke={stroke} strokeWidth="2.2" />
        <circle cx="48" cy="68" r="7" fill={accent} fillOpacity="0.45" stroke={stroke} strokeWidth="1.8" />
        <circle cx="64" cy="54" r="7" fill={accent} fillOpacity="0.45" stroke={stroke} strokeWidth="1.8" />
        <circle cx="78" cy="40" r="6" fill={accent} fillOpacity="0.45" stroke={stroke} strokeWidth="1.8" />
        <path d="M22 92C28 84 34 80 40 78" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === 'Fruits') {
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-90" fill="none" aria-hidden="true">
        <path d="M60 32C60 22 66 16 74 14" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M62 28C72 18 86 18 90 28C82 36 70 36 62 28Z" fill={accent} fillOpacity="0.25" stroke={stroke} strokeWidth="2" />
        <path d="M60 34C40 34 28 49 28 67C28 86 42 100 60 100C78 100 92 86 92 67C92 49 80 34 60 34Z" fill={accent} fillOpacity="0.2" stroke={stroke} strokeWidth="2.2" />
        <path d="M44 54C41 62 42 72 48 80" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.6" />
      </svg>
    );
  }

  if (category === 'Cash Crops') {
    return (
      <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-90" fill="none" aria-hidden="true">
        <path d="M60 102V54" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="48" cy="48" r="14" fill={accent} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
        <circle cx="72" cy="48" r="14" fill={accent} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
        <circle cx="60" cy="34" r="14" fill={accent} fillOpacity="0.28" stroke={stroke} strokeWidth="2" />
        <path d="M36 62C46 70 74 70 84 62" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M60 80C48 78 40 72 36 64M60 84C72 82 80 76 84 68" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Vegetables
  return (
    <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-90" fill="none" aria-hidden="true">
      <path d="M26 92C26 50 54 24 94 24C94 64 68 92 26 92Z" fill={accent} fillOpacity="0.22" stroke={stroke} strokeWidth="2.2" />
      <path d="M26 92L88 30" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M46 72V50M62 56V38M46 72H68M62 56H80" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CropVisualBanner({ crop, size = 'card', className = '' }: CropVisualBannerProps) {
  if (crop.image_url) {
    return (
      <ResilientImage
        src={crop.image_url}
        alt={`${crop.crop_name} (${crop.scientific_name})`}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const palette = CATEGORY_PALETTE[crop.category];

  return (
    <div
      className={`w-full h-full relative flex flex-col items-center justify-center p-5 select-none bg-[#EFEAD9] dark:bg-[#19251F] ${className}`}
      style={{ backgroundColor: undefined }}
    >
      <div
        className="absolute inset-0 opacity-60 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, ${palette.accent}22 0%, transparent 55%), radial-gradient(circle at 85% 85%, ${palette.stroke}1F 0%, transparent 50%)`,
        }}
      />
      <div className="relative z-10 flex flex-col items-center text-center">
        <BotanicalGlyph category={crop.category} stroke={palette.stroke} accent={palette.accent} />
        {size === 'detail' && (
          <>
            <p className="mt-2 font-editorial font-semibold text-[#182820] dark:text-[#EAF2ED] text-lg">
              {crop.crop_name}
            </p>
            <p className="text-[11px] italic text-[#5A6960] dark:text-[#98A89E]">
              {crop.scientific_name}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
