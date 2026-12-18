import { Film, Flame, Gamepad2, Guitar } from 'lucide-react';
import { useCallback, useState } from 'react';
import { ForgeGateTransition } from './components/ForgeGateTransition';
import { GamesSection } from './components/GamesSection';
import { GuitarSection } from './components/GuitarSection';
import { MoviesSection } from './components/MoviesSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { WelcomeScreen, type ForgeTab } from './components/WelcomeScreen';
import { GIFT_CONFIG } from './config/gift';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import { usePWAInstall } from './hooks/usePWAInstall';

const NAV_ITEMS: {
  id: ForgeTab;
  label: string;
  mobileLabel: string;
  icon: typeof Gamepad2;
}[] = [
  { id: 'games', label: 'Juegos', mobileLabel: 'Juegos', icon: Gamepad2 },
  { id: 'movies', label: 'Películas', mobileLabel: 'Películas', icon: Film },
  { id: 'guitar', label: 'Aprende Guitarra', mobileLabel: 'Guitarra', icon: Guitar },
];

export default function App() {
  const [hasEntered, setHasEntered] = useLocalStorageState<boolean>(
    'forja_welcome_entered_v2',
    false
  );
  const [activeTab, setActiveTab] = useState<ForgeTab>('games');
  const [isGateOpen, setIsGateOpen] = useState(false);
  const { isInstallable, isInstalled, isIOS } = usePWAInstall();
  const hasInstallAction = !isInstalled && (isInstallable || isIOS);

  const handleGateComplete = useCallback(() => {
    setIsGateOpen(false);
  }, []);

  const handleEnterForge = (initialTab?: ForgeTab) => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasEntered(true);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      setIsGateOpen(true);
    }
  };

  const handleSelectTab = (tab: ForgeTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const gateOverlay = isGateOpen ? <ForgeGateTransition onComplete={handleGateComplete} /> : null;

  if (!hasEntered) {
    return (
      <>
        <div className="forge-section-enter">
          <WelcomeScreen onEnter={handleEnterForge} />
          <OfflineIndicator />
        </div>
        {gateOverlay}
      </>
    );
  }

  return (
    <>
      <div className="flex min-h-dvh flex-col bg-[#09090b] text-[#e4e4e7]">
        {/* Barra superior forjada */}
        <header className="sticky top-0 z-30 border-b border-[#2a2a33] bg-gradient-to-b from-[#131318]/95 to-[#09090b]/95 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
          {/* Escritorio: Contrato de 3 zonas */}
          <div className="mx-auto hidden max-w-6xl items-center justify-between gap-8 px-6 py-2.5 md:flex">
            {/* Zona 1: Wordmark */}
            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="font-metal text-2xl tracking-wider text-white transition-colors hover:text-[#ef4444] whitespace-nowrap shrink-0"
            >
              Forja de Metal
            </button>
  
            {/* Zona 2: Carril de hierro forjado para navegar entre secciones */}
            <nav
              className="flex items-center gap-1 rounded-xl border border-[#2a2a34] bg-[#0e0e12]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              aria-label="Secciones principales"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border border-[#dc2626]/65 bg-gradient-to-b from-[#2b1216] to-[#171114] text-white shadow-[0_0_20px_-4px_rgba(220,38,38,0.55)]'
                        : 'border border-transparent text-[#a1a1aa] hover:bg-[#1a1a21] hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive ? 'text-[#c59b43]' : 'text-[#71717a]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#dc2626] via-[#c59b43] to-[#dc2626]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
  
            {/* Zona 3: 1 acción principal */}
            <div className="flex items-center shrink-0">
              {hasInstallAction ? (
                <PWAInstallButton />
              ) : (
                <button
                  type="button"
                  onClick={() => setHasEntered(false)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#3a3a45] bg-[#16161c] px-4 py-2 text-xs font-semibold text-[#e4e4e7] transition-colors hover:border-[#c59b43] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Flame className="h-4 w-4 shrink-0 text-[#dc2626]" aria-hidden="true" />
                  <span>Dedicatoria</span>
                </button>
              )}
            </div>
          </div>
  
          {/* Barra superior compacta móvil (44px) */}
          <div className="flex h-11 items-center justify-between px-4 md:hidden">
            <button
              type="button"
              onClick={() => setHasEntered(false)}
              className="font-metal text-xl tracking-wider text-white whitespace-nowrap shrink-0"
            >
              Forja de Metal
            </button>
            <div className="flex items-center">
              {hasInstallAction ? (
                <PWAInstallButton compact />
              ) : (
                <button
                  type="button"
                  onClick={() => setHasEntered(false)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#32323c] bg-[#16161c] px-3 py-1.5 text-xs font-semibold text-[#d4d4d8] whitespace-nowrap shrink-0"
                >
                  <Flame className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
                  <span>Dedicatoria</span>
                </button>
              )}
            </div>
          </div>
        </header>
  
        {/* Contenido principal con transición animada entre secciones */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-5 sm:px-6 md:pb-12 md:pt-8">
          <div key={activeTab} className="forge-section-enter relative">
            <div
              aria-hidden="true"
              className="forge-ember-sweep pointer-events-none mx-auto mb-5 h-[2px] w-full max-w-lg rounded-full bg-gradient-to-r from-transparent via-[#dc2626] to-transparent"
            />
            {activeTab === 'games' && <GamesSection />}
            {activeTab === 'movies' && <MoviesSection />}
            {activeTab === 'guitar' && <GuitarSection />}
          </div>
        </main>
  
        {/* Pie de página con dedicatoria */}
        <footer className="border-t border-[#1e1e24] bg-[#0b0b0e] px-4 pb-20 pt-8 text-center md:pb-8">
          <div className="mx-auto max-w-3xl space-y-3">
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#c59b43]">
              <Flame className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
              <span>{GIFT_CONFIG.mensajeBienvenida}</span>
            </div>
            <p className="text-xs leading-relaxed text-[#a1a1aa]">
              {GIFT_CONFIG.dedicatoriaPie}
            </p>
            <div>
              <button
                type="button"
                onClick={() => setHasEntered(false)}
                className="inline-flex min-h-[44px] items-center justify-center px-3 text-xs font-medium text-[#d4d4d8] underline decoration-[#52525b] underline-offset-4 hover:text-white hover:decoration-[#dc2626]"
              >
                Volver a la pantalla de bienvenida
              </button>
            </div>
          </div>
        </footer>
  
        {/* Barra de navegación inferior fija en móvil con diseño forjado */}
        <nav
          aria-label="Navegación móvil"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#2d2d37] bg-gradient-to-t from-[#09090b] to-[#131318]/95 shadow-[0_-8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md pb-safe md:hidden"
        >
          <div className="grid h-14 grid-cols-3 items-center">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-95 ${
                    isActive ? 'text-white' : 'text-[#a1a1aa] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-4 right-4 top-0 h-[2px] rounded-b-full bg-gradient-to-r from-[#dc2626] via-[#c59b43] to-[#dc2626] shadow-[0_2px_10px_rgba(220,38,38,0.85)]"
                    />
                  )}
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isActive ? 'scale-110 text-[#ef4444]' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] leading-none tracking-tight ${
                      isActive ? 'font-semibold text-[#e5b85c]' : 'font-medium'
                    }`}
                  >
                    {item.mobileLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
  
        <OfflineIndicator />
      </div>
      {gateOverlay}
    </>
  );
}
