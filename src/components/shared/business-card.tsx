"use client";

import Link from "next/link";
import { Star, Heart, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import { TrustScore } from "@/components/shared/trust-score";
import { CofreBadge } from "@/components/shared/cofre-badge";
import type { Business } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";

interface BusinessCardProps {
  business: Business;
  compact?: boolean;
}

function getGradientFromName(name: string): string {
  const colors = [
    "from-blue-500/20 via-violet-500/20 to-teal-500/20",
    "from-emerald-500/20 via-cyan-500/20 to-blue-500/20",
    "from-amber-500/20 via-orange-500/20 to-rose-500/20",
    "from-violet-500/20 via-fuchsia-500/20 to-pink-500/20",
    "from-teal-500/20 via-green-500/20 to-emerald-500/20",
    "from-rose-500/20 via-pink-500/20 to-fuchsia-500/20",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function getPlanBadge(plan: Business["plan"]) {
  if (plan === "empresarial") {
    return (
      <Badge className="gold-gradient text-white border-0 text-[10px] font-bold px-1.5 py-0">
        ⭐ Empresarial
      </Badge>
    );
  }
  if (plan === "pro") {
    return (
      <Badge className="tech-gradient text-white border-0 text-[10px] font-bold px-1.5 py-0">
        Pro
      </Badge>
    );
  }
  return null;
}

export function BusinessCard({ business, compact = false }: BusinessCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useAppStore();
  const fav = isFavorite(business.id);
  const categoryLabel = CATEGORIES.find((c) => c.value === business.category)?.label ?? business.category;

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 hover:-translate-y-1 hover:scale-[1.01]">
      {/* Cover Image */}
      <div className={`relative h-36 sm:h-44 overflow-hidden ${business.coverImage ? '' : 'bg-gradient-to-br ' + getGradientFromName(business.name)}`}>
        {business.coverImage ? (
          <img
            src={business.coverImage}
            alt={business.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl sm:text-6xl font-black text-white/20 select-none">
              {business.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Badges overlay top-left */}
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {business.verified && (
            <Badge
              variant="secondary"
              className="bg-blue-500/90 text-white text-[10px] gap-0.5 shadow-sm backdrop-blur-sm border-0"
            >
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verificado
            </Badge>
          )}
          {business.cofreStatus === 'active' && (
            <CofreBadge size="sm" status="active" />
          )}
          {business.cofreStatus === 'requested' && (
            <CofreBadge size="sm" status="requested" />
          )}
        </div>

        {/* Favorite button top-right */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 backdrop-blur-sm"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (fav) {
              removeFavorite(business.id);
            } else {
              addFavorite(business.id);
            }
          }}
          aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              fav ? "fill-red-500 text-red-500" : "text-gray-500 dark:text-gray-400 hover:text-red-400"
            }`}
          />
        </Button>

        {/* Plan badge bottom-right */}
        {business.plan !== "gratis" && (
          <div className="absolute bottom-2 right-2">
            {getPlanBadge(business.plan)}
          </div>
        )}
      </div>

      <CardContent className="p-3 sm:p-4">
        <Link href={`/negocio/${business.slug}`} className="block group/link">
          <h3 className="font-semibold text-sm sm:text-base leading-tight mb-1 group-hover/link:text-sf-blue transition-smooth line-clamp-1">
            {business.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-2">
          {business.shortDescription}
        </p>

        {!compact && (
          <>
            {/* Location */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{business.neighborhood}, {business.city}</span>
            </div>

            {/* Category badge */}
            <div className="mb-2">
              <Badge variant="outline" className="text-[10px] h-5">
                {categoryLabel}
              </Badge>
            </div>

            {/* Bottom row: trust + rating + CTA */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <TrustScore score={business.trustScore} size="sm" />
                <div className="flex items-center gap-0.5 shrink-0">
                  <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                  <span className="text-xs font-medium">{business.rating}</span>
                  <span className="text-[10px] text-muted-foreground">({business.reviewCount})</span>
                </div>
              </div>
              <Link href={`/negocio/${business.slug}`} className="shrink-0">
                <Button variant="outline" size="sm" className="h-7 text-xs">
                  Ver
                </Button>
              </Link>
            </div>
          </>
        )}

        {compact && (
          <div className="flex items-center gap-2">
            <TrustScore score={business.trustScore} size="sm" />
            <div className="flex items-center gap-0.5">
              <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
              <span className="text-xs font-medium">{business.rating}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
