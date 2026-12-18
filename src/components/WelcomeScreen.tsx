import { Flame, Film, Gamepad2, Guitar, ArrowRight } from 'lucide-react';
import { FORGE_ASSETS, GIFT_CONFIG } from '../config/gift';
import { ForgeImage } from './ForgeImage';
import { PWAInstallButton } from './PWAInstallButton';

export type ForgeTab = 'games' | 'movies' | 'guitar';

interface WelcomeScreenProps {
  onEnter: (initialTab?: ForgeTab) => void;
}

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#09090b]">
      {/* Ilustración de fondo de la fragua con degradado de contraste */}
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-[#2d2d35] bg-[#121216] shadow-2xl">
          <div className="relative h-64 w-full sm:h-80 lg:h-[420px]">
            <ForgeImage
              src={FORGE_ASSETS.heroBanner}
              alt="Yunque forjado con brasas rojas, espada medieval y guitarra eléctrica oscura"
              fallbackTitle="Forja de Metal"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13]/65 to-black/30"
              aria-hidden="true"
            />
            <div
              className="torch-glow pointer-events-none absolute -top-12 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-[#dc2626]/20 blur-3xl"
              aria-hidden="true"
            />
          </div>

          <div className="relative -mt-20 px-6 pb-8 pt-2 sm:-mt-24 sm:px-10 sm:pb-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#c59b43]">
              <Flame className="h-4 w-4 shrink-0 text-[#dc2626]" aria-hidden="true" />
              <span>Edición especial de regalo</span>
              <span aria-hidden="true">·</span>
              <span>Santuario portátil</span>
            </div>

            <h1 className="mt-2 font-metal text-4xl tracking-wider text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
              Forja de Metal
            </h1>

            <p className="mt-4 max-w-2xl rounded-xl border border-[#c59b43]/35 bg-[#18181d]/90 px-5 py-4 text-base font-semibold leading-relaxed text-white sm:text-lg">
              {GIFT_CONFIG.mensajeBienvenida}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              {GIFT_CONFIG.subtituloBienvenida}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onEnter('games')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#dc2626] bg-[#b91c1c] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43] whitespace-nowrap shrink-0"
              >
                <span>Entrar en la Forja</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <PWAInstallButton />
            </div>

            {/* Accesos directos a las tres secciones */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#26262e] pt-6 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => onEnter('games')}
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl bg-[#18181d] px-4 py-3 text-left transition-colors hover:bg-[#202027]"
              >
                <Gamepad2 className="h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">Juegos</div>
                  <div className="text-xs text-[#a1a1aa]">Souls-like, Terror y Zelda</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onEnter('movies')}
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl bg-[#18181d] px-4 py-3 text-left transition-colors hover:bg-[#202027]"
              >
                <Film className="h-5 w-5 shrink-0 text-[#c59b43]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">Películas</div>
                  <div className="text-xs text-[#a1a1aa]">Miedo, acción y ruleta nocturna</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onEnter('guitar')}
                className="flex min-h-[56px] items-center gap-3.5 rounded-xl bg-[#18181d] px-4 py-3 text-left transition-colors hover:bg-[#202027]"
              >
                <Guitar className="h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-white">Aprende Guitarra</div>
                  <div className="text-xs text-[#a1a1aa]">Riffs de metal, Doom y Zelda</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
