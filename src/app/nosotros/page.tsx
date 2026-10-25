'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Search, Shield, TrendingUp, Users, ArrowRight, Star, MapPin,
  ChevronRight, Lock, Eye, Sprout, Phone, Instagram, MessageCircle,
  AlertTriangle, CheckCircle2, Store, BarChart3, GraduationCap,
  Trophy, Wallet, Zap, Handshake, BookOpen, BadgeCheck, Package,
  Truck, Clock, CreditCard, Globe, Rocket,
  Smartphone, Camera, Award, LineChart, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BusinessCard } from '@/components/shared/business-card';
import { BUSINESSES } from '@/data/mock-data';
import { CATEGORIES } from '@/lib/types';

/* ───────── Animation helpers ───────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ───────── Derived data ───────── */
const featuredBusinesses = BUSINESSES
  .filter(b => b.verified && b.trustScore >= 85)
  .sort((a, b) => b.trustScore - a.trustScore)
  .slice(0, 6);

const cofreCount = BUSINESSES.filter(b => b.cofreStatus === 'active').length;
const verifiedCount = BUSINESSES.filter(b => b.verified).length;
const cityCount = new Set(BUSINESSES.map(b => b.city)).size;

/* ───────── Category icon map ───────── */
const categoryIcons: Record<string, React.ReactNode> = {
  moda: <Store className="h-5 w-5" />,
  belleza: <Sprout className="h-5 w-5" />,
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

const categoryGradients = [
  'from-blue-500/15 to-violet-500/10',
  'from-pink-500/15 to-rose-500/10',
  'from-amber-500/15 to-orange-500/10',
  'from-cyan-500/15 to-teal-500/10',
  'from-emerald-500/15 to-green-500/10',
  'from-red-500/15 to-pink-500/10',
  'from-indigo-500/15 to-blue-500/10',
  'from-teal-500/15 to-emerald-500/10',
  'from-gray-500/15 to-slate-500/10',
  'from-violet-500/15 to-purple-500/10',
  'from-sky-500/15 to-cyan-500/10',
  'from-fuchsia-500/15 to-pink-500/10',
  'from-orange-500/15 to-amber-500/10',
  'from-lime-500/15 to-green-500/10',
  'from-slate-500/15 to-zinc-500/10',
  'from-purple-500/15 to-fuchsia-500/10',
];

/* ───────── Component ───────── */
export default function NosotrosPage() {
  const cities = useMemo(() => [...new Set(BUSINESSES.map(b => b.city))], []);

  const topCategories = useMemo(() => {
    const counts: Record<string, number> = {};
    BUSINESSES.forEach(b => { counts[b.category] = (counts[b.category] || 0) + 1; });
    return CATEGORIES
      .map(c => ({ ...c, count: counts[c.value] || 0 }))
      .sort((a, b) => b.count - a.count);
  }, []);

  return (
    <div className="flex flex-col">

      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* Transparent decorative background image */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay">
          <Image
            src="/hero-bg-social.png"
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
        <div className="absolute inset-0 hero-gradient opacity-[0.06]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-sf-violet/5 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sf-teal/5 blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="relative container mx-auto px-4 pt-14 pb-16 md:pt-20 md:pb-24">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0}>
              <Badge variant="secondary" className="mb-5 px-4 py-1.5 text-sm font-medium bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                <Zap className="h-3.5 w-3.5 mr-1.5" />
                Acerca de SOCIAL FINDER
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-5"
            >
              Construimos confianza para el{' '}
              <span className="gradient-text">comercio social en Latinoamérica.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              Somos la plataforma que organiza negocios que venden por Instagram, WhatsApp y redes
              sociales para que compradores los encuentren, comparen y contacten con más seguridad.
              Conoce nuestra historia, misión y cómo estamos transformando el comercio social.
            </motion.p>

            {/* 3 CTAs */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
            >
              <Link href="/explorar">
                <Button size="lg" className="gap-2 text-base px-7 h-12 bg-sf-blue hover:bg-sf-blue/90 shadow-lg shadow-sf-blue/25 w-full sm:w-auto">
                  <Search className="h-4 w-4" />
                  Buscar Negocios
                </Button>
              </Link>
              <Link href="/registro">
                <Button size="lg" variant="outline" className="gap-2 text-base px-7 h-12 border-sf-violet/40 text-sf-violet hover:bg-sf-violet/5 w-full sm:w-auto">
                  <Store className="h-4 w-4" />
                  Registrar mi Negocio
                </Button>
              </Link>
              <Link href="/cofre">
                <Button size="lg" variant="outline" className="gap-2 text-base px-7 h-12 border-sf-teal/40 text-sf-teal hover:bg-sf-teal/5 w-full sm:w-auto">
                  <Lock className="h-4 w-4" />
                  Conocer COFRE
                </Button>
              </Link>
            </motion.div>

            {/* Social proof hints */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="flex items-center justify-center gap-4 mt-6 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" /> WhatsApp
              </span>
              <span className="flex items-center gap-1.5">
                <Instagram className="h-3.5 w-3.5" /> Instagram
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5" /> Redes Sociales
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          1. PROBLEMA DEL COMERCIO SOCIAL
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 border-y bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <Badge variant="secondary" className="mb-2 bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20">
                <AlertTriangle className="h-3.5 w-3.5 mr-1" /> El Problema
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                El comercio social tiene un problema de{' '}
                <span className="text-red-600 dark:text-red-400">confianza</span>
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Millones de negocios en Latinoamérica venden por redes sociales, pero ni compradores ni vendedores tienen herramientas de protección.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {[
                {
                  icon: Search,
                  title: 'No se encuentran',
                  desc: 'Los negocios están dispersos entre historias de Instagram, estados de WhatsApp y mensajes que se pierden.',
                  color: 'text-sf-blue',
                  bg: 'bg-sf-blue/10',
                },
                {
                  icon: Shield,
                  title: 'No hay confianza',
                  desc: '¿Cómo saber si un vendedor de Instagram es confiable? No hay scores, verificaciones ni garantías.',
                  color: 'text-sf-violet',
                  bg: 'bg-sf-violet/10',
                },
                {
                  icon: Wallet,
                  title: 'El dinero queda expuesto',
                  desc: 'Transferir dinero sin protección es el riesgo más grande. Sin escrow, sin garantía de entrega, sin respaldo.',
                  color: 'text-red-600 dark:text-red-400',
                  bg: 'bg-red-500/10',
                },
              ].map((item, i) => (
                <motion.div key={item.title} variants={fadeUp} custom={i}>
                  <Card className="h-full border-border/50 hover:shadow-lg transition-smooth group">
                    <CardContent className="p-5">
                      <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <item.icon className={`h-5 w-5 ${item.color}`} />
                      </div>
                      <h3 className="font-bold text-base mb-1.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. CÓMO FUNCIONA SOCIAL FINDER
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <Badge variant="secondary" className="mb-2 bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                <Rocket className="h-3.5 w-3.5 mr-1" /> Cómo Funciona
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                Tres pasos para <span className="gradient-text">encontrar y confiar</span>
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  step: 1,
                  icon: Search,
                  title: 'Busca',
                  desc: 'Encuentra negocios por ciudad, categoría o nombre. Compara precios, reseñas y scores de confianza.',
                  gradient: 'from-sf-blue to-blue-400',
                },
                {
                  step: 2,
                  icon: BadgeCheck,
                  title: 'Verifica',
                  desc: 'Revisa el Trust Score, las badges de verificación y el estado COFRE antes de contactar al negocio.',
                  gradient: 'from-sf-violet to-purple-400',
                },
                {
                  step: 3,
                  icon: Handshake,
                  title: 'Compra seguro',
                  desc: 'Contacta por WhatsApp o usa COFRE para simular un pago protegido hasta que confirmes la entrega (piloto).',
                  gradient: 'from-sf-teal to-teal-400',
                },
              ].map((item, i) => (
                <motion.div key={item.step} variants={fadeUp} custom={i}>
                  <Card className="h-full text-center border-border/50 hover:shadow-lg transition-smooth group">
                    <CardContent className="p-6">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                        <item.icon className="h-7 w-7 text-white" />
                      </div>
                      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-muted text-sm font-bold mb-2">
                        {item.step}
                      </div>
                      <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. BÚSQUEDA DESTACADA POR CIUDAD / CATEGORÍA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12 md:py-16 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-8">
              <h3 className="text-xl md:text-2xl font-bold">
                Disponible en <span className="gradient-text">{cityCount} ciudades</span> de Colombia (datos piloto)
              </h3>
              <p className="text-sm text-muted-foreground mt-1">Haz clic en una ciudad para ver negocios disponibles</p>
            </motion.div>

            <motion.div variants={fadeUp} custom={1} className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
              {cities.map((city) => (
                <Link key={city} href={`/explorar?ciudad=${encodeURIComponent(city)}`}>
                  <Badge
                    variant="outline"
                    className="px-3 py-1.5 text-sm hover:bg-sf-blue/5 hover:border-sf-blue/30 hover:text-sf-blue cursor-pointer transition-smooth"
                  >
                    <MapPin className="h-3 w-3 mr-1" />
                    {city}
                  </Badge>
                </Link>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. CATEGORÍAS POPULARES
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-8">
              <div>
                <Badge variant="secondary" className="mb-2 bg-sf-violet/10 text-sf-violet border-sf-violet/20">
                  <Package className="h-3.5 w-3.5 mr-1" /> Categorías
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold">Categorías populares</h2>
                <p className="text-muted-foreground mt-1">Encuentra lo que buscas por tipo de negocio</p>
              </div>
              <Link href="/explorar" className="hidden sm:flex items-center gap-1 text-sf-blue hover:underline text-sm font-medium shrink-0">
                Ver todas <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
            >
              {topCategories.map((cat, i) => (
                <motion.div key={cat.value} variants={fadeUp} custom={i}>
                  <Link href={`/explorar?categoria=${encodeURIComponent(cat.value)}`}>
                    <Card className="h-full border-border/50 hover:shadow-lg transition-smooth group cursor-pointer overflow-hidden">
                      <CardContent className="p-4 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${categoryGradients[i % categoryGradients.length]} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                          <span className="text-sf-blue dark:text-blue-400">
                            {categoryIcons[cat.value] || <Store className="h-5 w-5" />}
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-sm leading-tight line-clamp-1 group-hover:text-sf-blue transition-smooth">{cat.label}</h3>
                          <p className="text-[11px] text-muted-foreground">{cat.count} negocios</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 text-center sm:hidden">
              <Link href="/explorar">
                <Button variant="outline" className="gap-2">
                  Ver todas las categorías <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. NEGOCIOS DESTACADOS
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-8">
              <div>
                <Badge variant="secondary" className="mb-2 bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                  <Star className="h-3.5 w-3.5 mr-1" /> Destacados
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold">Negocios destacados</h2>
                <p className="text-muted-foreground mt-1">
                  {verifiedCount} negocios destacados del piloto (demo)
                </p>
              </div>
              <Link href="/explorar" className="hidden sm:flex items-center gap-1 text-sf-blue hover:underline text-sm font-medium shrink-0">
                Ver todos <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {featuredBusinesses.map((business, i) => (
                <motion.div key={business.id} variants={fadeUp} custom={i}>
                  <BusinessCard business={business} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 text-center sm:hidden">
              <Link href="/explorar">
                <Button variant="outline" className="gap-2">
                  Ver todos los negocios <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. COFRE COMO CAPA DE CONFIANZA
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
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Left: Content */}
              <motion.div variants={fadeUp}>
                <Badge className="mb-4 cofre-gradient text-white border-0 gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> COFRE
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  La capa de confianza para{' '}
                  <span className="gradient-text-cofre">comercio social</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  COFRE es el sistema de protección de transacciones de SOCIAL FINDER.
                  En el piloto COFRE, el flujo simula que tu pago queda protegido hasta que confirmes lo que compraste.
                  Validación de confianza para compras digitales.
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    'El comprador simula el pago a COFRE',
                    'El vendedor envía el producto o servicio',
                    'El comprador confirma la recepción',
                    'COFRE simula la liberación del pago al vendedor',
                  ].map((step, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <span className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
                <Link href="/cofre">
                  <Button className="cofre-gradient text-white gap-2 shadow-lg shadow-sf-teal/25">
                    Conocer más sobre COFRE <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>

              {/* Right: Visual */}
              <motion.div variants={fadeUp} custom={1}>
                <Card className="border-sf-teal/20 shadow-xl">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 rounded-2xl cofre-gradient flex items-center justify-center mx-auto mb-3">
                        <Lock className="h-7 w-7 text-white" />
                      </div>
                      <h3 className="font-bold text-lg">Transacción Protegida</h3>
                      <p className="text-sm text-muted-foreground">Ejemplo ilustrativo de compra con COFRE</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
                        <div className="w-10 h-10 rounded-full bg-sf-blue flex items-center justify-center text-white text-sm font-bold shrink-0">C</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">Comprador paga</p>
                          <p className="text-xs text-muted-foreground">$85.000 COP</p>
                        </div>
                        <Badge variant="secondary" className="bg-sf-blue/10 text-sf-blue text-xs">Pagado</Badge>
                      </div>

                      <div className="flex justify-center">
                        <div className="w-10 h-10 rounded-full cofre-gradient flex items-center justify-center">
                          <Shield className="h-5 w-5 text-white" />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/30">
                        <div className="w-10 h-10 rounded-full bg-sf-teal flex items-center justify-center text-white text-sm font-bold shrink-0">V</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">Vendedor recibe</p>
                          <p className="text-xs text-muted-foreground">Después de confirmación</p>
                        </div>
                        <Badge variant="secondary" className="bg-sf-teal/10 text-sf-teal text-xs">Protegido</Badge>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t flex items-center justify-center gap-2 text-sm text-sf-teal font-medium">
                      <Star className="h-4 w-4 fill-sf-teal" />
                      {cofreCount} negocios con COFRE activo
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. BENEFICIOS PARA NEGOCIOS
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <Badge variant="secondary" className="mb-2 bg-sf-green/10 text-sf-green border-sf-green/20">
                <Store className="h-3.5 w-3.5 mr-1" /> Para Negocios
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                Crece fuera del <span className="gradient-text-growth">algoritmo</span>
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Deja de depender solo de las redes sociales. SOCIAL FINDER te da herramientas para que compradores te encuentren y confíen.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {[
                { icon: Eye, title: 'Visibilidad real', desc: 'Aparece donde compradores te buscan activamente, no donde el algoritmo decide mostrarte.', gradient: 'from-sf-blue to-blue-400' },
                { icon: BadgeCheck, title: 'Verificación de identidad', desc: 'Demuestra que eres un negocio real. Badge Verificado y Trust Score construyen credibilidad.', gradient: 'from-sf-violet to-purple-400' },
                { icon: Lock, title: 'COFRE para tus ventas', desc: 'Ofrece a tus compradores protección en el pago. Transacciones seguras que generan más ventas.', gradient: 'from-sf-teal to-teal-400' },
                { icon: BarChart3, title: 'Estadísticas de tu perfil', desc: 'Sabe cuántos te visitan, de dónde son y qué buscan. Datos para tomar mejores decisiones.', gradient: 'from-sf-green to-emerald-400' },
                { icon: GraduationCap, title: 'Academia de crecimiento', desc: 'Recursos, guías y mentorías para mejorar tu presencia digital y aumentar tus ventas.', gradient: 'from-sf-gold to-amber-400' },
                { icon: Trophy, title: 'Premios y reconocimiento', desc: 'Los mejores negocios son premiados. Destaca y gana visibilidad con los Premios SF.', gradient: 'from-sf-blue to-sf-violet' },
              ].map((item, i) => (
                <motion.div key={item.title} variants={fadeUp} custom={i}>
                  <Card className="h-full border-border/50 hover:shadow-lg transition-smooth group">
                    <CardContent className="p-5">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <item.icon className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="font-bold text-base mb-1.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 text-center">
              <Link href="/registro">
                <Button size="lg" className="gap-2 bg-sf-green hover:bg-sf-green/90 shadow-lg shadow-sf-green/25">
                  <Store className="h-4 w-4" /> Registrar mi negocio <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          8. BENEFICIOS PARA COMPRADORES
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <Badge variant="secondary" className="mb-2 bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                <Users className="h-3.5 w-3.5 mr-1" /> Para Compradores
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                Compra con <span className="gradient-text-trust">más seguridad</span>
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Encuentra negocios reales, compara opciones y protégete con COFRE antes de pagar.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
              {[
                { icon: Search, title: 'Encuentra fácil', desc: 'Busca por ciudad, categoría o nombre. Un solo lugar para todos los negocios de redes sociales.', gradient: 'from-sf-blue to-blue-400' },
                { icon: BarChart3, title: 'Compara con datos', desc: 'Trust Score, reseñas, badges y historial. Decide con mejor información.', gradient: 'from-sf-violet to-purple-400' },
                { icon: Shield, title: 'COFRE te protege (piloto)', desc: 'El flujo simula que tu pago queda protegido hasta que confirmes la entrega. Validación de confianza.', gradient: 'from-sf-teal to-teal-400' },
                { icon: MessageCircle, title: 'Contacto directo', desc: 'WhatsApp, Instagram o teléfono. Tú eliges cómo contactar al negocio sin intermediarios.', gradient: 'from-sf-green to-emerald-400' },
              ].map((item, i) => (
                <motion.div key={item.title} variants={fadeUp} custom={i}>
                  <Card className="h-full border-border/50 hover:shadow-lg transition-smooth group text-center">
                    <CardContent className="p-5">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold text-base mb-1.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 text-center">
              <Link href="/explorar">
                <Button size="lg" className="gap-2 bg-sf-blue hover:bg-sf-blue/90 shadow-lg shadow-sf-blue/25">
                  <Search className="h-4 w-4" /> Buscar Negocios <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          9. PLANES
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-10">
              <Badge variant="secondary" className="mb-2 bg-sf-gold/10 text-sf-gold border-sf-gold/20">
                <CreditCard className="h-3.5 w-3.5 mr-1" /> Planes
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                Un plan para cada <span className="gradient-text-gold">etapa</span>
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Empieza gratis y crece con herramientas profesionales. Precios en pesos colombianos.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Gratis */}
              <motion.div variants={fadeUp} custom={0}>
                <Card className="h-full border-border/50">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-lg">Gratis</h3>
                      <p className="text-sm text-muted-foreground">Para empezar a mostrarte</p>
                    </div>
                    <div className="mb-4">
                      <span className="text-3xl font-extrabold">$0</span>
                      <span className="text-sm text-muted-foreground"> /mes</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {['Perfil de negocio', 'Hasta 3 fotos', 'Aparecer en búsquedas (básico)', 'Estadísticas básicas'].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-sf-green shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/registro" className="block">
                      <Button variant="outline" className="w-full">Empezar gratis</Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Pro */}
              <motion.div variants={fadeUp} custom={1}>
                <Card className="h-full border-sf-violet/30 shadow-xl relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="tech-gradient text-white border-0 px-3 py-0.5">Popular</Badge>
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-lg">Pro</h3>
                      <p className="text-sm text-muted-foreground">Para negocios en crecimiento</p>
                    </div>
                    <div className="mb-4">
                      <span className="text-3xl font-extrabold">$49.900</span>
                      <span className="text-sm text-muted-foreground"> /mes</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {['Todo lo de Gratis', 'Verificación + Badge Verificado', 'Hasta 15 fotos', 'Búsqueda destacada', 'COFRE (5/mes)', 'Estadísticas avanzadas'].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-sf-violet shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/planes" className="block">
                      <Button className="w-full tech-gradient text-white">Elegir Pro</Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Empresarial */}
              <motion.div variants={fadeUp} custom={2}>
                <Card className="h-full border-sf-gold/30 shadow-xl">
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-lg">Empresarial</h3>
                      <p className="text-sm text-muted-foreground">Para negocios consolidados</p>
                    </div>
                    <div className="mb-4">
                      <span className="text-3xl font-extrabold">$89.900</span>
                      <span className="text-sm text-muted-foreground"> /mes</span>
                    </div>
                    <ul className="space-y-2.5 mb-6">
                      {['Todo lo de Pro', 'Fotos ilimitadas', 'Búsqueda prioritaria', 'COFRE ilimitado', 'Badges empresariales', 'Asesor personalizado'].map(f => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-sf-gold shrink-0" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Link href="/planes" className="block">
                      <Button className="w-full gold-gradient text-white">Elegir Empresarial</Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-6 text-center">
              <Link href="/planes" className="text-sm text-muted-foreground hover:text-sf-blue transition-smooth inline-flex items-center gap-1">
                Ver comparación completa de planes <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          10. ACADEMIA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
              <motion.div variants={fadeUp}>
                <Badge variant="secondary" className="mb-3 bg-sf-violet/10 text-sf-violet border-sf-violet/20">
                  <BookOpen className="h-3.5 w-3.5 mr-1" /> Academia SF
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Aprende a <span className="gradient-text-tech">vender mejor</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  La Academia SOCIAL FINDER ofrece recursos prácticos para que mejores tu presencia digital,
                  aumentes tus ventas y construyas una marca confiable. Cursos, guías y mentorías
                  diseñados para negocios que venden por redes sociales.
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    'Guías de fotografía para redes sociales',
                    'Estrategias de WhatsApp Business',
                    'Cómo construir confianza con compradores',
                    'Precios y costos para emprendedores',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-sf-violet shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/academia">
                  <Button variant="outline" className="gap-2 border-sf-violet/40 text-sf-violet hover:bg-sf-violet/5">
                    <GraduationCap className="h-4 w-4" /> Ir a la Academia
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} custom={1}>
                <Card className="border-sf-violet/20 shadow-xl">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { icon: BookOpen, title: 'Curso: Vende por WhatsApp', level: 'Principiante', duration: '2 horas', color: 'text-sf-blue', bg: 'bg-sf-blue/10' },
                        { icon: Camera, title: 'Fotografía de productos con celular', level: 'Intermedio', duration: '1.5 horas', color: 'text-sf-violet', bg: 'bg-sf-violet/10' },
                        { icon: LineChart, title: 'Pricing para emprendedores', level: 'Avanzado', duration: '3 horas', color: 'text-sf-green', bg: 'bg-sf-green/10' },
                      ].map((course) => (
                        <div key={course.title} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 group cursor-pointer hover:bg-muted transition-smooth">
                          <div className={`w-10 h-10 rounded-xl ${course.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                            <course.icon className={`h-5 w-5 ${course.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium line-clamp-1">{course.title}</p>
                            <p className="text-xs text-muted-foreground">{course.level} · {course.duration}</p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-4">+ Más recursos disponibles en la Academia</p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          11. PREMIOS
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
              <Badge variant="secondary" className="mb-3 bg-sf-gold/10 text-sf-gold border-sf-gold/20">
                <Trophy className="h-3.5 w-3.5 mr-1" /> Premios SF
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeUp} custom={1} className="text-2xl md:text-3xl font-bold mb-4">
              Los mejores negocios merecen <span className="gradient-text-gold">reconocimiento</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground mb-8 leading-relaxed">
              Los Premios SOCIAL FINDER destacan a los negocios con mejor servicio, mayor confianza
              y compromiso con la comunidad. Ser premiado aumenta tu visibilidad y credibilidad.
            </motion.p>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Award, title: 'Excelencia', desc: 'Calificación 4.8+ con mínimo 10 reseñas', gradient: 'from-sf-gold to-amber-400' },
                { icon: TrendingUp, title: 'Top Ventas', desc: 'Alto volumen de transacciones completadas', gradient: 'from-sf-green to-emerald-400' },
                { icon: Heart, title: 'Impacto Social', desc: 'Compromiso con la comunidad local', gradient: 'from-sf-blue to-blue-400' },
              ].map((award, i) => (
                <motion.div key={award.title} variants={fadeUp} custom={i}>
                  <Card className="border-border/50">
                    <CardContent className="p-5 text-center">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${award.gradient} flex items-center justify-center mx-auto mb-3`}>
                        <award.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold text-base mb-1">{award.title}</h3>
                      <p className="text-xs text-muted-foreground">{award.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} custom={3}>
              <Link href="/premios">
                <Button variant="outline" className="gap-2 border-sf-gold/40 text-sf-gold hover:bg-sf-gold/5">
                  <Trophy className="h-4 w-4" /> Ver Premios
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          12. OPORTUNIDAD DE INVERSIÓN
          ═══════════════════════════════════════════════════════ */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div variants={fadeUp}>
                <Badge className="mb-4 gold-gradient text-white border-0 gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5" /> Inversión
                </Badge>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Invierte en el futuro del{' '}
                  <span className="gradient-text-gold">comercio social</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  SOCIAL FINDER está resolviendo un problema real: millones de negocios en
                  Latinoamérica venden por redes sociales sin infraestructura de confianza.
                  Estamos construyendo la solución.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    'Mercado proyectado: comercio social en LatAm',
                    'Modelo de ingresos: suscripciones + COFRE',
                    'Piloto activo en Colombia',
                    'Equipo con experiencia en tech y comercio',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-sf-gold shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/invertir">
                  <Button
                    size="lg"
                    className="gold-gradient text-white gap-2 shadow-lg shadow-sf-gold/25"
                  >
                    Conoce la oportunidad <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} custom={1}>
                <Card className="border-sf-gold/20 shadow-xl">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-base mb-4">Métricas del piloto</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Negocios registrados', value: `${BUSINESSES.length}+`, icon: Store },
                        { label: 'Ciudades activas', value: `${cityCount}`, icon: MapPin },
                        { label: 'Negocios con COFRE', value: `${cofreCount}`, icon: Shield },
                        { label: 'Negocios verificados', value: `${verifiedCount}`, icon: BadgeCheck },
                      ].map((metric) => (
                        <div key={metric.label} className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-sf-gold/10 flex items-center justify-center shrink-0">
                            <metric.icon className="h-4 w-4 text-sf-gold" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-muted-foreground">{metric.label}</p>
                          </div>
                          <p className="font-bold text-lg">{metric.value}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-4 text-center">Datos del piloto proyectado · Demo MVP</p>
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
      <section className="py-16 md:py-24 bg-muted/20 border-y">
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
              Únete a la red de{' '}
              <span className="gradient-text">comercio social confiable</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed"
            >
              Ya seas comprador buscando negocios confiables o vendedor queriendo crecer
              fuera del algoritmo, SOCIAL FINDER es tu plataforma. Explora el marketplace
              o promociona tu tienda con nosotros.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/explorar">
                <Button size="lg" className="gap-2 text-base px-8 h-12 bg-sf-blue hover:bg-sf-blue/90 shadow-lg shadow-sf-blue/25 w-full sm:w-auto">
                  <Search className="h-4 w-4" />
                  Buscar Negocios
                </Button>
              </Link>
              <Link href="/registro">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8 h-12 border-sf-green/40 text-sf-green hover:bg-sf-green/5 w-full sm:w-auto">
                  <Store className="h-4 w-4" />
                  Registrar mi Negocio
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
