import { useEffect, useState } from 'react';

/**
 * Persiste estado local en localStorage de forma segura (ej. canciones aprendidas).
 */
export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [key, state]);

  return [state, setState] as const;
}
