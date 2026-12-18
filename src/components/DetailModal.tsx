import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { ForgeImage } from './ForgeImage';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitleLine: string;
  coverImage: string;
  coverAlt: string;
  children: ReactNode;
}

/**
 * Modal accesible para mostrar la ficha extendida de juegos y películas.
 */
export function DetailModal({
  isOpen,
  onClose,
  title,
  subtitleLine,
  coverImage,
  coverAlt,
  children,
}: DetailModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-[#32323c] bg-[#121216] shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Portada superior del modal */}
        <div className="relative h-48 w-full shrink-0 bg-[#09090b] sm:h-60">
          <ForgeImage
            src={coverImage}
            alt={coverAlt}
            fallbackTitle={title}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-black/45"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha detallada"
            className="absolute right-3 top-3 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[#dc2626] hover:bg-[#b91c1c]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-3 left-5 right-5 sm:left-6 sm:right-6">
            <div className="text-xs font-medium text-[#d4d4d8]">
              {subtitleLine}
            </div>
            <h3
              id="detail-modal-title"
              className="mt-1 font-metal text-2xl tracking-wide text-white sm:text-3xl [text-wrap:balance]"
            >
              {title}
            </h3>
          </div>
        </div>

        {/* Contenido desplazable */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {children}
        </div>

        {/* Pie fijo del modal */}
        <div className="flex shrink-0 items-center justify-end border-t border-[#24242c] bg-[#0e0e12] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg border border-[#3a3a45] bg-[#1a1a20] px-5 py-2 text-sm font-semibold text-white transition-colors hover:border-[#dc2626] hover:bg-[#b91c1c]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
