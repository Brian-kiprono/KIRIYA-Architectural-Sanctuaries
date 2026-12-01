import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export function Lightbox({
  image,
  onClose,
}: {
  image: { src: string; alt: string; caption?: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption || image.alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161715]/95 p-6 md:p-12"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center border border-[#F6F5F0]/25 text-[#F6F5F0] hover:bg-[#F6F5F0]/10 transition-colors"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="max-w-5xl w-full space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          referrerPolicy="no-referrer"
          className="max-h-[78vh] w-full object-contain"
        />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-xs text-[#F6F5F0]/75">
          <span>{image.caption || image.alt}</span>
          <span className="font-mono">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
