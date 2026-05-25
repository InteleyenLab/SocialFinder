'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, Clock, Zap, Trophy, TrendingUp,
  Users, Award, BadgeCheck, Lock, Star, ChevronRight,
  CheckCircle2, Target, ArrowRight, Crown, Store,
  Eye, MessageSquare
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES } from '@/data/mock-data';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Badge Definitions (6 specific badges)
   ═══════════════════════════════════════════════════════════ */

interface BadgeDef {
  id: string;
  name: string;
  description: string;
  criteria: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  howToGet: string[];
  productAction: { label: string; href: string };
  trustImpact: number;
}

const BADGES: BadgeDef[] = [
  {
    id: 'verificado',
    name: 'Negocio verificado',
    description: 'Tu identidad y datos han sido validados por SOCIAL FINDER',
    criteria: 'Verificación de documento de identidad y datos de contacto completos',
    icon: BadgeCheck,
    color: 'text-blue-700 dark:text-blue-300',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    borderColor: 'border-blue-200 dark:border-blue-800',
    howToGet: [
      'Completa todos los datos de tu perfil',
      'Sube una foto de tu documento de identidad',
      'Confirma tu número de WhatsApp',
      'Espera la validación del equipo (24-48h en MVP)',
    ],
    productAction: { label: 'Completar mi perfil', href: '/dashboard' },
    trustImpact: 15,
  },
  {
    id: 'alta-confianza',
    name: 'Alta confianza',
    description: 'Tu trust score supera el 80% gracias a tu historial positivo',
    criteria: 'Trust score ≥ 80% mantenido durante 30+ días',
    icon: ShieldCheck,
    color: 'text-teal-700 dark:text-teal-300',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    borderColor: 'border-teal-200 dark:border-teal-800',
    howToGet: [
      'Consigue y mantén reseñas positivas (4.5+)',
      'Activa COFRE en tu negocio',
      'Responde a todas las reseñas',
      'Completa al menos 10 transacciones exitosas',
    ],
    productAction: { label: 'Ver mi trust score', href: '/dashboard' },
    trustImpact: 20,
  },
  {
    id: 'respuesta-rapida',
    name: 'Respuesta rápida',
    description: 'Respondes a tus clientes en menos de 30 minutos en promedio',
    criteria: 'Tiempo promedio de respuesta ≤ 30 min durante 14+ días consecutivos',
    icon: Clock,
    color: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    borderColor: 'border-green-200 dark:border-green-800',
    howToGet: [
      'Responde WhatsApp lo más rápido posible',
      'Usa respuestas rápidas de WhatsApp Business',
      'Configura mensajes automáticos fuera de horario',
      'Mantén el hábito por al menos 14 días',
    ],
    productAction: { label: 'Aprender a responder rápido', href: '/academia' },
    trustImpact: 10,
  },
  {
    id: 'cofre-piloto',
    name: 'COFRE piloto',
    description: 'Participaste activamente en el piloto de COFRE protegiendo transacciones',
    criteria: 'Al menos 1 transacción COFRE completada o interés registrado en el piloto',
    icon: Shield,
    color: 'text-teal-800 dark:text-teal-200',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    borderColor: 'border-teal-300 dark:border-teal-700',
    howToGet: [
      'Registra tu interés en COFRE',
      'Simula una transacción protegida',
      'Comparte tu perfil con clientes',
      'Sé de los primeros en activar cuando esté listo',
    ],
    productAction: { label: 'Registrar interés en COFRE', href: '/cofre' },
    trustImpact: 15,
  },
  {
    id: 'emprendedor-destacado',
    name: 'Emprendedor destacado',
    description: 'Tu negocio tiene un perfil completo, activo y con engagement alto',
    criteria: 'Perfil 100% completo + 5+ reseñas + 30+ días activo + engagement semanal',
    icon: Star,
    color: 'text-amber-700 dark:text-amber-300',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    borderColor: 'border-amber-200 dark:border-amber-800',
    howToGet: [
      'Completa el 100% de tu perfil (fotos, descripción, horario)',
      'Consigue al menos 5 reseñas de clientes',
      'Mantén tu perfil activo por 30+ días',
      'Actualiza tu contenido semanalmente',
    ],
    productAction: { label: 'Mejorar mi perfil', href: '/planes' },
    trustImpact: 20,
  },
  {
    id: 'top-categoria',
    name: 'Top categoría',
    description: 'Eres uno de los 3 mejores negocios en tu categoría y ciudad',
    criteria: 'Rating + trust score + reseñas te posicionan en el top 3 de tu categoría local',
    icon: Trophy,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    borderColor: 'border-amber-300 dark:border-amber-700',
    howToGet: [
      'Mantén un rating de 4.7+ consistentemente',
      'Acumula reseñas verificadas activamente',
      'Mejora tu trust score con cada interacción',
      'Destaca en tu categoría local',
    ],
    productAction: { label: 'Ver mi posición', href: '/buscar' },
    trustImpact: 20,
  },
];

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Badge Detail Card
   ═══════════════════════════════════════════════════════════ */

