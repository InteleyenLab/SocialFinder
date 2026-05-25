"use client";

import Link from "next/link";
import { Shield } from "lucide-react";
import type { CofreStatus } from "@/lib/types";

interface CofreBadgeProps {
  size?: "sm" | "md";
  status?: CofreStatus;
  clickable?: boolean;
}

export function CofreBadge({ size = "md", status = "active", clickable = false }: CofreBadgeProps) {
  const sizeClass =
    size === "sm"
      ? "text-[10px] px-1.5 py-0.5 gap-0.5"
      : "text-xs px-2 py-1 gap-1";

  const iconSize = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  if (status === "none") return null;

  // Active: solid teal badge
  if (status === "active") {
    const badge = (
      <span
        className={`inline-flex items-center rounded-full font-semibold cofre-badge text-white ${sizeClass} ${
          clickable ? "cursor-pointer hover:opacity-90" : ""
        }`}
        style={{ backgroundColor: "#0F766E" }}
      >
        <Shield className={iconSize} />
        COFRE Activo
      </span>
    );

    if (clickable) {
      return (
        <Link href="/cofre" className="inline-block">
          {badge}
        </Link>
      );
    }

    return badge;
  }

  // Requested: outlined teal badge
  const badge = (
    <span
      className={`inline-flex items-center rounded-full font-semibold border-2 border-teal-600 text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30 ${sizeClass} ${
        clickable ? "cursor-pointer hover:opacity-90" : ""
      }`}
    >
      <Shield className={iconSize} />
      COFRE Solicitado
    </span>
  );

  if (clickable) {
    return (
      <Link href="/cofre" className="inline-block">
        {badge}
      </Link>
    );
  }

  return badge;
}
