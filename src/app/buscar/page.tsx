'use client';

import { useState, useMemo, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MapPin, SlidersHorizontal, X, Shield, BadgeCheck,
  Star, MessageCircle, Heart, ArrowRight, SearchX, Crown,
  ChevronDown, Sparkles
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { TrustScore } from '@/components/shared/trust-score';
import { CofreBadge } from '@/components/shared/cofre-badge';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES } from '@/data/mock-data';
import { CATEGORIES } from '@/lib/types';
import type { Business, Category, CofreStatus, PlanType } from '@/lib/types';
import { getWhatsAppLink } from '@/lib/utils';
import Link from 'next/link';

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

/* ═══════════════════════════════════════════════════════════
   Gradient helper
   ═══════════════════════════════════════════════════════════ */

const GRADIENTS = [
  'from-blue-500/20 via-violet-500/20 to-teal-500/20',
  'from-emerald-500/20 via-cyan-500/20 to-blue-500/20',
  'from-amber-500/20 via-orange-500/20 to-rose-500/20',
  'from-violet-500/20 via-fuchsia-500/20 to-pink-500/20',
  'from-teal-500/20 via-green-500/20 to-emerald-500/20',
  'from-rose-500/20 via-pink-500/20 to-fuchsia-500/20',
];

function getGradient(name: string) {
  return GRADIENTS[name.charCodeAt(0) % GRADIENTS.length];
}

/* ═══════════════════════════════════════════════════════════
   Normalize helper — removes accents/diacritics for search
   ═══════════════════════════════════════════════════════════ */

