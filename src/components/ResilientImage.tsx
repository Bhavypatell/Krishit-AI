import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EDE8DD] dark:bg-[#19241F] text-[#2D6A4F] dark:text-[#8FB996] p-4 ${className}`}
      >
        <Sprout className="w-7 h-7 mb-2 opacity-75" aria-hidden="true" />
        <span className="text-xs font-medium text-center text-[#526058] dark:text-[#A9B8AE]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
