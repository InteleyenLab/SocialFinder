'use client';

import { useState, useMemo, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, SlidersHorizontal, X, Shield, BadgeCheck,
  Star, MessageCircle, Heart, ArrowRight, SearchX, Crown,
  Sparkles, Clock, Truck, Store, CreditCard, ChevronDown,
  Filter, RotateCcw
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Drawer, DrawerContent, DrawerHeader, DrawerTitle,
  DrawerTrigger, DrawerFooter, DrawerClose,
} from '@/components/ui/drawer';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { TrustScore } from '@/components/shared/trust-score';
import { CofreBadge } from '@/components/shared/cofre-badge';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES } from '@/data/mock-data';
import { CATEGORIES } from '@/lib/types';
import type { Business, PlanType } from '@/lib/types';
import { getWhatsAppLink, cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

/* ═══════════════════════════════════════════════════════════
   Constants
   ═══════════════════════════════════════════════════════════ */

const CITIES = [...new Set(BUSINESSES.map(b => b.city))].sort();

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'trust', label: 'Confianza' },
  { value: 'rating', label: 'Rating' },
  { value: 'recent', label: 'Recientes' },
] as const;

type SortOption = typeof SORT_OPTIONS[number]['value'];

const PAYMENT_METHODS = [
  'Efectivo', 'Nequi', 'Daviplata', 'Transferencia', 'Tarjeta',
];

const DELIVERY_TYPES = [
  { value: 'all', label: 'Todos', icon: Filter },
  { value: 'Domicilio', label: 'Domicilio', icon: Truck },
  { value: 'Solo presencial', label: 'Presencial', icon: Store },
  { value: 'Envío nacional', label: 'Envío nacional', icon: Truck },
];

const PLAN_OPTIONS = [
  { value: 'all', label: 'Todos los planes' },
  { value: 'gratis', label: 'Gratis' },
  { value: 'pro', label: 'Pro' },
  { value: 'empresarial', label: 'Empresarial' },
] as const;

/* ═══════════════════════════════════════════════════════════
   Normalize helper — removes accents/diacritics for search
   ═══════════════════════════════════════════════════════════ */

