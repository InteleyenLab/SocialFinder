"use client";

import Link from "next/link";
import { Star, Shield, ShieldCheck, Heart, MapPin, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";
import type { Business } from "@/lib/types";

interface BusinessCardProps {
  business: Business;
  compact?: boolean;
}

export function BusinessCard({ business, compact = false }: BusinessCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useAppStore();
  const fav = isFavorite(business.id);

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50">
      {/* Image Placeholder */}
      <div className="relative h-40 bg-gradient-to-br from-sf-blue/10 via-sf-violet/10 to-sf-green/10 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-sf-blue/20">{business.name.charAt(0)}</span>
        </div>
        {/* Badges overlay */}
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {business.verified && (
            <Badge variant="secondary" className="bg-white/90 dark:bg-black/70 text-xs gap-1 shadow-sm">
              <ShieldCheck className="h-3 w-3 text-sf-blue" /> Verificado
            </Badge>
          )}
          {business.hasCOFRE && (
            <Badge variant="secondary" className="bg-sf-teal/90 text-white text-xs gap-1 shadow-sm">
              <Shield className="h-3 w-3" /> COFRE
            </Badge>
          )}
        </div>
        {/* Favorite */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70"
          onClick={(e) => {
            e.preventDefault();
            if (fav) { removeFavorite(business.id); } else { addFavorite(business.id); }
          }}
        >
          <Heart className={`h-4 w-4 ${fav ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
        </Button>
        {/* Plan badge */}
        {business.plan !== 'free' && (
          <div className="absolute bottom-2 right-2">
            <Badge className={
              business.plan === 'premium' 
                ? 'gold-gradient text-white border-0 text-xs' 
                : 'tech-gradient text-white border-0 text-xs'
            }>
              {business.plan === 'premium' ? '⭐ Premium' : 'Pro'}
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <Link href={`/negocio/${business.slug}`} className="block">
          <h3 className="font-semibold text-base leading-tight mb-1 group-hover:text-sf-blue transition-smooth line-clamp-1">
            {business.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
          {business.shortDescription}
        </p>

        {!compact && (
          <>
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {business.neighborhood}, {business.city}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrustScore score={business.trustScore} size="sm" />
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                  <span className="text-xs font-medium">{business.rating}</span>
                  <span className="text-xs text-muted-foreground">({business.reviewCount})</span>
                </div>
              </div>
              <Link href={`/negocio/${business.slug}`}>
                <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                  <MessageCircle className="h-3 w-3" /> Ver
                </Button>
              </Link>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export function TrustScore({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const color = score >= 85 ? 'text-sf-green' : score >= 70 ? 'text-sf-gold' : 'text-orange-500';
  const bgColor = score >= 85 ? 'bg-sf-green/10' : score >= 70 ? 'bg-sf-gold/10' : 'bg-orange-500/10';
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-0.5' : size === 'md' ? 'text-sm px-2.5 py-1' : 'text-base px-3 py-1.5';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${color} ${bgColor} ${sizeClass}`}>
      <ShieldCheck className={size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      {score}%
    </span>
  );
}
