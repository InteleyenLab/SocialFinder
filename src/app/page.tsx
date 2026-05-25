'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Search, Shield, TrendingUp, Users, ArrowRight, Star, MapPin,
  ChevronRight, Lock, Eye, Sprout, Community, Sparkles, Phone,
  Instagram, MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BusinessCard } from '@/components/shared/business-card';
import { BUSINESSES } from '@/data/mock-data';

/* ───────── Animation helpers ───────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ───────── Data ───────── */
const featuredBusinesses = BUSINESSES
  .filter(b => b.verified && b.trustScore >= 85)
  .sort((a, b) => b.trustScore - a.trustScore)
  .slice(0, 6);

const stats = [
  { value: '48+', label: 'Negocios registrados', icon: TrendingUp },
  { value: '17', label: 'Ciudades en Colombia', icon: MapPin },
  { value: 'Verificada', label: 'Confianza comprobada', icon: Shield },
];

const valueProps = [
  {
    icon: Eye,
    title: 'Visibilidad Real',
    description: 'Deja de depender solo del algoritmo. Aparece donde compradores te buscan activamente.',
    gradient: 'from-sf-blue to-blue-400',
  },
  {
    icon: Shield,
    title: 'Confianza Verificada',
    description: 'Scores de confianza, verificación de identidad y COFRE para transacciones seguras.',
    gradient: 'from-sf-violet to-purple-400',
  },
  {
    icon: Sprout,
    title: 'Crecimiento Sostenido',
    description: 'Herramientas, academia y comunidad para crecer fuera del algoritmo de redes sociales.',
    gradient: 'from-sf-green to-emerald-400',
  },
  {
    icon: Users,
    title: 'Comunidad que Compra',
    description: 'Red de compradores que buscan negocios reales, no solo seguidores.',
    gradient: 'from-sf-teal to-teal-400',
  },
];