function normalize(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/* ═══════════════════════════════════════════════════════════
   isOpenNow helper — parses horario string
   ═══════════════════════════════════════════════════════════ */

function isOpenNow(horario: string): boolean {
  if (!horario) return false;
  if (horario === '24/7') return true;

  const now = new Date();
  const dayMap: Record<string, number> = {
    Dom: 0, Lun: 1, Mar: 2, Mié: 3, Jue: 4, Vie: 5, Sáb: 6,
  };

  const currentDay = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const segments = horario.split(',').map(s => s.trim());
  for (const seg of segments) {
    const match = seg.match(/^(\w{3})(?:-(\w{3}))?\s+(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/);
    if (!match) continue;
    const startDay = dayMap[match[1]];
    const endDay = match[2] ? dayMap[match[2]] : startDay;
    if (startDay === undefined) continue;

    const openMin = parseInt(match[3]) * 60 + parseInt(match[4]);
    const closeMin = parseInt(match[5]) * 60 + parseInt(match[6]);

    if (endDay !== undefined && endDay >= startDay) {
      if (currentDay >= startDay && currentDay <= endDay && currentMinutes >= openMin && currentMinutes <= closeMin) return true;
    } else if (endDay !== undefined && endDay < startDay) {
      if ((currentDay >= startDay || currentDay <= endDay) && currentMinutes >= openMin && currentMinutes <= closeMin) return true;
    } else if (currentDay === startDay && currentMinutes >= openMin && currentMinutes <= closeMin) {
      return true;
    }
  }
  return false;
}

/* ═══════════════════════════════════════════════════════════
   Compact Search Result Card
   ═══════════════════════════════════════════════════════════ */

function CompactCard({ business }: { business: Business }) {
  const { isFavorite, addFavorite, removeFavorite } = useAppStore();
  const fav = isFavorite(business.id);
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-200 border-border/50 hover:-translate-y-0.5">
      {/* Cover Image */}
      <div className="relative h-28 overflow-hidden bg-muted">
        <Image
          src={business.coverImage}
          alt={business.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Avatar overlay bottom-left */}
        <div className="absolute -bottom-4 left-2.5 z-10">
          <div className="h-9 w-9 rounded-full border-2 border-white dark:border-card bg-muted overflow-hidden shadow-md flex items-center justify-center">
            {business.avatarImage ? (
              <Image src={business.avatarImage} alt={business.name} width={36} height={36} className="object-cover" />
            ) : (
              <span className="text-xs font-bold text-muted-foreground">{business.logo.slice(0, 2)}</span>
            )}
          </div>
        </div>

        {/* Badges top-left */}
        <div className="absolute top-1.5 left-1.5 flex gap-0.5 flex-wrap">
          {business.verified && (
            <Badge className="bg-blue-500/90 text-white text-[9px] gap-0.5 shadow-sm backdrop-blur-sm border-0 px-1 py-0 h-4">
              <BadgeCheck className="h-2.5 w-2.5" /> Verificado
            </Badge>
          )}
          {business.cofreStatus === 'active' && (
            <Badge className="text-white text-[9px] gap-0.5 shadow-sm backdrop-blur-sm border-0 px-1 py-0 h-4" style={{ backgroundColor: '#0F766E' }}>
              <Shield className="h-2.5 w-2.5" /> COFRE
            </Badge>
          )}
          {business.plan === 'empresarial' && (
            <Badge className="gold-gradient text-white border-0 text-[9px] font-bold px-1 py-0 h-4">
              <Crown className="h-2.5 w-2.5" />
            </Badge>
          )}
          {business.plan === 'pro' && (
            <Badge className="tech-gradient text-white border-0 text-[9px] font-bold px-1 py-0 h-4">
              Pro
            </Badge>
          )}
        </div>

        {/* Favorite button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1 right-1 h-6 w-6 bg-white/70 dark:bg-black/40 hover:bg-white dark:hover:bg-black/60 backdrop-blur-sm"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (fav) removeFavorite(business.id); else addFavorite(business.id);
          }}
          aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart className={cn('h-3 w-3 transition-colors', fav ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300')} />
        </Button>
      </div>

      <CardContent className="p-2.5 pt-5 space-y-1.5">
        {/* Name */}
        <Link href={`/negocio/${business.slug}`} className="group/link">
          <h3 className="font-semibold text-sm leading-tight group-hover/link:text-sf-blue transition-smooth line-clamp-1">
            {business.name}
          </h3>
        </Link>

        {/* Category + Location */}
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <Badge variant="outline" className="text-[10px] h-4 px-1">{categoryLabel}</Badge>
          <MapPin className="h-2.5 w-2.5 shrink-0" />
          <span className="truncate">{business.neighborhood}, {business.city}</span>
        </div>

        {/* Trust Score + Rating */}
        <div className="flex items-center gap-2">
          <TrustScore score={business.trustScore} size="sm" />
          <div className="flex items-center gap-0.5">
            <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
            <span className="text-xs font-semibold">{business.rating}</span>
            <span className="text-[10px] text-muted-foreground">({business.reviewCount})</span>
          </div>
        </div>

        {/* Short description */}
        <p className="text-[11px] text-muted-foreground line-clamp-1 leading-relaxed">
          {business.shortDescription}
        </p>

        {/* Quick CTAs */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <Link href={`/negocio/${business.slug}`} className="flex-1">
            <Button variant="default" size="sm" className="w-full h-7 text-[11px] gap-1 bg-sf-blue hover:bg-sf-blue/90">
              Ver perfil <ArrowRight className="h-2.5 w-2.5" />
            </Button>
          </Link>
          <a
            href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm" className="h-7 text-[11px] gap-1 border-green-500/30 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/30">
              <MessageCircle className="h-2.5 w-2.5" />
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

/* ═══════════════════════════════════════════════════════════
   Promoted Card — slightly larger for carousel
   ═══════════════════════════════════════════════════════════ */

function PromotedCard({ business }: { business: Business }) {
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;

  return (
    <Link href={`/negocio/${business.slug}`} className="shrink-0 w-56 sm:w-64 group">
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-200 border-sf-blue/20 hover:border-sf-blue/40">
        <div className="relative h-32 overflow-hidden bg-muted">
          <Image
            src={business.coverImage}
            alt={business.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="256px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          {/* Promoted badge */}
          <Badge className="absolute top-1.5 left-1.5 bg-sf-blue/90 text-white text-[9px] gap-0.5 border-0 px-1.5 py-0 h-4.5 shadow-sm">
            <Sparkles className="h-2.5 w-2.5" /> Promocionado
          </Badge>

          {/* Plan badge */}
          {business.plan === 'empresarial' && (
            <Badge className="absolute top-1.5 right-1.5 gold-gradient text-white border-0 text-[9px] font-bold px-1.5 py-0 h-4.5">
              <Crown className="h-2.5 w-2.5 mr-0.5" /> Empresarial
            </Badge>
          )}
          {business.plan === 'pro' && (
            <Badge className="absolute top-1.5 right-1.5 tech-gradient text-white border-0 text-[9px] font-bold px-1.5 py-0 h-4.5">
              Pro
            </Badge>
          )}

          {/* Avatar */}
          <div className="absolute -bottom-4 left-2.5 z-10">
            <div className="h-10 w-10 rounded-full border-2 border-white dark:border-card bg-muted overflow-hidden shadow-md flex items-center justify-center">
              {business.avatarImage ? (
                <Image src={business.avatarImage} alt={business.name} width={40} height={40} className="object-cover" />
              ) : (
                <span className="text-xs font-bold text-muted-foreground">{business.logo.slice(0, 2)}</span>
              )}
            </div>
          </div>
        </div>

        <CardContent className="p-2.5 pt-5 space-y-1">
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-sf-blue transition-smooth">
            {business.name}
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Badge variant="outline" className="text-[10px] h-4 px-1">{categoryLabel}</Badge>
            <MapPin className="h-2.5 w-2.5 shrink-0" />
            <span className="truncate">{business.city}</span>
          </div>
          <div className="flex items-center gap-2">
            <TrustScore score={business.trustScore} size="sm" />
            <div className="flex items-center gap-0.5">
              <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
              <span className="text-xs font-semibold">{business.rating}</span>
            </div>
          </div>
          {business.cofreStatus === 'active' && <CofreBadge size="sm" status="active" />}
        </CardContent>
      </Card>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════
   Filters Sidebar Component (shared between desktop & drawer)
   ═══════════════════════════════════════════════════════════ */

interface FiltersProps {
  city: string;
  setCity: (v: string) => void;
  category: string;
  setCategory: (v: string) => void;
  onlyCOFRE: boolean;
  setOnlyCOFRE: (v: boolean) => void;
  onlyVerified: boolean;
  setOnlyVerified: (v: boolean) => void;
  openNow: boolean;
  setOpenNow: (v: boolean) => void;
  trustMin: number;
  setTrustMin: (v: number) => void;
  planFilter: string;
  setPlanFilter: (v: string) => void;
  paymentMethod: string;
  setPaymentMethod: (v: string) => void;
  deliveryType: string;
  setDeliveryType: (v: string) => void;
  clearAll: () => void;
  businesses: Business[];
}

function FiltersSidebar({
  city, setCity, category, setCategory,
  onlyCOFRE, setOnlyCOFRE, onlyVerified, setOnlyVerified,
  openNow, setOpenNow, trustMin, setTrustMin,
  planFilter, setPlanFilter, paymentMethod, setPaymentMethod,
  deliveryType, setDeliveryType, clearAll, businesses,
}: FiltersProps) {
  const hasAnyFilter = city !== 'all' || category !== 'all' || onlyCOFRE || onlyVerified || openNow || trustMin > 0 || planFilter !== 'all' || paymentMethod !== 'all' || deliveryType !== 'all';

  return (
    <div className="space-y-5">
      {/* City */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
          <MapPin className="h-3 w-3" /> Ciudad
        </Label>
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="Todas las ciudades" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las ciudades</SelectItem>
            {CITIES.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categoría</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="Todas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas las categorías</SelectItem>
            {CATEGORIES.map(c => {
              const count = businesses.filter(b => b.category === c.value).length;
              return (
                <SelectItem key={c.value} value={c.value}>
                  {c.label} ({count})
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* COFRE toggle */}
      <div className="flex items-center justify-between">
        <Label htmlFor="cofre-filter-side" className="text-sm flex items-center gap-1.5 cursor-pointer">
          <Shield className="h-3.5 w-3.5 text-sf-teal" /> Solo COFRE
        </Label>
        <Switch id="cofre-filter-side" checked={onlyCOFRE} onCheckedChange={setOnlyCOFRE} />
      </div>

      {/* Verified toggle */}
      <div className="flex items-center justify-between">
        <Label htmlFor="verified-filter-side" className="text-sm flex items-center gap-1.5 cursor-pointer">
          <BadgeCheck className="h-3.5 w-3.5 text-sf-blue" /> Solo verificados
        </Label>
        <Switch id="verified-filter-side" checked={onlyVerified} onCheckedChange={setOnlyVerified} />
      </div>

      {/* Open now toggle */}
      <div className="flex items-center justify-between">
        <Label htmlFor="open-now-filter" className="text-sm flex items-center gap-1.5 cursor-pointer">
          <Clock className="h-3.5 w-3.5 text-verde-crecimiento" /> Abierto ahora
        </Label>
        <Switch id="open-now-filter" checked={openNow} onCheckedChange={setOpenNow} />
      </div>

      <Separator />

      {/* Trust Score */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Confianza mínima: {trustMin}%
        </Label>
        <Slider
          value={[trustMin]}
          min={0}
          max={100}
          step={10}
          onValueChange={(v) => setTrustMin(v[0])}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>

      <Separator />

      {/* Payment method */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
          <CreditCard className="h-3 w-3" /> Método de pago
        </Label>
        <Select value={paymentMethod} onValueChange={setPaymentMethod}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            {PAYMENT_METHODS.map(m => (
              <SelectItem key={m} value={m}>{m}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Delivery type */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tipo de entrega</Label>
        <Select value={deliveryType} onValueChange={setDeliveryType}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="Todos" />
          </SelectTrigger>
          <SelectContent>
            {DELIVERY_TYPES.map(d => (
              <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Plan */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
          <Crown className="h-3 w-3" /> Plan
        </Label>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="Todos los planes" />
          </SelectTrigger>
          <SelectContent>
            {PLAN_OPTIONS.map(p => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Separator />

      {/* Clear all */}
      {hasAnyFilter && (
        <Button variant="ghost" size="sm" onClick={clearAll} className="w-full text-xs text-muted-foreground hover:text-destructive gap-1.5">
          <RotateCcw className="h-3 w-3" /> Limpiar todos los filtros
        </Button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Loading skeleton
   ═══════════════════════════════════════════════════════════ */

function SearchSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="overflow-hidden animate-pulse">
          <div className="h-28 bg-muted/50" />
          <CardContent className="p-2.5 pt-5 space-y-2">
            <div className="h-4 bg-muted/50 rounded w-3/4" />
            <div className="h-3 bg-muted/50 rounded w-1/2" />
            <div className="h-3 bg-muted/50 rounded w-2/3" />
            <div className="flex gap-2 pt-1">
              <div className="h-7 bg-muted/50 rounded flex-1" />
              <div className="h-7 bg-muted/50 rounded w-9" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AdCard — Promotional advertising slot for subscribed businesses
   ═══════════════════════════════════════════════════════════ */

function AdCard({ business }: { business: Business }) {
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-200 border-sf-blue/20 bg-gradient-to-r from-sf-blue/5 via-transparent to-sf-teal/5 dark:from-sf-blue/10 dark:via-transparent dark:to-sf-teal/10">
      <CardContent className="p-4">
        {/* Sponsored badge */}
        <div className="flex items-center gap-1.5 mb-3">
          <Badge className="bg-sf-blue/15 text-sf-blue dark:bg-sf-blue/25 dark:text-blue-300 text-[10px] gap-1 border-0 px-2 py-0.5 h-5 font-medium">
            <Sparkles className="h-3 w-3" /> Patrocinado
          </Badge>
          {business.plan === 'empresarial' && (
            <Badge className="gold-gradient text-white border-0 text-[9px] font-bold px-1.5 py-0 h-5 gap-0.5">
              <Crown className="h-2.5 w-2.5" /> Empresarial
            </Badge>
          )}
          {business.plan === 'pro' && (
            <Badge className="tech-gradient text-white border-0 text-[9px] font-bold px-1.5 py-0 h-5">
              Pro
            </Badge>
          )}
        </div>

        {/* Main horizontal layout */}
        <div className="flex items-center gap-4">
          {/* Left: Avatar + Cover thumbnail */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <div className="relative h-14 w-20 rounded-lg overflow-hidden bg-muted shadow-sm">
              <Image
                src={business.coverImage}
                alt={business.name}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="h-11 w-11 rounded-full border-2 border-white dark:border-card bg-muted overflow-hidden shadow-md flex items-center justify-center shrink-0">
              {business.avatarImage ? (
                <Image src={business.avatarImage} alt={business.name} width={44} height={44} className="object-cover" />
              ) : (
                <span className="text-sm font-bold text-muted-foreground">{business.logo.slice(0, 2)}</span>
              )}
            </div>
          </div>

          {/* Mobile: Avatar only */}
          <div className="sm:hidden h-10 w-10 rounded-full border-2 border-white dark:border-card bg-muted overflow-hidden shadow-md flex items-center justify-center shrink-0">
            {business.avatarImage ? (
              <Image src={business.avatarImage} alt={business.name} width={40} height={40} className="object-cover" />
            ) : (
              <span className="text-xs font-bold text-muted-foreground">{business.logo.slice(0, 2)}</span>
            )}
          </div>

          {/* Center: Business info */}
          <div className="flex-1 min-w-0 space-y-1">
            <Link href={`/negocio/${business.slug}`} className="group/link">
              <h3 className="font-semibold text-sm leading-tight group-hover/link:text-sf-blue transition-colors line-clamp-1">
                {business.name}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 flex-wrap">
              <Badge variant="outline" className="text-[10px] h-4 px-1.5">{categoryLabel}</Badge>
              <MapPin className="h-2.5 w-2.5 text-muted-foreground shrink-0" />
              <span className="text-[11px] text-muted-foreground truncate">{business.city}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <TrustScore score={business.trustScore} size="sm" />
              <div className="flex items-center gap-0.5">
                <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                <span className="text-xs font-semibold">{business.rating}</span>
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground line-clamp-1 leading-relaxed">
              {business.shortDescription}
            </p>
          </div>

          {/* Right: CTA */}
          <div className="shrink-0 hidden sm:block">
            <Link href={`/negocio/${business.slug}`}>
              <Button
                size="sm"
                className="h-8 text-xs gap-1.5 bg-sf-blue hover:bg-sf-blue/90 shadow-sm"
              >
                Conocer más <ArrowRight className="h-3 w-3" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="mt-2.5 sm:hidden">
          <Link href={`/negocio/${business.slug}`}>
            <Button
              size="sm"
              className="w-full h-7 text-[11px] gap-1 bg-sf-blue hover:bg-sf-blue/90"
            >
              Conocer más <ArrowRight className="h-2.5 w-2.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

/* ═══════════════════════════════════════════════════════════
   Main page content — uses useSearchParams, so needs Suspense
   ═══════════════════════════════════════════════════════════ */

function BuscarContent() {
  const searchParams = useSearchParams();
  const { businesses } = useAppStore();

  // ── Read URL params as initial values ──
  const initialQuery = searchParams.get('q') ?? '';
  const initialCity = searchParams.get('ciudad') ?? 'all';
  const initialCategory = searchParams.get('categoria') ?? 'all';
  const initialCOFRE = searchParams.get('cofre') === 'true';
  const initialVerified = searchParams.get('verificado') === 'true';

  // ── State (initialized from URL params) ──
  const [query, setQuery] = useState(initialQuery);
  const [city, setCity] = useState(initialCity !== 'all' ? initialCity : 'all');
  const [category, setCategory] = useState(initialCategory !== 'all' ? initialCategory : 'all');
  const [onlyCOFRE, setOnlyCOFRE] = useState(initialCOFRE);
  const [onlyVerified, setOnlyVerified] = useState(initialVerified);
  const [openNow, setOpenNow] = useState(false);
  const [trustMin, setTrustMin] = useState(0);
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [paymentMethod, setPaymentMethod] = useState<string>('all');
  const [deliveryType, setDeliveryType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [isLoading, setIsLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // ── Loading simulation ──
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // ── Promoted businesses ──
  const promoted = useMemo(() => {
    return businesses
      .filter(b => b.plan === 'pro' || b.plan === 'empresarial')
      .sort((a, b) => b.trustScore - a.trustScore)
      .slice(0, 8);
  }, [businesses]);

  // ── Ad businesses for inline advertising slots ──
  const adBusinesses = useMemo(() => {
    return businesses
      .filter(b => b.plan === 'pro' || b.plan === 'empresarial')
      .sort((a, b) => b.trustScore - a.trustScore);
  }, [businesses]);

  // ── Filtering & sorting ──
  const filtered = useMemo(() => {
    let results = [...businesses];

    // Text search
    if (query.trim()) {
      const q = normalize(query.trim());
      results = results.filter(b =>
        normalize(b.name).includes(q) ||
        normalize(b.shortDescription).includes(q) ||
        normalize(b.description).includes(q) ||
        b.tags.some(t => normalize(t).includes(q)) ||
        normalize(b.category).includes(q) ||
        normalize(b.neighborhood).includes(q) ||
        normalize(b.city).includes(q)
      );
    }

    // City
    if (city !== 'all') {
      const normalizedCity = normalize(city);
      results = results.filter(b => normalize(b.city) === normalizedCity);
    }

    // Category
    if (category !== 'all') {
      results = results.filter(b => b.category === category);
    }

    // COFRE
    if (onlyCOFRE) {
      results = results.filter(b => b.cofreStatus === 'active' || b.cofreStatus === 'requested');
    }

    // Verified
    if (onlyVerified) {
      results = results.filter(b => b.verified);
    }

    // Open now
    if (openNow) {
      results = results.filter(b => isOpenNow(b.horario));
    }

    // Trust minimum
    if (trustMin > 0) {
      results = results.filter(b => b.trustScore >= trustMin);
    }

    // Plan
    if (planFilter !== 'all') {
      results = results.filter(b => b.plan === planFilter);
    }

    // Payment method
    if (paymentMethod !== 'all') {
      results = results.filter(b => b.metodosPago.includes(paymentMethod));
    }

    // Delivery type
    if (deliveryType !== 'all') {
      results = results.filter(b => b.metodosEntrega.includes(deliveryType));
    }

    // Sort
    switch (sortBy) {
      case 'trust':
        results.sort((a, b) => b.trustScore - a.trustScore);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'recent':
        results.sort((a, b) => new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime());
        break;
      case 'relevance':
        results.sort((a, b) => {
          const scoreA = a.trustScore * 0.4 + a.rating * 10 + a.reviewCount * 0.5;
          const scoreB = b.trustScore * 0.4 + b.rating * 10 + b.reviewCount * 0.5;
          return scoreB - scoreA;
        });
        break;
    }

    return results;
  }, [businesses, query, city, category, onlyCOFRE, onlyVerified, openNow, trustMin, planFilter, paymentMethod, deliveryType, sortBy]);

  // ── Grid items with interleaved ad slots ──
  type GridItem =
    | { type: 'business'; business: Business; index: number }
    | { type: 'ad'; business: Business; adIndex: number };

  const gridItems = useMemo((): GridItem[] => {
    if (adBusinesses.length === 0) {
      return filtered.map((business, index) => ({ type: 'business' as const, business, index }));
    }
    const items: GridItem[] = [];
    let adCounter = 0;
    filtered.forEach((business, i) => {
      items.push({ type: 'business', business, index: i });
      // Insert ad after every 6th card, if there are more results after
      if ((i + 1) % 6 === 0 && (i + 1) < filtered.length) {
        const adBiz = adBusinesses[adCounter % adBusinesses.length];
        items.push({ type: 'ad', business: adBiz, adIndex: adCounter });
        adCounter++;
      }
    });
    return items;
  }, [filtered, adBusinesses]);

  // ── Active filter chips ──
  const activeFilters = useMemo(() => {
    const chips: { key: string; label: string }[] = [];
    if (query.trim()) chips.push({ key: 'query', label: `"${query.trim()}"` });
    if (city !== 'all') chips.push({ key: 'city', label: city });
    if (category !== 'all') {
      const catLabel = CATEGORIES.find(c => c.value === category)?.label ?? category;
      chips.push({ key: 'category', label: catLabel });
    }
    if (onlyCOFRE) chips.push({ key: 'cofre', label: 'COFRE' });
    if (onlyVerified) chips.push({ key: 'verified', label: 'Verificado' });
    if (openNow) chips.push({ key: 'openNow', label: 'Abierto ahora' });
    if (trustMin > 0) chips.push({ key: 'trustMin', label: `Confianza ≥ ${trustMin}%` });
    if (planFilter !== 'all') {
      const planLabels: Record<string, string> = { pro: 'Pro', empresarial: 'Empresarial', gratis: 'Gratis' };
      chips.push({ key: 'plan', label: planLabels[planFilter] ?? planFilter });
    }
    if (paymentMethod !== 'all') chips.push({ key: 'paymentMethod', label: paymentMethod });
    if (deliveryType !== 'all') chips.push({ key: 'deliveryType', label: DELIVERY_TYPES.find(d => d.value === deliveryType)?.label ?? deliveryType });
    return chips;
  }, [query, city, category, onlyCOFRE, onlyVerified, openNow, trustMin, planFilter, paymentMethod, deliveryType]);

  const clearAll = useCallback(() => {
    setQuery('');
    setCity('all');
    setCategory('all');
    setOnlyCOFRE(false);
    setOnlyVerified(false);
    setOpenNow(false);
    setTrustMin(0);
    setPlanFilter('all');
    setPaymentMethod('all');
    setDeliveryType('all');
    setSortBy('relevance');
  }, []);

  const removeFilter = useCallback((key: string) => {
    switch (key) {
      case 'query': setQuery(''); break;
      case 'city': setCity('all'); break;
      case 'category': setCategory('all'); break;
      case 'cofre': setOnlyCOFRE(false); break;
      case 'verified': setOnlyVerified(false); break;
      case 'openNow': setOpenNow(false); break;
      case 'trustMin': setTrustMin(0); break;
      case 'plan': setPlanFilter('all'); break;
      case 'paymentMethod': setPaymentMethod('all'); break;
      case 'deliveryType': setDeliveryType('all'); break;
    }
  }, []);

  const filterProps: FiltersProps = {
    city, setCity, category, setCategory,
    onlyCOFRE, setOnlyCOFRE, onlyVerified, setOnlyVerified,
    openNow, setOpenNow, trustMin, setTrustMin,
    planFilter, setPlanFilter, paymentMethod, setPaymentMethod,
    deliveryType, setDeliveryType, clearAll, businesses,
  };

  // ── Render ──
  return (
    <div className="min-h-screen">
      {/* ── Mobile search bar ── */}
      <div className="lg:hidden sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar negocios..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="pl-10 h-10 text-sm"
            />
            {query && (
              <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setQuery('')}>
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerTrigger asChild>
              <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 relative">
                <SlidersHorizontal className="h-4 w-4" />
                {activeFilters.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-sf-blue text-white text-[9px] flex items-center justify-center font-bold">
                    {activeFilters.length}
                  </span>
                )}
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle className="flex items-center gap-2">
                  <Filter className="h-4 w-4" /> Filtros de búsqueda
                </DrawerTitle>
              </DrawerHeader>
              <ScrollArea className="max-h-[60vh] px-4">
                <FiltersSidebar {...filterProps} />
              </ScrollArea>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button className="bg-sf-blue hover:bg-sf-blue/90">
                    Ver {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      {/* ── Two-column layout ── */}
      <div className="container mx-auto px-4 py-4 lg:py-6">
        <div className="flex gap-6">
          {/* ── Left Sidebar (desktop) ── */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-20">
              <div className="bg-card rounded-xl border border-border/60 p-4 shadow-sm">
                <h2 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4 text-sf-blue" /> Filtros
                </h2>
                <ScrollArea className="max-h-[calc(100vh-10rem)]">
                  <FiltersSidebar {...filterProps} />
                </ScrollArea>
              </div>
            </div>
          </aside>

          {/* ── Right Content Area ── */}
          <main className="flex-1 min-w-0 space-y-5">
            {/* Desktop Search Bar + Sort */}
            <div className="hidden lg:flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar negocios, categorías, ciudades, barrios..."
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="pl-10 h-11 text-sm"
                />
                {query && (
                  <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7" onClick={() => setQuery('')}>
                    <X className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                <SelectTrigger className="w-44 h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map(o => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Promoted Block */}
            {promoted.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sf-violet" />
                  <h2 className="font-semibold text-sm">Destacados por SOCIAL FINDER</h2>
                </div>
                <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                  {promoted.map(business => (
                    <PromotedCard key={business.id} business={business} />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Active Filter Chips */}
            {activeFilters.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-1.5 flex-wrap"
              >
                <span className="text-[11px] text-muted-foreground font-medium shrink-0">Filtros:</span>
                {activeFilters.map(f => (
                  <Badge
                    key={f.key}
                    variant="secondary"
                    className="gap-1 text-[11px] py-0.5 px-2 pr-1"
                  >
                    {f.label}
                    <button
                      onClick={() => removeFilter(f.key)}
                      className="ml-0.5 hover:text-destructive transition-colors"
                      aria-label={`Quitar filtro ${f.label}`}
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </Badge>
                ))}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="text-[11px] h-5 px-1.5 text-muted-foreground hover:text-destructive"
                >
                  Limpiar
                </Button>
              </motion.div>
            )}

            {/* Results Counter + Mobile Sort */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {isLoading ? (
                  'Buscando...'
                ) : (
                  <>
                    <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
                    negocio{filtered.length !== 1 ? 's' : ''}
                  </>
                )}
              </p>
              {!isLoading && filtered.length > 0 && (
                <div className="flex items-center gap-2">
                  {/* Mobile sort */}
                  <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
                    <SelectTrigger className="lg:hidden h-7 w-32 text-[11px]">
                      <ChevronDown className="h-3 w-3 mr-1" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SORT_OPTIONS.map(o => (
                        <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Sparkles className="h-3 w-3" />
                    Ordenado por {SORT_OPTIONS.find(o => o.value === sortBy)?.label.toLowerCase()}
                  </div>
                </div>
              )}
            </div>

            {/* Results Grid */}
            {isLoading ? (
              <SearchSkeleton />
            ) : filtered.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {gridItems.map((item) => {
                  if (item.type === 'business') {
                    return (
                      <motion.div
                        key={item.business.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: Math.min(item.index * 0.03, 0.3) }}
                      >
                        <CompactCard business={item.business} />
                      </motion.div>
                    );
                  }
                  return (
                    <motion.div
                      key={`ad-${item.adIndex}`}
                      className="col-span-1 sm:col-span-2 lg:col-span-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <AdCard business={item.business} />
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              /* Empty State */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 md:py-24"
              >
                <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mb-4">
                  <SearchX className="h-8 w-8 text-muted-foreground/60" />
                </div>
                <h3 className="text-lg font-semibold mb-1">No encontramos resultados</h3>
                <p className="text-sm text-muted-foreground text-center max-w-md mb-6">
                  Intenta con otros filtros o términos de búsqueda. También puedes explorar todas las categorías o ciudades.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="outline" onClick={clearAll} className="gap-2">
                    <RotateCcw className="h-4 w-4" /> Limpiar filtros
                  </Button>
                  <Link href="/explorar">
                    <Button className="gap-2 bg-sf-blue hover:bg-sf-blue/90">
                      <Search className="h-4 w-4" /> Ver todos
                    </Button>
                  </Link>
                </div>
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Page wrapper with Suspense for useSearchParams
   ═══════════════════════════════════════════════════════════ */

export default function BuscarPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-10">
        <SearchSkeleton />
      </div>
    }>
      <BuscarContent />
    </Suspense>
  );
}
