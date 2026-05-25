"use client";

import { useState, useCallback } from "react";
import { Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "sf_demo_notice_dismissed";
const DEFAULT_MESSAGE =
  "Piloto MVP · Precios referenciales · Durante esta etapa no se realizan cobros";

function getInitialDismissed(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
}

interface DemoNoticeProps {
  variant?: "inline" | "banner" | "fixed";
  message?: string;
}

export function DemoNotice({ variant = "inline", message = DEFAULT_MESSAGE }: DemoNoticeProps) {
  const [dismissed, setDismissed] = useState(getInitialDismissed);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, "true");
    }
  }, []);

  if (dismissed) return null;

  const baseClasses =
    "flex items-center gap-2 bg-gradient-to-r from-sf-violet/5 via-sf-blue/5 to-sf-teal/5 border border-sf-violet/10";

  if (variant === "fixed") {
    return (
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 ${baseClasses} px-4 py-3`}
      >
        <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <p className="text-xs flex-1 text-muted-foreground">{message}</p>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0 text-muted-foreground/50 hover:text-muted-foreground hover:bg-sf-violet/5"
          onClick={handleDismiss}
          aria-label="Cerrar aviso"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  if (variant === "banner") {
    return (
      <div className={`${baseClasses} px-4 py-2.5 rounded-lg`}>
        <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <p className="text-xs flex-1 text-muted-foreground">{message}</p>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0 text-muted-foreground/50 hover:text-muted-foreground hover:bg-sf-violet/5"
          onClick={handleDismiss}
          aria-label="Cerrar aviso"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  // Inline (default)
  return (
    <div className={`${baseClasses} px-3 py-2 rounded-md`}>
      <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
      <p className="text-[11px] flex-1 leading-relaxed text-muted-foreground">{message}</p>
      <Button
        variant="ghost"
        size="icon"
        className="h-5 w-5 shrink-0 text-muted-foreground/50 hover:text-muted-foreground hover:bg-sf-violet/5"
        onClick={handleDismiss}
        aria-label="Cerrar aviso"
      >
        <X className="h-2.5 w-2.5" />
      </Button>
    </div>
  );
}