/* ───────── Component ───────── */
export default function HomePage() {
  const cities = useMemo(() => [...new Set(BUSINESSES.map(b => b.city))], []);

  return (
    <div className="flex flex-col">
      {/* ═══════ HERO ═══════ */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 hero-gradient opacity-[0.07]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-sf-violet/5 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sf-teal/5 blur-3xl translate-y-1/2 -translate-x-1/3" />

        <div className="relative container mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {/* Badge */}
            <motion.div variants={fadeUp} custom={0}>
              <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium bg-sf-blue/10 text-sf-blue border-sf-blue/20">
                <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                Piloto Colombia — 2025
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6"
            >
              Descubre negocios reales.{' '}
              <span className="gradient-text">Compra con más confianza.</span>{' '}
              Crece fuera del algoritmo.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
            >
              SOCIAL FINDER organiza negocios que venden por Instagram, WhatsApp y redes sociales
              para que compradores los encuentren, comparen y contacten con más seguridad.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/buscar">
                <Button size="lg" className="gap-2 text-base px-8 h-12 bg-sf-blue hover:bg-sf-blue/90 shadow-lg shadow-sf-blue/25">
                  <Search className="h-4 w-4" />
                  Buscar Negocios
                </Button>
              </Link>
              <Link href="/cofre">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8 h-12 border-sf-teal/40 text-sf-teal hover:bg-sf-teal/5">
                  <Lock className="h-4 w-4" />
                  Conoce COFRE
                </Button>
              </Link>
            </motion.div>

            {/* Quick links */}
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

      {/* ═══════ STATS ═══════ */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-10 md:py-12">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i}
                className="flex items-center gap-4 justify-center sm:justify-start"
              >
                <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center shrink-0">
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ FEATURED BUSINESSES ═══════ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-end justify-between mb-8">
              <div>
                <Badge variant="secondary" className="mb-2 bg-sf-blue/10 text-sf-blue">Negocios destacados</Badge>
                <h2 className="text-2xl md:text-3xl font-bold">
                  Los mejor valorados por la comunidad
                </h2>
                <p className="text-muted-foreground mt-1">
                  Negocios verificados con alta confianza y excelentes reseñas
                </p>
              </div>
              <Link href="/buscar" className="hidden sm:flex items-center gap-1 text-sf-blue hover:underline text-sm font-medium shrink-0">
                Ver todos <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {featuredBusinesses.map((business, i) => (
                <motion.div key={business.id} variants={fadeUp} custom={i}>
                  <BusinessCard business={business} />
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 text-center sm:hidden">
              <Link href="/buscar">
                <Button variant="outline" className="gap-2">
                  Ver todos los negocios <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ COFRE PREVIEW ═══════ */}
      <section className="py-16 md:py-20 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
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
                  Compra y vende con{' '}
                  <span className="text-sf-teal">confianza garantizada</span>
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  COFRE es el sistema de protección de transacciones de SOCIAL FINDER.
                  Protege tu dinero hasta que confirmes que recibiste lo que compraste.
                  Sin riesgos, sin preocupaciones.
                </p>
                <ul className="space-y-3 mb-6">
                  {[
                    'El comprador paga a COFRE',
                    'El vendedor envía el producto o servicio',
                    'El comprador confirma la recepción',
                    'COFRE libera el pago al vendedor',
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
                      <p className="text-sm text-muted-foreground">Ejemplo de compra con COFRE</p>
                    </div>

                    <div className="space-y-4">
                      {/* Buyer */}
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30">
                        <div className="w-10 h-10 rounded-full bg-sf-blue flex items-center justify-center text-white text-sm font-bold shrink-0">C</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">Comprador paga</p>
                          <p className="text-xs text-muted-foreground">$85.000 COP</p>
                        </div>
                        <Badge variant="secondary" className="bg-sf-blue/10 text-sf-blue text-xs">Pagado</Badge>
                      </div>

                      {/* COFRE Shield */}
                      <div className="flex justify-center">
                        <div className="w-10 h-10 rounded-full cofre-gradient flex items-center justify-center">
                          <Shield className="h-5 w-5 text-white" />
                        </div>
                      </div>

                      {/* Seller */}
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
                      +{BUSINESSES.filter(b => b.cofreStatus === 'active').length} negocios con COFRE activo
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ WHY SOCIAL FINDER ═══════ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <Badge variant="secondary" className="mb-2 bg-sf-violet/10 text-sf-violet">Ventajas</Badge>
              <h2 className="text-2xl md:text-3xl font-bold">
                Por qué <span className="gradient-text">SOCIAL FINDER</span>
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Una plataforma diseñada para que negocios reales prosperen y compradores confíen
              </p>
            </motion.div>

            <motion.div
              variants={stagger}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {valueProps.map((prop, i) => (
                <motion.div key={prop.title} variants={fadeUp} custom={i}>
                  <Card className="h-full hover:shadow-lg transition-smooth border-border/50 group">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${prop.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <prop.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{prop.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{prop.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ CITIES ═══════ */}
      <section className="py-12 md:py-16 bg-muted/30 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-8">
              <h3 className="text-xl md:text-2xl font-bold">
                Presente en <span className="gradient-text">{cities.length} ciudades</span> de Colombia
              </h3>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="flex flex-wrap items-center justify-center gap-2">
              {cities.map((city) => (
                <Link key={city} href={`/buscar?ciudad=${encodeURIComponent(city)}`}>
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

      {/* ═══════ INVESTOR CTA ═══════ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={fadeUp}>
              <Badge className="mb-4 gold-gradient text-white border-0 gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" /> Inversión
              </Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4"
            >
              Invierte en el futuro del{' '}
              <span className="gradient-text-gold">comercio social en Latinoamérica</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed"
            >
              SOCIAL FINDER está resolviendo un problema real: millones de negocios en
              Latinoamérica venden por redes sociales sin infraestructura de confianza.
              Estamos construyendo la solución.
            </motion.p>
            <motion.div variants={fadeUp} custom={3}>
              <Link href="/invertir">
                <Button
                  size="lg"
                  className="gold-gradient text-white gap-2 text-base px-8 h-12 shadow-lg shadow-sf-gold/25"
                >
                  Conoce la oportunidad <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
