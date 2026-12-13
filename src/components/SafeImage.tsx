import React, { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackIcon?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackText,
  fallbackIcon = 'newspaper',
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-lowest text-primary border border-primary/20 ${className}`}
      >
        <span className="material-symbols-outlined text-2xl opacity-80">{fallbackIcon}</span>
        {fallbackText && (
          <span className="mt-1 text-xs font-semibold text-on-surface-variant px-2 text-center line-clamp-1">
            {fallbackText}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};
