'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Search, Shield, TrendingUp, Users, ArrowRight, ArrowRightLeft, Star, MapPin,
  ChevronRight, ChevronLeft, Lock, Sprout, Store, BarChart3, GraduationCap,
  Trophy, Wallet, Zap, Handshake, BadgeCheck, Package,
  Truck, Clock, CreditCard, Globe, Rocket,
  Smartphone, Award, Heart, Info, Sparkles, Crown, Flame, Tag,
  ShoppingCart, MapPinned, ChevronRight as ChevronR, CheckCircle2, Store as StoreIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BusinessCard } from '@/components/shared/business-card';
import { CofreBadge } from '@/components/shared/cofre-badge';
import { BUSINESSES } from '@/data/mock-data';
import { CATEGORIES, type Category } from '@/lib/types';
import { cn } from '@/lib/utils';

/* ───────── Animation helpers ───────── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.06 } },
};

/* ───────── Category icon map ───────── */
const categoryIconMap: Record<string, React.ReactNode> = {
  moda: <Store className="h-5 w-5" />,
  belleza: <Sparkles className="h-5 w-5" />,
  gastronomia: <Package className="h-5 w-5" />,
  tecnologia: <Smartphone className="h-5 w-5" />,
  hogar: <Globe className="h-5 w-5" />,
  salud: <Shield className="h-5 w-5" />,
  'servicios-profesionales': <BadgeCheck className="h-5 w-5" />,
  mascotas: <Sprout className="h-5 w-5" />,
  vehiculos: <Truck className="h-5 w-5" />,
  educacion: <GraduationCap className="h-5 w-5" />,
  turismo: <MapPin className="h-5 w-5" />,
  eventos: <Trophy className="h-5 w-5" />,
  artesanias: <Award className="h-5 w-5" />,
  deportes: <Zap className="h-5 w-5" />,
  reparaciones: <Clock className="h-5 w-5" />,
  'productos-digitales': <CreditCard className="h-5 w-5" />,
};

/* Category accent colors for circle backgrounds */
const categoryColors: Record<string, string> = {
  moda: 'bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300',
  belleza: 'bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950/40 dark:text-fuchsia-300',
  gastronomia: 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
  tecnologia: 'bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300',
  hogar: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300',
  salud: 'bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-300',
  'servicios-profesionales': 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300',
  mascotas: 'bg-lime-100 text-lime-600 dark:bg-lime-950/40 dark:text-lime-300',
  vehiculos: 'bg-slate-100 text-slate-600 dark:bg-slate-950/40 dark:text-slate-300',
  educacion: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-300',
  turismo: 'bg-teal-100 text-teal-600 dark:bg-teal-950/40 dark:text-teal-300',
  eventos: 'bg-purple-100 text-purple-600 dark:bg-purple-950/40 dark:text-purple-300',
  artesanias: 'bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300',
  deportes: 'bg-green-100 text-green-600 dark:bg-green-950/40 dark:text-green-300',
  reparaciones: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-950/40 dark:text-zinc-300',
  'productos-digitales': 'bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-300',
};

/* ───────── Simulated price ranges per category (COP) ───────── */
const categoryPriceRange: Record<string, [number, number]> = {
  moda: [25000, 120000],
  belleza: [20000, 90000],
  gastronomia: [15000, 85000],
  tecnologia: [50000, 850000],
  hogar: [30000, 250000],
  salud: [25000, 150000],
  'servicios-profesionales': [50000, 300000],
  mascotas: [15000, 80000],
  vehiculos: [500000, 25000000],
  educacion: [30000, 200000],
  turismo: [80000, 600000],
  eventos: [150000, 1500000],
  artesanias: [20000, 150000],
  deportes: [40000, 300000],
  reparaciones: [20000, 180000],
  'productos-digitales': [10000, 90000],
};

function formatCOP(value: number): string {
  return '$' + value.toLocaleString('es-CO');
}

function simulatePrice(category: string, seed: number): number {
  const range = categoryPriceRange[category] || [20000, 100000];
  const [min, max] = range;
  // deterministic pseudo-random from seed
  const r = (Math.sin(seed * 99.13) * 10000) % 1;
  const norm = Math.abs(r);
  return Math.round((min + norm * (max - min)) / 1000) * 1000;
}

