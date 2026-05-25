'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function DemoError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to the console for debugging
    console.error('[Demo Page Error]', error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-center max-w-md">
        <AlertTriangle className="h-12 w-12 text-amber-500" />
        <h2 className="text-xl font-bold">Algo salió mal</h2>
        <p className="text-muted-foreground text-sm">
          La guía de demo encontró un error. Esto puede deberse a un problema con las animaciones o el estado de la página.
        </p>
        <p className="text-xs text-muted-foreground/70 font-mono bg-muted px-3 py-1.5 rounded">
          {error.message || 'Error desconocido'}
        </p>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
          >
            Recargar página
          </Button>
          <Button onClick={reset}>
            Reintentar
          </Button>
        </div>
      </div>
    </div>
  );
}
