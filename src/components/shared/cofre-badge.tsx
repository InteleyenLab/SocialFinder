"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

interface CofreBadgeProps {
  size?: "sm" | "md";
  active?: boolean;
  clickable?: boolean;
}

export function CofreBadge({ size = "md", active = true, clickable = false }: CofreBadgeProps) {
  const sizeClass =
    size === "sm"
      ? "text-[10px] px-1.5 py-0.5 gap-0.5"
      : "text-xs px-2 py-1 gap-1";

  const iconSize = size === "sm" ? "h-2.5 w-2.5" : "h-3 w-3";

  const badge = (
    <span
      className={`inline-flex items-center rounded-full font-semibold cofre-badge text-white ${sizeClass} ${
        clickable ? "cursor-pointer hover:opacity-90" : ""
      }`}
      style={{ backgroundColor: "#0F766E" }}
    >
      <Shield className={iconSize} />
      {active ? "COFRE Activo" : "COFRE"}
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
