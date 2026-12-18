import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ForgeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Imagen resiliente con respaldo estilizado de hierro forjado si falla la carga.
 */
export function ForgeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ForgeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1416] via-[#121216] to-[#09090b] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="h-8 w-8 text-[#b91c1c]" aria-hidden="true" />
        {fallbackTitle && (
          <span className="mt-2 font-metal text-lg tracking-wide text-[#d4d4d8]">
            {fallbackTitle}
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
