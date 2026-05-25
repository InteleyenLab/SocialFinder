"use client";

import { Shield, ShieldCheck, ShieldAlert } from "lucide-react";

interface TrustScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export type TrustLevel = "alto" | "medio" | "basico";

export function getTrustLevel(score: number): TrustLevel {
  if (score >= 85) return "alto";
  if (score >= 70) return "medio";
  return "basico";
}

export function getTrustColor(score: number): string {
  if (score >= 85) return "#10B981"; // green
  if (score >= 70) return "#F59E0B"; // gold
  return "#F97316"; // orange
}

export function getTrustColorClass(score: number): { text: string; bg: string; stroke: string } {
  if (score >= 85) {
    return { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10", stroke: "text-emerald-500" };
  }
  if (score >= 70) {
    return { text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", stroke: "text-amber-500" };
  }
  return { text: "text-orange-600 dark:text-orange-400", bg: "bg-orange-500/10", stroke: "text-orange-500" };
}

export function getTrustLabel(score: number): string {
  const level = getTrustLevel(score);
  switch (level) {
    case "alto": return "Alto";
    case "medio": return "Medio";
    case "basico": return "Básico";
  }
}

function ShieldIcon({ score, className }: { score: number; className: string }) {
  if (score >= 85) return <ShieldCheck className={className} />;
  if (score >= 70) return <Shield className={className} />;
  return <ShieldAlert className={className} />;
}

function CircularProgress({ score, size }: { score: number; size: number }) {
  const strokeWidth = size >= 60 ? 4 : 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = getTrustColor(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted/30"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-bold text-sm" style={{ color }}>{score}%</span>
      </div>
    </div>
  );
}

export function TrustScore({ score, size = "md", showLabel = false }: TrustScoreProps) {
  const colors = getTrustColorClass(score);
  const label = getTrustLabel(score);

  // Large: circular progress indicator
  if (size === "lg") {
    return (
      <div className="flex items-center gap-3">
        <CircularProgress score={score} size={64} />
        {showLabel && (
          <div className="flex flex-col">
            <span className={`text-sm font-semibold ${colors.text}`}>{score}% Confianza</span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        )}
      </div>
    );
  }

  // Small / Medium: inline badge
  const sizeClass =
    size === "sm"
      ? "text-xs px-1.5 py-0.5 gap-0.5"
      : "text-sm px-2.5 py-1 gap-1";

  const iconSize =
    size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5";

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${colors.text} ${colors.bg} ${sizeClass}`}
    >
      <ShieldIcon score={score} className={`${iconSize} ${colors.stroke}`} />
      <span>{score}%</span>
      {showLabel && <span className="opacity-70">· {label}</span>}
    </span>
  );
}