function normalize(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

/* ═══════════════════════════════════════════════════════════
   Search Result Card — dedicated to /buscar with all required fields
   ═══════════════════════════════════════════════════════════ */

function SearchResultCard({ business }: { business: Business }) {
  const { isFavorite, addFavorite, removeFavorite } = useAppStore();
  const fav = isFavorite(business.id);
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50 hover:-translate-y-0.5">
      {/* Cover gradient */}
      <div className={`relative h-32 sm:h-40 bg-gradient-to-br ${getGradient(business.name)} overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-black text-white/15 select-none">
            {business.name.charAt(0).toUpperCase()}
          </span>
        </div>

        {/* Badges top-left */}
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {business.verified && (
            <Badge variant="secondary" className="bg-blue-500/90 text-white text-[10px] gap-0.5 shadow-sm backdrop-blur-sm border-0">
              <BadgeCheck className="h-3 w-3" /> Verificado
            </Badge>
          )}
          {business.cofreStatus === 'active' && <CofreBadge size="sm" status="active" />}
          {business.cofreStatus === 'requested' && <CofreBadge size="sm" status="requested" />}
          {business.plan === 'empresarial' && (
            <Badge className="gold-gradient text-white border-0 text-[10px] font-bold px-1.5 py-0">
              <Crown className="h-2.5 w-2.5 mr-0.5" /> Empresarial
            </Badge>
          )}
          {business.plan === 'pro' && (
            <Badge className="tech-gradient text-white border-0 text-[10px] font-bold px-1.5 py-0">
              Pro
            </Badge>
          )}
        </div>

        {/* Favorite button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 backdrop-blur-sm"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (fav) { removeFavorite(business.id); } else { addFavorite(business.id); }
          }}
          aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart className={`h-4 w-4 transition-colors ${fav ? 'fill-red-500 text-red-500' : 'text-gray-500 dark:text-gray-400 hover:text-red-400'}`} />
        </Button>
      </div>

      <CardContent className="p-3 sm:p-4 space-y-2.5">
        {/* Name + Category */}
        <div>
          <Link href={`/negocio/${business.slug}`} className="group/link">
            <h3 className="font-semibold text-sm sm:text-base leading-tight mb-0.5 group-hover/link:text-sf-blue transition-smooth line-clamp-1">
              {business.name}
            </h3>
          </Link>
          <Badge variant="outline" className="text-[10px] h-5">{categoryLabel}</Badge>
        </div>

        {/* Short description */}
        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {business.shortDescription}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{business.neighborhood}, {business.city}</span>
        </div>

        {/* Trust Score + Rating + Reviews */}
        <div className="flex items-center gap-3 flex-wrap">
          <TrustScore score={business.trustScore} size="sm" />
          <div className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-sf-gold text-sf-gold" />
            <span className="text-sm font-semibold">{business.rating}</span>
            <span className="text-xs text-muted-foreground">({business.reviewCount})</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex items-center gap-2 pt-1">
          <Link href={`/negocio/${business.slug}`} className="flex-1">
            <Button variant="default" size="sm" className="w-full h-8 text-xs gap-1.5 bg-sf-blue hover:bg-sf-blue/90">
              Ver perfil <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
          <a
            href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1"
          >
            <Button variant="outline" size="sm" className="w-full h-8 text-xs gap-1.5 border-green-500/30 text-green-700 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/30">
              <MessageCircle className="h-3 w-3" /> WhatsApp
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

/* ═══════════════════════════════════════════════════════════
   Loading skeleton
   ═══════════════════════════════════════════════════════════ */

function SearchSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="overflow-hidden animate-pulse">
          <div className="h-32 sm:h-40 bg-muted/50" />
          <CardContent className="p-4 space-y-3">
            <div className="h-4 bg-muted/50 rounded w-3/4" />
            <div className="h-3 bg-muted/50 rounded w-1/2" />
            <div className="h-3 bg-muted/50 rounded w-full" />
            <div className="h-3 bg-muted/50 rounded w-2/3" />
            <div className="flex gap-2 pt-2">
              <div className="h-8 bg-muted/50 rounded flex-1" />
              <div className="h-8 bg-muted/50 rounded flex-1" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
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
  const [city, setCity] = useState<string>(initialCity !== 'all' ? initialCity : 'all');
  const [category, setCategory] = useState<string>(initialCategory !== 'all' ? initialCategory : 'all');
  const [onlyCOFRE, setOnlyCOFRE] = useState(initialCOFRE);
  const [onlyVerified, setOnlyVerified] = useState(initialVerified);
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // ── Loading simulation ──
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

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

    // Plan
    if (planFilter !== 'all') {
      results = results.filter(b => b.plan === planFilter);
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
        // Relevance = weighted combo of trust + rating + recency
        results.sort((a, b) => {
          const scoreA = a.trustScore * 0.4 + a.rating * 10 + a.reviewCount * 0.5;
          const scoreB = b.trustScore * 0.4 + b.rating * 10 + b.reviewCount * 0.5;
          return scoreB - scoreA;
        });
        break;
    }

    return results;
  }, [businesses, query, city, category, onlyCOFRE, onlyVerified, planFilter, sortBy]);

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
    if (planFilter !== 'all') {
      const planLabels: Record<string, string> = { pro: 'Pro', empresarial: 'Empresarial', gratis: 'Gratis' };
      chips.push({ key: 'plan', label: planLabels[planFilter] ?? planFilter });
    }
    return chips;
  }, [query, city, category, onlyCOFRE, onlyVerified, planFilter]);

  const clearAll = useCallback(() => {
    setQuery('');
    setCity('all');
    setCategory('all');
    setOnlyCOFRE(false);
    setOnlyVerified(false);
    setPlanFilter('all');
    setSortBy('relevance');
  }, []);

  const removeFilter = useCallback((key: string) => {
    switch (key) {
      case 'query': setQuery(''); break;
      case 'city': setCity('all'); break;
      case 'category': setCategory('all'); break;
      case 'cofre': setOnlyCOFRE(false); break;
      case 'verified': setOnlyVerified(false); break;
      case 'plan': setPlanFilter('all'); break;
    }
  }, []);

  const hasActiveFilters = activeFilters.length > 0;

  // ── Render ──
  return (
    <div className="container mx-auto px-4 py-6 md:py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-1">Buscar Negocios</h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Encuentra negocios del piloto que venden por redes sociales en toda Colombia
        </p>
      </motion.div>

      {/* ═══ Search Bar ═══ */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="mb-4"
      >
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar negocios, categorías, ciudades, barrios..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="pl-10 h-11 text-sm"
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={() => setQuery('')}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>

          {/* City quick filter (desktop) */}
          <select
            value={city}
            onChange={e => setCity(e.target.value)}
            className="hidden sm:flex h-11 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer min-w-[150px]"
          >
            <option value="all">Todas las ciudades</option>
            {CITIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Toggle filters panel */}
          <Button
            variant={showFilters ? 'default' : 'outline'}
            size="icon"
            className="h-11 w-11 shrink-0"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>

      {/* ═══ Extended Filters Panel ═══ */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mb-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4 bg-muted/40 rounded-lg border animate-in fade-in slide-in-from-top-2">
              {/* Category */}
              <div>
                <Label className="text-xs mb-1.5 block font-medium">Categoría</Label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <option value="all">Todas</option>
                  {CATEGORIES.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              {/* City */}
              <div>
                <Label className="text-xs mb-1.5 block font-medium">Ciudad</Label>
                <select
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <option value="all">Todas</option>
                  {CITIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Plan */}
              <div>
                <Label className="text-xs mb-1.5 block font-medium">Plan</Label>
                <select
                  value={planFilter}
                  onChange={e => setPlanFilter(e.target.value)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <option value="all">Todos</option>
                  <option value="gratis">Gratis</option>
                  <option value="pro">Pro</option>
                  <option value="empresarial">Empresarial</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <Label className="text-xs mb-1.5 block font-medium">Ordenar por</Label>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as SortOption)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  {SORT_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              {/* Toggles */}
              <div className="flex flex-col gap-3 justify-center">
                <div className="flex items-center gap-2">
                  <Switch id="cofre-filter" checked={onlyCOFRE} onCheckedChange={setOnlyCOFRE} />
                  <Label htmlFor="cofre-filter" className="text-sm flex items-center gap-1 cursor-pointer">
                    <Shield className="h-3.5 w-3.5 text-sf-teal" /> Solo COFRE
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch id="verified-filter" checked={onlyVerified} onCheckedChange={setOnlyVerified} />
                  <Label htmlFor="verified-filter" className="text-sm flex items-center gap-1 cursor-pointer">
                    <BadgeCheck className="h-3.5 w-3.5 text-sf-blue" /> Solo verificados
                  </Label>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Active Filter Chips ═══ */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2 flex-wrap mb-4"
        >
          <span className="text-xs text-muted-foreground font-medium">Filtros activos:</span>
          {activeFilters.map(f => (
            <Badge
              key={f.key}
              variant="secondary"
              className="gap-1 text-xs py-1 px-2.5 pr-1.5"
            >
              {f.label}
              <button
                onClick={() => removeFilter(f.key)}
                className="ml-0.5 hover:text-destructive transition-colors"
                aria-label={`Quitar filtro ${f.label}`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAll}
            className="text-xs h-6 px-2 text-muted-foreground hover:text-destructive"
          >
            Limpiar todo
          </Button>
        </motion.div>
      )}

      {/* ═══ Category Quick Chips (always visible) ═══ */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-muted-foreground shrink-0">Categorías:</span>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-2 custom-scrollbar">
          <Badge
            variant={category === 'all' ? 'default' : 'outline'}
            className={`shrink-0 cursor-pointer px-3 py-1.5 text-xs transition-smooth ${
              category === 'all'
                ? 'bg-sf-blue hover:bg-sf-blue/90 text-white'
                : 'hover:bg-sf-blue/5 hover:border-sf-blue/30'
            }`}
            onClick={() => setCategory('all')}
          >
            Todas
          </Badge>
          {CATEGORIES.map(cat => {
            const isActive = category === cat.value;
            const count = businesses.filter(b => b.category === cat.value).length;
            return (
              <Badge
                key={cat.value}
                variant={isActive ? 'default' : 'outline'}
                className={`shrink-0 cursor-pointer px-3 py-1.5 text-xs transition-smooth ${
                  isActive
                    ? 'bg-sf-blue hover:bg-sf-blue/90 text-white'
                    : 'hover:bg-sf-blue/5 hover:border-sf-blue/30'
                }`}
                onClick={() => setCategory(isActive ? 'all' : cat.value)}
              >
                {cat.label} <span className="ml-1 opacity-60">({count})</span>
              </Badge>
            );
          })}
        </div>
      </div>

      {/* ═══ Results Counter ═══ */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          {isLoading ? (
            'Buscando...'
          ) : (
            <>
              <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
              negocio{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
              {hasActiveFilters && ' con filtros aplicados'}
            </>
          )}
        </p>
        {!isLoading && filtered.length > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            Ordenado por {SORT_OPTIONS.find(o => o.value === sortBy)?.label.toLowerCase()}
          </div>
        )}
      </div>

      {/* ═══ Results ═══ */}
      {isLoading ? (
        <SearchSkeleton />
      ) : filtered.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filtered.map((business, i) => (
            <motion.div
              key={business.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
            >
              <SearchResultCard business={business} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        /* ═══ Empty State ═══ */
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
              <X className="h-4 w-4" /> Limpiar filtros
            </Button>
            <Link href="/buscar">
              <Button className="gap-2 bg-sf-blue hover:bg-sf-blue/90">
                <Search className="h-4 w-4" /> Ver todos los negocios
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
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