/* ───────── Derived product type ───────── */
interface MarketplaceProduct {
  id: string;
  businessId: string;
  businessSlug: string;
  businessName: string;
  businessPlan: string;
  businessCofre: string;
  businessCity: string;
  image: string;
  title: string;
  price: number;
  oldPrice?: number;
  category: string;
  sponsored: boolean;
  freeShipping: boolean;
}

/* Build product cards from business feed images */
function buildProducts(): MarketplaceProduct[] {
  const products: MarketplaceProduct[] = [];
  BUSINESSES.forEach((b, bi) => {
    const feedImages = (b.feed && b.feed.length > 0) ? b.feed : (b.coverImage ? [b.coverImage] : []);
    // Take up to 3 images per business to build products
    feedImages.slice(0, 3).forEach((img, fi) => {
      const seed = bi * 10 + fi + 1;
      const price = simulatePrice(b.category, seed);
      const hasDiscount = (seed % 3 === 0); // 1 in 3 has discount
      const oldPrice = hasDiscount ? Math.round(price / (1 - 0.15 - (seed % 3) * 0.05)) : undefined;
      const tagLabel = b.tags && b.tags.length > 0 ? b.tags[fi % b.tags.length] : b.shortDescription;
      const title = tagLabel
        .split('-')
        .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      products.push({
        id: `p_${b.id}_${fi}`,
        businessId: b.id,
        businessSlug: b.slug,
        businessName: b.name,
        businessPlan: b.plan,
        businessCofre: b.cofreStatus,
        businessCity: b.city,
        image: img,
        title,
        price,
        oldPrice,
        category: b.category,
        sponsored: b.plan === 'empresarial' || (b.plan === 'pro' && fi === 0),
        freeShipping: b.metodosEntrega?.includes('Domicilio') ?? false,
      });
    });
  });
  return products;
}

