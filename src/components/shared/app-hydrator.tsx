"use client";

import { useEffect } from "react";
import { useAppStore } from "@/stores/app-store";

export function AppHydrator({ children }: { children: React.ReactNode }) {
  const hydrate = useAppStore((s) => s.hydrate);
  const hydrated = useAppStore((s) => s.hydrated);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-[3px] border-sf-blue border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Cargando SOCIAL FINDER...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
