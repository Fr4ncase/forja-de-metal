import { useMemo, useState } from 'react';
import { ChevronRight, Clock, Disc3, Gamepad2, Search, Skull, X } from 'lucide-react';
import { FORGE_ASSETS } from '../config/gift';
import { GAMES_CATALOG, type GameCategory, type GameEntry } from '../data/games';
import { DetailModal } from './DetailModal';
import { ForgeImage } from './ForgeImage';

type FilterOption = 'Todos' | GameCategory;

const FILTER_OPTIONS: FilterOption[] = ['Todos', 'Souls-like', 'Terror', 'Zelda'];

const CATEGORY_CARDS: {
  category: GameCategory;
  title: string;
  caption: string;
  image: string;
}[] = [
  {
    category: 'Souls-like',
    title: 'Hogueras y acero',
    caption: 'Combate implacable y mundos oscuros',
    image: FORGE_ASSETS.soulsCover,
  },
  {
    category: 'Terror',
    title: 'Pasillos sin salida',
    caption: 'Survival horror y tensión constante',
    image: FORGE_ASSETS.terrorCover,
  },
  {
    category: 'Zelda',
    title: 'Leyendas de Hyrule',
    caption: 'Ruinas antiguas y aventura épica',
    image: FORGE_ASSETS.zeldaCover,
  },
];

