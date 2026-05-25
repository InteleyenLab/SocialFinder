"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SectionHeaderAction {
  label: string;
  href: string;
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: SectionHeaderAction;
  badge?: string;
  gradient?: boolean;
}

export function SectionHeader({ title, subtitle, action, badge, gradient = false }: SectionHeaderProps) {
  return (
    <div className="flex items-start sm:items-center justify-between gap-4 mb-4 sm:mb-6">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h2
            className={`text-lg sm:text-xl md:text-2xl font-bold leading-tight ${
              gradient ? "gradient-text" : "text-foreground"
            }`}
          >
            {title}
          </h2>
          {badge && (
            <Badge variant="secondary" className="text-[10px] shrink-0">
              {badge}
            </Badge>
          )}
        </div>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">{subtitle}</p>
        )}
      </div>
      {action && (
        <Link href={action.href} className="shrink-0">
          <Button variant="ghost" size="sm" className="text-sm gap-1 text-sf-blue hover:text-sf-blue/80">
            {action.label}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </Link>
      )}
    </div>
  );
}
