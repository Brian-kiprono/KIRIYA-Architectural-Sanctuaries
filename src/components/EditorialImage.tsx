import React, { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  caption?: string;
  onClick?: () => void;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  caption,
  onClick,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`group relative overflow-hidden bg-[#E5E2D8] ${aspectClassName} ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          onClick={onClick}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
            onClick ? 'cursor-zoom-in group-hover:scale-[1.02]' : ''
          }`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#E5E2D8] p-8 text-center text-[#5C5E58]"
        >
          <svg
            viewBox="0 0 80 48"
            className="mb-3 h-10 w-16 stroke-[#5C5E58]/60 fill-none"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="72" height="40" />
            <line x1="4" y1="30" x2="76" y2="30" />
            <path d="M20 30 L34 16 L46 28 L56 20 L66 30" />
          </svg>
          <span className="font-serif text-base text-[#171816]">{caption || alt}</span>
        </div>
      )}
      {caption && !failed && (
        <figcaption className="mt-2.5 text-xs text-[#5C5E58]">{caption}</figcaption>
      )}
    </figure>
  );
}