export function GamesSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGame, setActiveGame] = useState<GameEntry | null>(null);

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return GAMES_CATALOG.filter((game) => {
      const matchesCategory =
        selectedCategory === 'Todos' || game.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        game.title.toLowerCase().includes(query) ||
        game.subgenre.toLowerCase().includes(query) ||
        game.description.toLowerCase().includes(query) ||
        game.category.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section aria-labelledby="games-heading" className="space-y-8">
      {/* Encabezado de sección */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="games-heading"
            className="font-metal text-3xl tracking-wider text-white sm:text-4xl [text-wrap:balance]"
          >
            Cámara de Videojuegos
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#a1a1aa]">
            Desafíos Souls-like, pesadillas de supervivencia y las entregas más oscuras y épicas de Zelda. Pulsa cualquier tarjeta para abrir su ficha completa.
          </p>
        </div>
        <div className="font-tab text-xs text-[#a1a1aa] whitespace-nowrap">
          Mostrando {filteredGames.length} de {GAMES_CATALOG.length} títulos
        </div>
      </div>

      {/* Trío visual de categorías (selector rápido) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CATEGORY_CARDS.map((card) => {
          const isActive = selectedCategory === card.category;
          return (
            <button
              key={card.category}
              type="button"
              onClick={() =>
                setSelectedCategory(isActive ? 'Todos' : card.category)
              }
              className={`forge-card group relative overflow-hidden rounded-xl text-left ${
                isActive ? 'border-[#dc2626] ring-1 ring-[#dc2626]/60' : ''
              }`}
            >
              <div className="relative h-32 w-full overflow-hidden">
                <ForgeImage
                  src={card.image}
                  alt={card.title}
                  fallbackTitle={card.category}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0d0d11] via-[#0d0d11]/60 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="text-xs font-medium text-[#c59b43]">
                    {card.category}
                  </div>
                  <div className="font-metal text-xl tracking-wide text-white">
                    {card.title}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controles: Filtros + Buscador */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filtrar juegos por categoría"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#dc2626] bg-[#b91c1c] text-white'
                    : 'border-[#2d2d35] bg-[#16161b] text-[#d4d4d8] hover:border-[#52525b] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a1a1aa]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar juego o subgénero..."
            aria-label="Buscar videojuegos"
            className="min-h-[44px] w-full rounded-lg border border-[#2d2d35] bg-[#141418] py-2 pl-10 pr-10 text-sm text-white placeholder-[#71717a] focus:border-[#dc2626] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-[#a1a1aa] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Grid de tarjetas */}
      {filteredGames.length === 0 ? (
        <div className="forge-card rounded-xl p-10 text-center">
          <p className="text-base font-medium text-[#d4d4d8]">
            No hay juegos que coincidan con «{searchQuery}» en esta categoría.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Todos');
              setSearchQuery('');
            }}
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#3a3a45] bg-[#1f1f26] px-4 py-2 text-sm font-semibold text-white hover:border-[#dc2626]"
          >
            Mostrar todos los juegos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => (
            <article
              key={game.id}
              role="button"
              tabIndex={0}
              onClick={() => setActiveGame(game)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveGame(game);
                }
              }}
              aria-label={`Ver detalles de ${game.title}`}
              className="forge-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43]"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden bg-[#0c0c0f]">
                  <ForgeImage
                    src={game.coverImage}
                    alt={`Portada de ${game.title}`}
                    fallbackTitle={game.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#16161b] via-transparent to-black/20"
                    aria-hidden="true"
                  />
                </div>

                <div className="px-5 pt-4">
                  {/* Metadatos limpios sin pills */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#a1a1aa]">
                    <span className="font-tab text-[#c59b43]">{game.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#d4d4d8]">
                      {game.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{game.subgenre}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#f87171]">
                    {game.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {game.description}
                  </p>
                </div>
              </div>

              {/* Calaveras de dificultad / nivel de miedo + enlace de detalle */}
              <div className="mx-5 mb-5 mt-5 space-y-3 border-t border-[#24242c] pt-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#d4d4d8]">
                    {game.metricLabel}
                  </span>
                  <div
                    className="flex items-center gap-1.5"
                    aria-label={`${game.metricLabel}: ${game.skulls} de 5 calaveras`}
                  >
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <Skull
                          key={level}
                          className={`h-4 w-4 ${
                            level <= game.skulls
                              ? 'text-[#dc2626]'
                              : 'text-[#32323c]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-tab ml-1 text-xs font-semibold text-[#e4e4e7]">
                      {game.skulls}/5
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1 text-xs font-semibold text-[#c59b43] transition-transform duration-200 group-hover:translate-x-0.5">
                  <span>Ver detalles</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal con ficha ampliada del juego */}
      <DetailModal
        isOpen={!!activeGame}
        onClose={() => setActiveGame(null)}
        title={activeGame?.title ?? ''}
        subtitleLine={
          activeGame
            ? `${activeGame.year} · ${activeGame.category} · ${activeGame.subgenre}`
            : ''
        }
        coverImage={activeGame?.coverImage ?? ''}
        coverAlt={activeGame ? `Portada de ${activeGame.title}` : ''}
      >
        {activeGame && (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-[#d4d4d8] sm:text-base">
              {activeGame.details.extendedDescription}
            </p>

            {/* Datos clave */}
            <div className="grid grid-cols-1 gap-4 border-y border-[#24242c] py-4 sm:grid-cols-2">
              <div>
                <div className="text-xs text-[#a1a1aa]">Estudio</div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  {activeGame.details.developer}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Clock className="h-3.5 w-3.5 text-[#c59b43]" aria-hidden="true" />
                  <span>Duración estimada</span>
                </div>
                <div className="font-tab mt-0.5 text-sm font-semibold text-white">
                  {activeGame.details.duration}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Gamepad2 className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
                  <span>Plataformas</span>
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#e4e4e7]">
                  {activeGame.details.platforms}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Disc3 className="h-3.5 w-3.5 text-[#c59b43]" aria-hidden="true" />
                  <span>Maridaje metalero</span>
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#e4e4e7]">
                  {activeGame.details.metalPairing}
                </div>
              </div>
            </div>

            {/* Claves del juego */}
            <div>
              <h4 className="text-sm font-semibold text-white">
                Por qué merece un hueco en tu biblioteca
              </h4>
              <ol className="mt-3 space-y-2 text-sm text-[#d4d4d8]">
                {activeGame.details.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-tab mt-0.5 text-xs font-semibold text-[#c59b43]">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Valoración */}
            <div className="flex items-center justify-between rounded-xl bg-[#18181f] px-4 py-3">
              <span className="text-xs font-semibold text-[#d4d4d8]">
                {activeGame.metricLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((level) => (
                  <Skull
                    key={level}
                    className={`h-4 w-4 ${
                      level <= activeGame.skulls
                        ? 'text-[#dc2626]'
                        : 'text-[#32323c]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="font-tab ml-1 text-xs font-semibold text-white">
                  {activeGame.skulls}/5
                </span>
              </div>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