/* ───────── Component ───────── */
export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [heroSlide, setHeroSlide] = useState(0);

  // Derived data
  const destacadas = useMemo(
    () => BUSINESSES.filter(b => b.plan === 'empresarial').slice(0, 8),
    []
  );
  const premium = useMemo(
    () => BUSINESSES.filter(b => b.plan === 'pro').slice(0, 8),
    []
  );
  const nuevas = useMemo(
    () => BUSINESSES.filter(b => b.plan === 'gratis').slice(0, 6),
    []
  );

  const products = useMemo(() => buildProducts(), []);
  const sponsoredProducts = useMemo(
    () => products.filter(p => p.sponsored).slice(0, 10),
    [products]
  );
  const popularProducts = useMemo(
    () => products.filter(p => !p.sponsored).slice(0, 10),
    [products]
  );

  const topCategories = useMemo(() => {
    const counts: Record<string, number> = {};
    BUSINESSES.forEach(b => { counts[b.category] = (counts[b.category] || 0) + 1; });
    return CATEGORIES
      .map(c => ({ ...c, count: counts[c.value] || 0 }))
      .filter(c => c.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 12);
  }, []);

  const stats = useMemo(() => ({
    total: BUSINESSES.length,
    verified: BUSINESSES.filter(b => b.verified).length,
    cofre: BUSINESSES.filter(b => b.cofreStatus === 'active').length,
    cities: new Set(BUSINESSES.map(b => b.city)).size,
  }), []);

  const heroSlides = [
    {
      title: 'Tiendas verificadas con COFRE',
      subtitle: 'Compra a negocios reales con seguimiento y acuerdo claro en cada pedido.',
      cta: 'Explorar tiendas',
      href: '/explorar',
      gradient: 'from-sf-blue via-blue-600 to-sf-violet',
      icon: <Shield className="h-8 w-8" />,
    },
    {
      title: 'Promociona tu tienda',
      subtitle: 'Destaca tu negocio arriba de la lista, llega a más compradores y vende más.',
      cta: 'Ver planes',
      href: '/planes',
      gradient: 'from-amber-500 via-orange-500 to-rose-500',
      icon: <Crown className="h-8 w-8" />,
    },
    {
      title: 'Pagos con protección COFRE',
      subtitle: 'El flujo piloto que organiza el acuerdo entre comprador y vendedor.',
      cta: 'Conocer COFRE',
      href: '/cofre',
      gradient: 'from-sf-teal via-teal-600 to-emerald-600',
      icon: <Lock className="h-8 w-8" />,
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/explorar?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="flex flex-col">

      {/* ═══════════════════════════════════════════════════════
          1. MARKETPLACE HERO + BIG SEARCH
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-border/60">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-background to-violet-50 dark:from-blue-950/20 dark:via-background dark:to-violet-950/20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sf-violet/8 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sf-teal/8 blur-3xl" />

        <div className="relative container mx-auto px-4 pt-10 pb-8 md:pt-14 md:pb-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0}>
              <Badge variant="secondary" className="mb-5 px-4 py-1.5 text-sm font-medium bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                <Zap className="h-3.5 w-3.5 mr-1.5" />
                Marketplace de tiendas locales · Piloto Colombia
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-5"
            >
              Encuentra tiendas reales.{' '}
              <span className="gradient-text">Compra con confianza.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-7 leading-relaxed"
            >
              {stats.total}+ negocios indexados que venden por Instagram y WhatsApp.
              Compara tiendas, mira productos y contacta con seguridad.
            </motion.p>

            {/* Big search bar */}
            <motion.form
              variants={fadeUp}
              custom={3}
              onSubmit={handleSearch}
              className="relative max-w-2xl mx-auto mb-6"
            >
              <div className="flex items-center bg-white dark:bg-card rounded-full shadow-xl shadow-sf-blue/10 border border-border/60 overflow-hidden h-14 md:h-16 focus-within:ring-2 focus-within:ring-sf-blue/30 transition-all">
                <Search className="h-5 w-5 text-muted-foreground ml-5 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar tiendas, productos, servicios..."
                  className="flex-1 h-full px-4 bg-transparent text-base outline-none placeholder:text-muted-foreground"
                  aria-label="Buscar"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="mr-2 h-10 md:h-12 px-6 md:px-8 rounded-full bg-sf-blue hover:bg-sf-blue/90 shadow-md shadow-sf-blue/20 gap-2"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Buscar</span>
                </Button>
              </div>
            </motion.form>

            {/* Popular searches */}
            <motion.div variants={fadeUp} custom={4} className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <span className="text-muted-foreground">Populares:</span>
              {['Comida', 'Moda', 'Belleza', 'Tecnología', 'Hogar'].map((term) => (
                <Link
                  key={term}
                  href={`/explorar?q=${encodeURIComponent(term)}`}
                  className="px-3 py-1 rounded-full bg-white dark:bg-card border border-border/60 text-xs font-medium hover:border-sf-blue/40 hover:text-sf-blue transition-colors"
                >
                  {term}
                </Link>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div variants={fadeUp} custom={5} className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-8 pt-6 border-t border-border/40">
              {[
                { value: `${stats.total}+`, label: 'Tiendas indexadas', icon: Store },
                { value: `${stats.verified}`, label: 'Verificadas', icon: BadgeCheck },
                { value: `${stats.cofre}`, label: 'Con COFRE', icon: Shield },
                { value: `${stats.cities}`, label: 'Ciudades', icon: MapPin },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <stat.icon className="h-4 w-4 text-sf-blue" />
                  <div className="text-left">
                    <p className="font-bold text-lg leading-none">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. CATEGORY CIRCLE BAR (horizontal scroll)
          ═══════════════════════════════════════════════════════ */}
      <section className="border-b border-border/60 bg-background">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-1">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.value}
                href={`/explorar?categoria=${encodeURIComponent(cat.value)}`}
                className="flex flex-col items-center gap-2 shrink-0 group"
              >
                <div className={cn(
                  "w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-110 group-hover:shadow-md",
                  categoryColors[cat.value] || 'bg-muted text-muted-foreground'
                )}>
                  {categoryIconMap[cat.value] || <Store className="h-5 w-5" />}
                </div>
                <span className="text-[11px] md:text-xs font-medium text-center max-w-[70px] leading-tight line-clamp-2">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. HERO CAROUSEL (promotional banners)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${heroSlide * 100}%)` }}
            >
              {heroSlides.map((slide, i) => (
                <div
                  key={i}
                  className={cn(
                    "min-w-full h-48 md:h-64 lg:h-72 bg-gradient-to-br flex items-center justify-between px-6 md:px-12 lg:px-16",
                    slide.gradient
                  )}
                >
                  <div className="text-white max-w-lg">
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-extrabold mb-2 md:mb-3">
                      {slide.title}
                    </h2>
                    <p className="text-sm md:text-base lg:text-lg text-white/90 mb-4 md:mb-6 leading-relaxed">
                      {slide.subtitle}
                    </p>
                    <Link href={slide.href}>
                      <Button size="lg" className="bg-white text-slate-900 hover:bg-white/90 gap-2 shadow-lg">
                        {slide.cta} <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                  <div className="hidden md:flex shrink-0 opacity-30">
                    <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 flex items-center justify-center text-white">
                      {slide.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel controls */}
            <button
              onClick={() => setHeroSlide((p) => (p - 1 + heroSlides.length) % heroSlides.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-black/60 transition-colors shadow-md"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => setHeroSlide((p) => (p + 1) % heroSlides.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-black/60 transition-colors shadow-md"
              aria-label="Siguiente"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroSlide(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === heroSlide ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/70"
                  )}
                  aria-label={`Ir al slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. BENEFITS STRIP
          ═══════════════════════════════════════════════════════ */}
      <section className="py-3 bg-muted/30 border-y border-border/60">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm">
            {[
              { icon: BadgeCheck, text: 'Tiendas verificadas', color: 'text-sf-blue' },
              { icon: Shield, text: 'Acuerdos con COFRE', color: 'text-sf-teal' },
              { icon: MapPin, text: 'Negocios locales', color: 'text-sf-green' },
              { icon: Zap, text: 'Contacto directo por WhatsApp', color: 'text-sf-violet' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                <item.icon className={cn("h-4 w-4", item.color)} />
                <span className="font-medium text-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. TIENDAS DESTACADAS (plan empresarial = gold badge)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            {/* Section header */}
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="h-5 w-5 text-amber-500" />
                  <Badge className="gold-gradient text-white border-0 text-xs">Destacado</Badge>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Tiendas Destacadas</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Negocios con plan Empresarial — promoción paga, máxima visibilidad
                </p>
              </div>
              <Link href="/explorar?plan=empresarial" className="hidden sm:flex items-center gap-1 text-sm font-medium text-sf-blue hover:underline shrink-0">
                Ver todas <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            {/* Grid */}
            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {destacadas.map((business) => (
                <motion.div key={business.id} variants={fadeUp}>
                  <BusinessCard business={business} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 text-center sm:hidden">
              <Link href="/explorar?plan=empresarial">
                <Button variant="outline" className="gap-2">
                  Ver todas <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. PRODUCTOS PATROCINADOS (sponsored = pro/empresarial)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <Badge className="bg-orange-500 text-white border-0 text-xs">Patrocinado</Badge>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Productos Destacados</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Productos de tiendas Pro y Empresarial
                </p>
              </div>
            </motion.div>

            {/* Product grid */}
            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {sponsoredProducts.map((product) => (
                <motion.div key={product.id} variants={fadeUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. CATEGORÍAS POPULARES
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">Explora por categorías</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Encuentra tiendas por tipo de producto o servicio
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
              {topCategories.map((cat) => (
                <motion.div key={cat.value} variants={fadeUp}>
                  <Link
                    href={`/explorar?categoria=${encodeURIComponent(cat.value)}`}
                    className="block group"
                  >
                    <Card className="overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all border-border/50">
                      <CardContent className="p-4 flex items-center gap-3">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                          categoryColors[cat.value] || 'bg-muted text-muted-foreground'
                        )}>
                          {categoryIconMap[cat.value] || <Store className="h-5 w-5" />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm leading-tight line-clamp-1">{cat.label}</p>
                          <p className="text-xs text-muted-foreground">{cat.count} tiendas</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          8. PRODUCTOS POPULARES (organic)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-sf-blue" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Productos populares</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Lo más buscado en el marketplace
                </p>
              </div>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
              {popularProducts.map((product) => (
                <motion.div key={product.id} variants={fadeUp}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          9. TIENDAS PREMIUM (plan pro = violet badge)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-sf-violet" />
                  <Badge className="tech-gradient text-white border-0 text-xs">Premium</Badge>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Tiendas Premium</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Negocios con plan Pro — mejor posición y visibilidad
                </p>
              </div>
              <Link href="/explorar?plan=pro" className="hidden sm:flex items-center gap-1 text-sm font-medium text-sf-violet hover:underline shrink-0">
                Ver todas <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {premium.map((business) => (
                <motion.div key={business.id} variants={fadeUp}>
                  <BusinessCard business={business} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 text-center sm:hidden">
              <Link href="/explorar?plan=pro">
                <Button variant="outline" className="gap-2">
                  Ver todas <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          10. COFRE BANNER (bridge to /cofre)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-sf-teal via-teal-700 to-teal-900 shadow-xl">
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='3' cy='3' r='1.5' fill='%23ffffff' fill-opacity='0.3'/%3E%3C/svg%3E")`,
                }} />
                <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-teal-400/10 blur-3xl" />

                <div className="relative p-6 md:p-10 lg:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                      <Lock className="h-5 w-5 text-teal-200" />
                      <Badge className="bg-white/15 text-white border-0 text-xs backdrop-blur-sm">COFRE · Piloto</Badge>
                    </div>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-3">
                      Compra con acuerdo claro y seguimiento
                    </h2>
                    <p className="text-teal-100/90 text-sm md:text-base mb-6 max-w-xl mx-auto md:mx-0 leading-relaxed">
                      COFRE organiza el acuerdo entre comprador y vendedor: pago simulado,
                      entrega visible y recibo para ambos. Sin sorpresas.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                      <Link href="/cofre">
                        <Button size="lg" className="bg-white text-teal-800 hover:bg-white/90 gap-2 shadow-lg">
                          Conocer COFRE <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link href="/cofre#simulador">
                        <Button size="lg" variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 gap-2">
                          Probar simulación
                        </Button>
                      </Link>
                    </div>
                  </div>

                  {/* Visual mockup */}
                  <div className="shrink-0 hidden md:block">
                    <div className="w-64 lg:w-72 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-xl">
                      <div className="flex items-center gap-2 pb-3 border-b border-white/10 mb-3">
                        <div className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center">
                          <Shield className="h-3.5 w-3.5 text-white" />
                        </div>
                        <span className="text-sm font-bold text-white">COFRE</span>
                        <Badge className="ml-auto bg-green-500/30 text-green-100 border-0 text-[10px]">Activo</Badge>
                      </div>
                      <div className="space-y-2">
                        {[
                          { label: 'Acuerdo', status: 'done' },
                          { label: 'Pago simulado', status: 'done' },
                          { label: 'Entrega', status: 'current' },
                          { label: 'Confirmación', status: 'pending' },
                        ].map((step) => (
                          <div key={step.label} className="flex items-center gap-2">
                            <div className={cn(
                              "w-2 h-2 rounded-full",
                              step.status === 'done' && 'bg-green-400',
                              step.status === 'current' && 'bg-amber-400 animate-pulse',
                              step.status === 'pending' && 'bg-white/30'
                            )} />
                            <span className={cn(
                              "text-xs",
                              step.status === 'pending' ? 'text-white/40' : 'text-white/90'
                            )}>
                              {step.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          11. TIENDAS NUEVAS (plan gratis = organic)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-6 md:mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="h-5 w-5 text-sf-green" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Tiendas nuevas</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Negocios recién indexados en el marketplace
                </p>
              </div>
              <Link href="/explorar" className="hidden sm:flex items-center gap-1 text-sm font-medium text-sf-green hover:underline shrink-0">
                Ver todas <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
              {nuevas.map((business) => (
                <motion.div key={business.id} variants={fadeUp}>
                  <BusinessCard business={business} compact />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          12. CTA VENDEDOR (promote your store)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="max-w-5xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div variants={fadeUp}>
                <Badge className="mb-4 gold-gradient text-white border-0 gap-1.5">
                  <Crown className="h-3.5 w-3.5" /> Para vendedores
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  ¿Tienes un negocio?{' '}
                  <span className="gradient-text-gold">Indexa tu tienda gratis</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Registra tu negocio en SOCIAL FINDER y llega a más compradores.
                  Empieza gratis y mejora a Pro o Empresarial cuando quieras destacarte.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    'Publicación gratis de tu tienda y productos',
                    'Apareces en el marketplace y en búsquedas',
                    'Contacto directo por WhatsApp e Instagram',
                    'Plan Pro: mayor visibilidad y prioridad',
                    'Plan Empresarial: destacado arriba de la lista',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-sf-gold shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/registro">
                    <Button size="lg" className="gold-gradient text-white gap-2 shadow-lg shadow-sf-gold/25">
                      Registrar mi negocio <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/planes">
                    <Button size="lg" variant="outline" className="gap-2 border-sf-gold/40 text-sf-gold hover:bg-sf-gold/5">
                      Ver planes
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} custom={1}>
                <Card className="border-sf-gold/20 shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-base mb-4">Compara planes</h3>
                    <div className="space-y-3">
                      {[
                        { plan: 'Gratis', price: '$0', color: 'bg-muted text-muted-foreground', features: 'Tienda indexada, productos básicos' },
                        { plan: 'Pro', price: '$29.900/mes', color: 'tech-gradient text-white', features: 'Mayor visibilidad, badge Premium', badge: 'Premium' },
                        { plan: 'Empresarial', price: '$89.900/mes', color: 'gold-gradient text-white', features: 'Destacado arriba, badge oro', badge: 'Destacado' },
                      ].map((p) => (
                        <div key={p.plan} className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:border-sf-gold/30 transition-colors">
                          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", p.color)}>
                            <span className="text-xs font-bold">{p.plan.charAt(0)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-sm">{p.plan}</p>
                              {p.badge && (
                                <Badge className={cn("text-[9px] border-0", p.color)}>{p.badge}</Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-1">{p.features}</p>
                          </div>
                          <p className="font-bold text-sm shrink-0">{p.price}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-4 text-center">
                      Precios de demostración · Piloto MVP
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          13. CTA FINAL
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp}>
              <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Search className="h-7 w-7 text-white" />
              </div>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4"
            >
              Empieza a explorar.{' '}
              <span className="gradient-text">Encuentra. Confía. Compra.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed"
            >
              Miles de tiendas locales esperándote. Busca, compara y contacta con seguridad.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/explorar">
                <Button size="lg" className="gap-2 text-base px-8 h-12 bg-sf-blue hover:bg-sf-blue/90 shadow-lg shadow-sf-blue/25 w-full sm:w-auto">
                  <Search className="h-4 w-4" />
                  Explorar tiendas
                </Button>
              </Link>
              <Link href="/nosotros">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8 h-12 border-sf-violet/40 text-sf-violet hover:bg-sf-violet/5 w-full sm:w-auto">
                  <Info className="h-4 w-4" />
                  Conócenos
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ProductCard Component — marketplace-style product card
   ═══════════════════════════════════════════════════════════ */
function ProductCard({ product }: { product: MarketplaceProduct }) {
  return (
    <Link href={`/negocio/${product.businessSlug}`} className="block group">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 hover:-translate-y-0.5 h-full">
        {/* Product image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {/* Sponsored badge */}
          {product.sponsored && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-orange-500/90 text-white border-0 text-[9px] font-bold backdrop-blur-sm gap-0.5">
                <Flame className="h-2.5 w-2.5" /> Patrocinado
              </Badge>
            </div>
          )}
          {/* Discount badge */}
          {product.oldPrice && (
            <div className="absolute top-2 right-2">
              <Badge className="bg-red-500/90 text-white border-0 text-[9px] font-bold backdrop-blur-sm">
                -{Math.round((1 - product.price / product.oldPrice) * 100)}%
              </Badge>
            </div>
          )}
          {/* COFRE badge */}
          {product.businessCofre === 'active' && (
            <div className="absolute bottom-2 left-2">
              <CofreBadge size="sm" status="active" />
            </div>
          )}
        </div>

        {/* Product info */}
        <CardContent className="p-3">
          {/* Price */}
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="font-bold text-base text-foreground">{formatCOP(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-muted-foreground line-through">{formatCOP(product.oldPrice)}</span>
            )}
          </div>

          {/* Title */}
          <p className="text-xs text-foreground line-clamp-2 mb-1.5 leading-tight min-h-[2rem]">
            {product.title}
          </p>

          {/* Store name */}
          <div className="flex items-center gap-1 mb-1.5">
            <StoreIcon className="h-3 w-3 text-muted-foreground shrink-0" />
            <span className="text-[11px] text-muted-foreground truncate">{product.businessName}</span>
          </div>

          {/* Bottom row: shipping + city */}
          <div className="flex items-center justify-between gap-1">
            {product.freeShipping ? (
              <span className="flex items-center gap-0.5 text-[10px] text-sf-green font-medium">
                <Truck className="h-3 w-3" /> Envío
              </span>
            ) : (
              <span className="text-[10px] text-muted-foreground">Sin envío</span>
            )}
            <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
              <MapPin className="h-3 w-3" /> {product.businessCity}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
