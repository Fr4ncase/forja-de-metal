import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Clock,
  Clapperboard,
  Dices,
  Disc3,
  Flame,
  Skull,
  Users,
  X,
} from 'lucide-react';
import { MOVIES_CATALOG, type MovieCategory, type MovieEntry } from '../data/movies';
import { DetailModal } from './DetailModal';
import { ForgeImage } from './ForgeImage';

type MovieFilter = 'Todas' | MovieCategory;

const MOVIE_FILTERS: MovieFilter[] = [
  'Todas',
  'Terror',
  'Acción',
  'Terror + Acción',
];

function RatingTrack({
  label,
  value,
  icon: Icon,
  activeColor,
}: {
  label: string;
  value: number;
  icon: typeof Flame;
  activeColor: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-[#a1a1aa]">{label}</span>
      <div
        className="flex items-center gap-1.5"
        aria-label={`${label}: ${value} de 5`}
      >
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((step) => (
            <Icon
              key={step}
              className={`h-3.5 w-3.5 ${
                step <= value ? activeColor : 'text-[#32323c]'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
        <span className="font-tab w-6 text-right text-xs font-semibold text-[#d4d4d8]">
          {value}/5
        </span>
      </div>
    </div>
  );
}

export function MoviesSection() {
  const [selectedFilter, setSelectedFilter] = useState<MovieFilter>('Todas');
  const [randomPick, setRandomPick] = useState<MovieEntry | null>(null);
  const [activeMovie, setActiveMovie] = useState<MovieEntry | null>(null);

  const filteredMovies = useMemo(() => {
    if (selectedFilter === 'Todas') return MOVIES_CATALOG;
    return MOVIES_CATALOG.filter((movie) => movie.category === selectedFilter);
  }, [selectedFilter]);

  const pickRandomMovie = () => {
    const pool = filteredMovies.length > 0 ? filteredMovies : MOVIES_CATALOG;
    if (pool.length === 1) {
      setRandomPick(pool[0]);
      return;
    }
    const candidates = randomPick
      ? pool.filter((m) => m.id !== randomPick.id)
      : pool;
    const chosen =
      candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
    setRandomPick(chosen);
  };

  return (
    <section aria-labelledby="movies-heading" className="space-y-8">
      {/* Encabezado */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="movies-heading"
            className="font-metal text-3xl tracking-wider text-white sm:text-4xl [text-wrap:balance]"
          >
            Cartelera Nocturna
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#a1a1aa]">
            Clásicos de terror visceral, acción sin freno y cruces explosivos entre ambos mundos. Pulsa cualquier película para abrir su ficha completa.
          </p>
        </div>

        <button
          type="button"
          onClick={pickRandomMovie}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#dc2626] bg-[#b91c1c] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43] whitespace-nowrap shrink-0"
        >
          <Dices className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Película al azar</span>
        </button>
      </div>

      {/* Destacado de "Película al azar" */}
      {randomPick && (
        <div
          className="forge-card relative overflow-hidden rounded-xl border-[#c59b43]/60 bg-gradient-to-br from-[#1d1416] via-[#15151a] to-[#111115]"
          role="region"
          aria-label="Película elegida al azar para esta noche"
        >
          <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
            <div className="relative h-44 md:col-span-4 md:h-auto">
              <ForgeImage
                src={randomPick.coverImage}
                alt={`Portada de ${randomPick.title}`}
                fallbackTitle={randomPick.title}
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#15151a] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#15151a]"
                aria-hidden="true"
              />
            </div>

            <div className="p-6 md:col-span-8">
              <div className="flex items-start justify-between gap-4">
                <div className="text-xs font-semibold text-[#c59b43]">
                  Elección de la fragua para esta noche
                </div>
                <button
                  type="button"
                  onClick={() => setRandomPick(null)}
                  aria-label="Cerrar recomendación al azar"
                  className="flex min-h-[44px] min-w-[44px] -mr-2 -mt-2 items-center justify-center rounded-lg text-[#a1a1aa] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#a1a1aa]">
                <span className="font-tab text-[#e4e4e7]">{randomPick.year}</span>
                <span aria-hidden="true">·</span>
                <span>{randomPick.category}</span>
                <span aria-hidden="true">·</span>
                <span>{randomPick.subgenre}</span>
              </div>

              <h3 className="mt-2 font-metal text-2xl tracking-wide text-white sm:text-3xl">
                {randomPick.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#d4d4d8]">
                {randomPick.synopsis}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2a33] pt-4">
                <div className="flex flex-wrap gap-6">
                  <RatingTrack
                    label="Adrenalina"
                    value={randomPick.adrenaline}
                    icon={Flame}
                    activeColor="text-[#c59b43]"
                  />
                  <RatingTrack
                    label="Nivel de miedo"
                    value={randomPick.fear}
                    icon={Skull}
                    activeColor="text-[#dc2626]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveMovie(randomPick)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#c59b43]/60 bg-[#1a1a21] px-4 py-2 text-xs font-semibold text-[#e5b85c] hover:bg-[#24242d] whitespace-nowrap shrink-0"
                  >
                    <span>Ver detalles</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={pickRandomMovie}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#3a3a45] bg-[#1e1e24] px-4 py-2 text-xs font-semibold text-white hover:border-[#dc2626] whitespace-nowrap shrink-0"
                  >
                    <Dices className="h-4 w-4 text-[#c59b43]" aria-hidden="true" />
                    <span>Elegir otra</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filtros de categoría */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filtrar películas por género"
        >
          {MOVIE_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(filter)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#dc2626] bg-[#b91c1c] text-white'
                    : 'border-[#2d2d35] bg-[#16161b] text-[#d4d4d8] hover:border-[#52525b] hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <span className="font-tab text-xs text-[#a1a1aa]">
          {filteredMovies.length} películas disponibles
        </span>
      </div>

      {/* Tarjetas de películas */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredMovies.map((movie) => (
          <article
            key={movie.id}
            role="button"
            tabIndex={0}
            onClick={() => setActiveMovie(movie)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveMovie(movie);
              }
            }}
            aria-label={`Ver detalles de ${movie.title}`}
            className="forge-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c59b43]"
          >
            <div>
              <div className="relative h-40 w-full overflow-hidden bg-[#0c0c0f]">
                <ForgeImage
                  src={movie.coverImage}
                  alt={`Portada de ${movie.title}`}
                  fallbackTitle={movie.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#16161b] via-transparent to-black/20"
                  aria-hidden="true"
                />
              </div>

              <div className="px-5 pt-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#a1a1aa]">
                  <span className="font-tab text-[#c59b43]">{movie.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#d4d4d8]">
                    {movie.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{movie.subgenre}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#f87171]">
                  {movie.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                  {movie.synopsis}
                </p>
              </div>
            </div>

            <div className="mx-5 mb-5 mt-5 space-y-2 border-t border-[#24242c] pt-3.5">
              <RatingTrack
                label="Adrenalina"
                value={movie.adrenaline}
                icon={Flame}
                activeColor="text-[#c59b43]"
              />
              <RatingTrack
                label="Nivel de miedo"
                value={movie.fear}
                icon={Skull}
                activeColor="text-[#dc2626]"
              />
              <div className="flex items-center justify-end gap-1 pt-1 text-xs font-semibold text-[#c59b43] transition-transform duration-200 group-hover:translate-x-0.5">
                <span>Ver detalles</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal con ficha ampliada de la película */}
      <DetailModal
        isOpen={!!activeMovie}
        onClose={() => setActiveMovie(null)}
        title={activeMovie?.title ?? ''}
        subtitleLine={
          activeMovie
            ? `${activeMovie.year} · ${activeMovie.category} · ${activeMovie.subgenre}`
            : ''
        }
        coverImage={activeMovie?.coverImage ?? ''}
        coverAlt={activeMovie ? `Portada de ${activeMovie.title}` : ''}
      >
        {activeMovie && (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-[#d4d4d8] sm:text-base">
              {activeMovie.details.extendedSynopsis}
            </p>

            {/* Ficha técnica */}
            <div className="grid grid-cols-1 gap-4 border-y border-[#24242c] py-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Clapperboard className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
                  <span>Dirección</span>
                </div>
                <div className="mt-0.5 text-sm font-semibold text-white">
                  {activeMovie.details.director}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Clock className="h-3.5 w-3.5 text-[#c59b43]" aria-hidden="true" />
                  <span>Duración</span>
                </div>
                <div className="font-tab mt-0.5 text-sm font-semibold text-white">
                  {activeMovie.details.runtime}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Users className="h-3.5 w-3.5 text-[#c59b43]" aria-hidden="true" />
                  <span>Reparto principal</span>
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#e4e4e7]">
                  {activeMovie.details.cast}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#a1a1aa]">
                  <Disc3 className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
                  <span>Vibra sonora</span>
                </div>
                <div className="mt-0.5 text-sm font-medium text-[#e4e4e7]">
                  {activeMovie.details.metalPairing}
                </div>
              </div>
            </div>

            {/* Por qué verla */}
            <div>
              <h4 className="text-sm font-semibold text-white">
                Por qué verla esta noche
              </h4>
              <ol className="mt-3 space-y-2 text-sm text-[#d4d4d8]">
                {activeMovie.details.whyWatch.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-tab mt-0.5 text-xs font-semibold text-[#c59b43]">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Medidores */}
            <div className="space-y-2.5 rounded-xl bg-[#18181f] px-4 py-3.5">
              <RatingTrack
                label="Adrenalina"
                value={activeMovie.adrenaline}
                icon={Flame}
                activeColor="text-[#c59b43]"
              />
              <RatingTrack
                label="Nivel de miedo"
                value={activeMovie.fear}
                icon={Skull}
                activeColor="text-[#dc2626]"
              />
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}