function BadgeCard({ badge, index, isEarned }: { badge: BadgeDef; index: number; isEarned: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = badge.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Card className={cn(
        'h-full transition-smooth hover:shadow-md overflow-hidden',
        isEarned && badge.borderColor,
        isExpanded && 'shadow-md'
      )}>
        <CardContent className="p-5 sm:p-6">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className={cn(
              'w-14 h-14 rounded-xl flex items-center justify-center shrink-0 relative',
              badge.bgColor
            )}>
              <Icon className={cn('h-7 w-7', badge.color)} />
              {isEarned && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center">
                  <CheckCircle2 className="h-3 w-3" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className={cn('font-bold text-base', badge.color)}>{badge.name}</h3>
                {isEarned && (
                  <Badge className="text-[10px] bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-0">
                    Obtenida
                  </Badge>
                )}
                <Badge variant="secondary" className="text-[10px] ml-auto">
                  +{badge.trustImpact}% trust
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{badge.description}</p>
            </div>
          </div>

          {/* Criteria */}
          <div className="mt-4 p-3 rounded-lg bg-muted/50">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Target className="h-3 w-3" />
              <span className="font-medium">Criterio:</span>
              <span>{badge.criteria}</span>
            </div>
          </div>

          {/* Expand */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 mt-3 text-sm font-medium text-teal-600 dark:text-teal-400 hover:underline"
          >
            {isExpanded ? 'Ocultar pasos' : 'Cómo obtenerla'}
            <ChevronRight className={cn('h-4 w-4 transition-transform duration-200', isExpanded && 'rotate-90')} />
          </button>

          {/* Expanded: how to get + product CTA */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.2 }}
            >
              <div className="mt-3">
                <Separator className="mb-3" />
                <h4 className="text-sm font-semibold mb-2">Pasos para obtenerla:</h4>
                <div className="space-y-2">
                  {badge.howToGet.map((step, sIndex) => (
                    <div key={sIndex} className="flex items-start gap-2.5">
                      <div className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold',
                        isEarned ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' : 'bg-muted text-muted-foreground'
                      )}>
                        {isEarned ? <CheckCircle2 className="h-3 w-3" /> : sIndex + 1}
                      </div>
                      <span className="text-sm text-muted-foreground">{step}</span>
                    </div>
                  ))}
                </div>

                {/* Product CTA */}
                <div className="mt-4 flex items-center justify-between p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900">
                  <span className="text-sm text-teal-700 dark:text-teal-300 font-medium">Siguiente paso:</span>
                  <Link href={badge.productAction.href}>
                    <Button size="sm" className="gap-1 cofre-gradient text-white hover:opacity-90">
                      {badge.productAction.label}
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Main Page Component
   ═══════════════════════════════════════════════════════════ */

export default function PremiosPage() {
  const { user, isLoggedIn, hydrated } = useAppStore();

  useEffect(() => {
    if (!hydrated) {
      useAppStore.getState().hydrate();
    }
  }, [hydrated]);

  // Demo: which badges the user has (for demo purposes)
  const DEMO_EARNED = ['verificado', 'cofre-piloto'];

  // Top 5 businesses by trust score
  const leaderboard = [...BUSINESSES]
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 5);

  // Total trust impact of earned badges
  const totalEarnedImpact = BADGES
    .filter(b => DEMO_EARNED.includes(b.id))
    .reduce((sum, b) => sum + b.trustImpact, 0);

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gold-gradient opacity-[0.04]" />
        <div className="container mx-auto px-4 py-16 md:py-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800">
              <Award className="h-3 w-3 mr-1" />
              Insignias de reconocimiento
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Insignias de <span className="gradient-text-gold">confianza</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Cada insignia demuestra un compromiso real. No son decoración: suman puntos a tu trust score y generan más confianza en tus clientes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MY BADGES (if logged in)
          ═══════════════════════════════════════════════════════ */}
      {isLoggedIn && user && (
        <section className="container mx-auto px-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  Mis insignias
                </CardTitle>
                <CardDescription>
                  Insignias obtenidas, {user.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3 mb-4">
                  {DEMO_EARNED.map((badgeId) => {
                    const badge = BADGES.find(b => b.id === badgeId);
                    if (!badge) return null;
                    const BadgeIcon = badge.icon;
                    return (
                      <motion.div
                        key={badge.id}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className={cn(
                          'flex items-center gap-2.5 px-4 py-2.5 rounded-xl border',
                          badge.bgColor, badge.borderColor
                        )}
                      >
                        <BadgeIcon className={cn('h-5 w-5', badge.color)} />
                        <div>
                          <div className={cn('text-sm font-semibold', badge.color)}>{badge.name}</div>
                          <div className="text-xs text-muted-foreground">+{badge.trustImpact}% trust score</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{DEMO_EARNED.length}/{BADGES.length}</span>
                  <Progress value={(DEMO_EARNED.length / BADGES.length) * 100} className="h-2 flex-1 max-w-48" />
                  <span className="text-xs text-muted-foreground">
                    +{totalEarnedImpact}% trust score total
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          HOW BADGES WORK
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <Card className="border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/10">
            <CardContent className="p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-4 w-4 text-teal-600" />
                <span className="text-sm font-semibold">Cómo funcionan las insignias</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: Target,
                    title: 'Cumple criterios',
                    desc: 'Cada insignia tiene requisitos claros y alcanzables.',
                  },
                  {
                    icon: TrendingUp,
                    title: 'Sube tu trust score',
                    desc: 'Cada insignia suma puntos (10-20%) a tu score de confianza.',
                  },
                  {
                    icon: Eye,
                    title: 'Gana visibilidad',
                    desc: 'Las insignias se muestran en tu perfil y te destacan en búsquedas.',
                  },
                ].map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-2.5">
                      <ItemIcon className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-medium">{item.title}</div>
                        <div className="text-xs text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          ALL 6 BADGES
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">6 insignias de confianza</h2>
          <p className="text-muted-foreground">Cada una tiene un impacto real en tu negocio. No son decoración: son señales de calidad.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {BADGES.map((badge, index) => (
            <BadgeCard
              key={badge.id}
              badge={badge}
              index={index}
              isEarned={isLoggedIn && DEMO_EARNED.includes(badge.id)}
            />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          TRUST SCORE LEADERBOARD
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Top confianza</h2>
            <p className="text-muted-foreground">Los negocios con mayor trust score demuestran que las insignias funcionan</p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-3">
            {leaderboard.map((business, index) => {
              const rankIcons = [Crown, Trophy, Award];
              const rankColors = [
                'text-amber-500 bg-amber-100 dark:bg-amber-900/30',
                'text-slate-400 bg-slate-100 dark:bg-slate-800',
                'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
              ];

              return (
                <motion.div
                  key={business.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.3 }}
                >
                  <Card className="hover:shadow-sm transition-smooth">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        {/* Rank */}
                        <div className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                          index < 3 ? rankColors[index] : 'bg-muted text-muted-foreground'
                        )}>
                          {index < 3 ? (
                            (() => { const RankIcon = rankIcons[index]; return <RankIcon className="h-5 w-5" />; })()
                          ) : (
                            <span className="text-sm font-bold">{index + 1}</span>
                          )}
                        </div>

                        {/* Avatar */}
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold text-sm">
                            {business.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-sm truncate">{business.name}</h3>
                            {business.cofreStatus === 'active' && (
                              <Shield className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Badge variant="secondary" className="text-xs">{business.category}</Badge>
                            <span className="text-xs text-muted-foreground">{business.city}</span>
                          </div>
                        </div>

                        {/* Trust Score */}
                        <div className="text-right shrink-0">
                          <div className="text-lg font-bold text-teal-600 dark:text-teal-400">{business.trustScore}%</div>
                          <div className="text-[10px] text-muted-foreground">trust score</div>
                        </div>
                      </div>

                      {/* Badges preview */}
                      <div className="flex flex-wrap gap-1.5 mt-3 ml-14">
                        {business.badges.slice(0, 4).map((badgeName) => {
                          const badgeDef = BADGES.find(b =>
                            b.name.toLowerCase().includes(badgeName.toLowerCase().split(' ')[0]) ||
                            badgeName.toLowerCase().includes(b.id.split('-')[0])
                          );
                          return (
                            <span
                              key={badgeName}
                              className={cn(
                                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium',
                                badgeDef ? `${badgeDef.bgColor} ${badgeDef.color}` : 'bg-muted text-muted-foreground'
                              )}
                            >
                              {badgeDef && <badgeDef.icon className="h-2.5 w-2.5" />}
                              {badgeName}
                            </span>
                          );
                        })}
                        {business.badges.length > 4 && (
                          <span className="text-[10px] text-muted-foreground">+{business.badges.length - 4}</span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BADGES SUPPORT THE PRODUCT
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Las insignias trabajan por ti</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              No son premios pasivos. Cada insignia es una señal activa que ayuda a los compradores a confiar en tu negocio y elegirte.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              {
                icon: Eye,
                title: 'Más visibilidad',
                description: 'Los negocios con insignias aparecen más alto en búsquedas y atraen más clics.',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-100 dark:bg-blue-900/30',
              },
              {
                icon: Shield,
                title: 'Más confianza',
                description: 'Cada insignia suma puntos a tu trust score, lo que convierte visitantes en compradores.',
                color: 'text-teal-600 dark:text-teal-400',
                bg: 'bg-teal-100 dark:bg-teal-900/30',
              },
              {
                icon: TrendingUp,
                title: 'Más ventas',
                description: 'Los compradores prefieren negocios verificados con COFRE y buena reputación.',
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-100 dark:bg-amber-900/30',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.4 }}
                >
                  <Card className="h-full text-center hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className={cn('w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3', item.bg)}>
                        <Icon className={cn('h-5 w-5', item.color)} />
                      </div>
                      <h3 className="font-bold text-sm mb-2">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <Trophy className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">Empieza a ganar insignias</h2>
            <p className="text-muted-foreground mb-6">
              Registra tu negocio, completa tu perfil y comienza a construir la confianza que te diferencia.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/registro">
                <Button size="lg" className="cofre-gradient text-white hover:opacity-90 gap-2">
                  <Store className="h-4 w-4" />
                  Registrar mi negocio
                </Button>
              </Link>
              <Link href="/cofre">
                <Button variant="outline" size="lg" className="gap-2">
                  Conocer COFRE
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
