import React, { useState } from 'react';
import { Gift } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#f24c4c]/15 via-[#f7f8f9] to-[#183336]/10 text-[#1e242b] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Gift className="w-8 h-8 text-[#f24c4c] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#64707d] line-clamp-2">
          {fallbackTitle || alt}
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
      loading="eager"
    />
  );
};
