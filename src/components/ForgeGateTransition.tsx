import { useCallback, useEffect, useRef, type CSSProperties } from 'react';
import { Hammer } from 'lucide-react';

/** Duración total de la secuencia (golpe de martillo + apertura de puertas). */
export const FORGE_GATE_DURATION_MS = 1100;

const SPARK_COLORS = ['#fde68a', '#fbbf24', '#f59e0b', '#fb923c', '#ef4444', '#dc2626'];
const SPARK_COUNT = 30;

interface Spark {
  id: number;
  style: CSSProperties;
}

const SPARKS: Spark[] = Array.from({ length: SPARK_COUNT }, (_, index) => {
  const angle = (index / SPARK_COUNT) * Math.PI * 2 + (index % 3) * 0.19;
  const distance = 95 + ((index * 53) % 185);
  const tx = Math.cos(angle) * distance;
  const ty = Math.sin(angle) * distance * 0.74;
  // Punto medio del arco: sale despedida y luego cae por gravedad.
  const mx = tx * 0.68;
  const my = ty * 0.68 - 28;
  const size = 2 + (index % 4);
  const delay = 125 + (index % 7) * 12;
  const duration = 560 + (index % 5) * 70;

  const style = {
    '--tx': `${tx.toFixed(1)}px`,
    '--ty': `${(ty + 78).toFixed(1)}px`,
    '--mx': `${mx.toFixed(1)}px`,
    '--my': `${my.toFixed(1)}px`,
    '--size': `${size}px`,
    '--spark-color': SPARK_COLORS[index % SPARK_COLORS.length],
    animationDelay: `${delay}ms`,
    animationDuration: `${duration}ms`,
  } as CSSProperties;

  return { id: index, style };
});

interface ForgeGateTransitionProps {
  onComplete: () => void;
}

/**
 * Secuencia de entrada a la Forja: golpe de martillo sobre el yunque,
 * chispas, onda expansiva y apertura de las puertas de hierro.
 */
export function ForgeGateTransition({ onComplete }: ForgeGateTransitionProps) {
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timeoutId = window.setTimeout(finish, FORGE_GATE_DURATION_MS);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        window.clearTimeout(timeoutId);
        finish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [finish]);

  return (
    <div
      className="forge-gate"
      role="status"
      aria-live="polite"
      aria-label="Entrando en la Forja"
      onClick={finish}
    >
      {/* Puertas de hierro que se abren de par en par */}
      <div className="forge-gate__doors" aria-hidden="true">
        <div className="forge-gate__door forge-gate__door--top" />
        <div className="forge-gate__door forge-gate__door--bottom" />
      </div>

      {/* Línea incandescente en la grieta de las puertas */}
      <div className="forge-gate__seam" aria-hidden="true" />

      {/* Destello del impacto y ondas expansivas */}
      <div className="forge-gate__flash" aria-hidden="true" />
      <div className="forge-gate__ring forge-gate__ring--a" aria-hidden="true" />
      <div className="forge-gate__ring forge-gate__ring--b" aria-hidden="true" />

      {/* Chispas despedidas por el martillo */}
      <div className="forge-gate__sparks" aria-hidden="true">
        {SPARKS.map((spark) => (
          <span key={spark.id} className="forge-gate__spark" style={spark.style} />
        ))}
      </div>

      {/* Emblema y texto central */}
      <div className="forge-gate__content">
        <div className="forge-gate__anvil" aria-hidden="true">
          <Hammer className="forge-gate__hammer" strokeWidth={2.25} />
        </div>
        <p className="forge-gate__title font-metal">Entrando en la Forja</p>
        <p className="forge-gate__subtitle">Templando el acero…</p>
      </div>
    </div>
  );
}
