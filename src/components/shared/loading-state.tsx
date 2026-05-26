"use client";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative mb-4">
        {/* Outer ring */}
        <div className="w-12 h-12 border-[3px] border-muted rounded-full animate-spin border-t-sf-blue" />
        {/* Inner dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-sf-blue rounded-full animate-pulse" />
        </div>
      </div>
      <p className="text-sm text-muted-foreground font-medium">
        {message ?? "Cargando..."}
      </p>
      <p className="text-[10px] text-muted-foreground/60 mt-1">SOCIAL FINDER</p>
    </div>
  );
}
