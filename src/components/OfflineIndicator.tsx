import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-center gap-2.5 rounded-xl border border-[#c59b43]/50 bg-[#18181c]/95 px-4 py-2.5 text-xs font-medium text-[#e4e4e7] shadow-xl backdrop-blur-md md:bottom-5 md:left-auto md:right-5 md:mx-0"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-[#c59b43]" aria-hidden="true" />
      <span>Modo sin conexión — Usando datos guardados en caché.</span>
    </div>
  );
}
