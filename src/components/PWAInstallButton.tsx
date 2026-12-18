import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({ compact = false }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#b91c1c] bg-[#b91c1c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43] whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{compact ? 'Instalar' : 'Instalar App'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#3a3a45] bg-[#18181c] px-3.5 py-2 text-xs font-semibold text-[#e4e4e7] transition-colors hover:border-[#b91c1c] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43] whitespace-nowrap shrink-0"
        >
          <Download className="h-4 w-4 shrink-0 text-[#c59b43]" aria-hidden="true" />
          <span>{compact ? 'Instalar' : 'Instalar en iOS'}</span>
        </button>

        {showIOSGuide &&
          typeof document !== 'undefined' &&
          createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-labelledby="ios-install-title"
              onClick={() => setShowIOSGuide(false)}
            >
              <div
                className="forge-card w-full max-w-sm rounded-2xl p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3
                    id="ios-install-title"
                    className="font-metal text-2xl tracking-wide text-white"
                  >
                    Instalar en iPhone o iPad
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#a1a1aa] hover:bg-[#27272f] hover:text-white"
                    aria-label="Cerrar guía"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#d4d4d8]">
                  <li className="flex items-start gap-2.5">
                    <span className="font-tab font-semibold text-[#c59b43]">1.</span>
                    <span>
                      Pulsa el botón <strong className="text-white inline-flex items-center gap-1">Compartir <Share className="h-3.5 w-3.5 inline" /></strong> en la barra inferior de Safari.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-tab font-semibold text-[#c59b43]">2.</span>
                    <span>
                      Desliza hacia abajo y elige <strong className="text-white">Añadir a pantalla de inicio</strong>.
                    </span>
                  </li>
                </ol>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="mt-6 min-h-[44px] w-full rounded-lg border border-[#3a3a45] bg-[#222228] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#b91c1c]"
                >
                  Entendido
                </button>
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  return null;
}
