import { useMemo, useState } from 'react';
import {
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Guitar,
  Square,
} from 'lucide-react';
import { FORGE_ASSETS } from '../config/gift';
import {
  FIRST_STEPS,
  GUITAR_TUTORIALS,
  type GuitarLevel,
} from '../data/guitar';
import { useLocalStorageState } from '../hooks/useLocalStorageState';
import { ForgeImage } from './ForgeImage';

type LevelFilter = 'Todos' | GuitarLevel;
const LEVEL_FILTERS: LevelFilter[] = [
  'Todos',
  'Principiante',
  'Intermedio',
  'Avanzado',
];

const LEVEL_RANK: Record<GuitarLevel, number> = {
  Principiante: 1,
  Intermedio: 2,
  Avanzado: 3,
};

export function GuitarSection() {
  const [selectedLevel, setSelectedLevel] = useState<LevelFilter>('Todos');
  const [showFirstSteps, setShowFirstSteps] = useState(true);
  const [playedIds, setPlayedIds] = useLocalStorageState<string[]>(
    'forja_guitar_played',
    []
  );

  const togglePlayed = (id: string) => {
    setPlayedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Ordenar siempre de menor a mayor dificultad
  const tutorials = useMemo(() => {
    const ordered = [...GUITAR_TUTORIALS].sort(
      (a, b) => LEVEL_RANK[a.level] - LEVEL_RANK[b.level]
    );
    if (selectedLevel === 'Todos') return ordered;
    return ordered.filter((t) => t.level === selectedLevel);
  }, [selectedLevel]);

  const completedCount = playedIds.filter((id) =>
    GUITAR_TUTORIALS.some((t) => t.id === id)
  ).length;

  return (
    <section aria-labelledby="guitar-heading" className="space-y-8">
      {/* Banner de sección con progreso */}
      <div className="forge-card overflow-hidden rounded-xl">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative h-48 lg:col-span-5 lg:h-auto">
            <ForgeImage
              src={FORGE_ASSETS.guitarCover}
              alt="Guitarra eléctrica negra apoyada sobre un amplificador de válvulas"
              fallbackTitle="Aprende Guitarra"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#121216]"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col justify-center p-6 lg:col-span-7 lg:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#c59b43]">
              <Guitar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>De cero a thrash metal</span>
              <span aria-hidden="true">·</span>
              <span className="font-tab">
                Dominados: {completedCount}/{GUITAR_TUTORIALS.length} riffs
              </span>
            </div>

            <h2
              id="guitar-heading"
              className="mt-2 font-metal text-3xl tracking-wider text-white sm:text-4xl [text-wrap:balance]"
            >
              Aprende Guitarra Eléctrica
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
              Tutoriales ordenados de menor a mayor dificultad: himnos del heavy metal, riffs de Doom y adaptaciones oscuras de Zelda y Dark Souls.
            </p>

            {/* Barra de progreso simple */}
            <div className="mt-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#24242c]">
                <div
                  className="h-full bg-gradient-to-r from-[#b91c1c] to-[#c59b43] transition-all duration-300"
                  style={{
                    width: `${
                      GUITAR_TUTORIALS.length > 0
                        ? Math.round(
                            (completedCount / GUITAR_TUTORIALS.length) * 100
                          )
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apartado "Primeros pasos" */}
      <div className="forge-card rounded-xl">
        <button
          type="button"
          onClick={() => setShowFirstSteps((prev) => !prev)}
          aria-expanded={showFirstSteps}
          className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <div>
            <h3 className="font-metal text-2xl tracking-wide text-white">
              Primeros pasos en la fragua
            </h3>
            <p className="text-xs text-[#a1a1aa]">
              Afinación estándar, power chords y técnica de palm muting
            </p>
          </div>
          {showFirstSteps ? (
            <ChevronUp className="h-5 w-5 shrink-0 text-[#c59b43]" />
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#a1a1aa]" />
          )}
        </button>

        {showFirstSteps && (
          <div className="grid grid-cols-1 gap-5 border-t border-[#26262f] p-5 lg:grid-cols-3">
            {FIRST_STEPS.map((step, index) => (
              <div
                key={step.id}
                className="flex flex-col justify-between space-y-3 border-b border-[#23232b] pb-4 last:border-b-0 last:pb-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5 lg:last:border-r-0 lg:last:pr-0"
              >
                <div>
                  <div className="font-tab text-xs font-semibold text-[#c59b43]">
                    0{index + 1}. {step.subtitle}
                  </div>
                  <h4 className="mt-1 text-base font-bold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {step.summary}
                  </p>
                </div>

                <pre className="font-tab overflow-x-auto rounded-lg bg-[#0b0b0e] p-3 text-xs leading-relaxed text-[#e4e4e7]">
                  {step.diagram}
                </pre>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filtros de nivel */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filtrar tutoriales por dificultad"
        >
          {LEVEL_FILTERS.map((level) => {
            const active = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLevel(level)}
                className={`min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#dc2626] bg-[#b91c1c] text-white'
                    : 'border-[#2d2d35] bg-[#16161b] text-[#d4d4d8] hover:border-[#52525b] hover:text-white'
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#a1a1aa]">
          Ordenados de menor a mayor dificultad
        </span>
      </div>

      {/* Lista de tutoriales */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {tutorials.map((tutorial, idx) => {
          const isPlayed = playedIds.includes(tutorial.id);
          const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
            tutorial.youtubeQuery
          )}`;

          return (
            <article
              key={tutorial.id}
              className={`forge-card group flex flex-col justify-between overflow-hidden rounded-xl ${
                isPlayed ? 'border-[#c59b43]/55' : ''
              }`}
            >
              <div>
                <div className="relative h-44 w-full overflow-hidden bg-[#0c0c0f]">
                  <ForgeImage
                    src={tutorial.coverImage}
                    alt={`Portada de ${tutorial.song}`}
                    fallbackTitle={tutorial.song}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#16161b] via-transparent to-black/20"
                    aria-hidden="true"
                  />
                </div>

                <div className="px-5 pt-4 sm:px-6 sm:pt-5">
                  {/* Metadatos limpios sin pills */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#a1a1aa]">
                    <span className="font-tab font-semibold text-[#c59b43]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        tutorial.level === 'Principiante'
                          ? 'text-emerald-400'
                          : tutorial.level === 'Intermedio'
                          ? 'text-[#c59b43]'
                          : 'text-[#ef4444]'
                      }`}
                    >
                      {tutorial.level}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{tutorial.tuning}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {tutorial.song}{' '}
                    <span className="font-normal text-[#a1a1aa]">
                      — {tutorial.band}
                    </span>
                  </h3>

                  <p className="mt-1 text-xs text-[#d4d4d8]">
                    {tutorial.title} · Conexión: {tutorial.relatedTo}
                  </p>

                  <p className="mt-2 text-xs text-[#a1a1aa]">
                    Técnicas: {tutorial.techniques.join(' · ')}
                  </p>

                  {/* Explicación paso a paso */}
                  <ol className="mt-4 space-y-1.5 border-t border-[#24242c] pt-3.5 text-sm text-[#d4d4d8]">
                    {tutorial.steps.map((stepText, stepIdx) => (
                      <li key={stepIdx} className="flex items-start gap-2">
                        <span className="font-tab text-xs font-semibold text-[#c59b43] mt-0.5">
                          {stepIdx + 1}.
                        </span>
                        <span className="leading-relaxed">{stepText}</span>
                      </li>
                    ))}
                  </ol>

                  {/* Tablatura simplificada en texto */}
                  <div className="mt-4">
                    <div className="mb-1.5 text-xs font-medium text-[#a1a1aa]">
                      Tablatura del riff principal
                    </div>
                    <pre className="font-tab overflow-x-auto rounded-lg bg-[#0a0a0d] p-3.5 text-xs leading-relaxed text-[#f4f4f5]">
                      {tutorial.tab}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Acciones: Ya lo toco + YouTube Search */}
              <div className="mx-5 mb-5 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#24242c] pt-4 sm:mx-6 sm:mb-6">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isPlayed}
                  onClick={() => togglePlayed(tutorial.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isPlayed
                      ? 'border-[#c59b43] bg-[#c59b43]/15 text-[#e5b85c]'
                      : 'border-[#33333d] bg-[#18181d] text-[#d4d4d8] hover:border-[#c59b43]/60 hover:text-white'
                  }`}
                >
                  {isPlayed ? (
                    <CheckSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>Ya lo toco</span>
                </button>

                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#b91c1c] bg-[#b91c1c]/90 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] whitespace-nowrap shrink-0"
                >
                  <span>Buscar en YouTube</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
