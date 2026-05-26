'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, Clock, Zap, Trophy, TrendingUp,
  BadgeCheck, Star, ChevronRight,
  CheckCircle2, Target, Crown, Store,
  Eye, Play, Heart, Flame, Gem,
  Medal, Sparkles, Rocket, Newspaper, Users, Timer,
  Award
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/stores/app-store';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import Link from 'next/link';
import Image from 'next/image';

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Badge Definitions (6 original badges, compact)
   ═══════════════════════════════════════════════════════════ */

interface BadgeDef {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  emoji: string;
  trustImpact: number;
}

const BADGES: BadgeDef[] = [
  {
    id: 'verificado',
    name: 'Negocio verificado',
    description: 'Identidad y datos validados',
    icon: BadgeCheck,
    color: 'text-blue-700 dark:text-blue-300',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    emoji: '✅',
    trustImpact: 15,
  },
  {
    id: 'alta-confianza',
    name: 'Alta confianza',
    description: 'Trust score ≥ 80%',
    icon: ShieldCheck,
    color: 'text-teal-700 dark:text-teal-300',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    emoji: '🛡️',
    trustImpact: 20,
  },
  {
    id: 'respuesta-rapida',
    name: 'Respuesta rápida',
    description: 'Respuestas en < 30 min',
    icon: Clock,
    color: 'text-green-700 dark:text-green-300',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    emoji: '⚡',
    trustImpact: 10,
  },
  {
    id: 'cofre-piloto',
    name: 'COFRE piloto',
    description: 'Transacción COFRE completada',
    icon: Shield,
    color: 'text-teal-800 dark:text-teal-200',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    emoji: '🔒',
    trustImpact: 15,
  },
  {
    id: 'emprendedor-destacado',
    name: 'Emprendedor destacado',
    description: 'Perfil completo y activo',
    icon: Star,
    color: 'text-amber-700 dark:text-amber-300',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    emoji: '⭐',
    trustImpact: 20,
  },
  {
    id: 'top-categoria',
    name: 'Top categoría',
    description: 'Top 3 en tu categoría local',
    icon: Trophy,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    emoji: '🏆',
    trustImpact: 20,
  },
];

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Gamification Constants
   ═══════════════════════════════════════════════════════════ */

const LEVELS = [
  { name: 'Bronce', minPoints: 0, icon: Medal, color: 'text-amber-700', bg: 'bg-amber-100 dark:bg-amber-900/30', emoji: '🥉' },
  { name: 'Plata', minPoints: 100, icon: Medal, color: 'text-slate-500', bg: 'bg-slate-100 dark:bg-slate-800', emoji: '🥈' },
  { name: 'Oro', minPoints: 300, icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30', emoji: '🥇' },
  { name: 'Diamante', minPoints: 600, icon: Gem, color: 'text-cyan-500', bg: 'bg-cyan-100 dark:bg-cyan-900/30', emoji: '💎' },
];

const MISSIONS = [
  { id: 'm1', label: 'Completa tu perfil', points: 50, emoji: '📝', done: true },
  { id: 'm2', label: 'Activa COFRE', points: 100, emoji: '🔒', done: false },
  { id: 'm3', label: 'Consigue 5 reseñas', points: 75, emoji: '⭐', done: false },
  { id: 'm4', label: 'Sube tu primera foto', points: 25, emoji: '📸', done: true },
  { id: 'm5', label: 'Responde en < 30 min', points: 50, emoji: '⚡', done: true },
  { id: 'm6', label: 'Comparte tu perfil', points: 30, emoji: '🔗', done: false },
];

const STREAKS = [
  { days: 3, emoji: '🔥', label: '3 días activo' },
  { days: 7, emoji: '🔥🔥', label: '7 días activo' },
  { days: 14, emoji: '🔥🔥🔥', label: '14 días activo' },
  { days: 30, emoji: '💥', label: '30 días — Leyenda' },
];

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Gala Nominees (simulated)
   ═══════════════════════════════════════════════════════════ */

const GALA_CATEGORIES = [
  { id: 'mejor-negocio', name: 'Mejor Negocio', emoji: '🏆' },
  { id: 'mejor-servicio', name: 'Mejor Servicio', emoji: '🌟' },
  { id: 'revelacion', name: 'Revelación', emoji: '🚀' },
  { id: 'impacto-social', name: 'Impacto Social', emoji: '🤝' },
  { id: 'cofre-del-ano', name: 'COFRE del Año', emoji: '🔒' },
];

/* ═══════════════════════════════════════════════════════════
   PREMIOS — News Data (with Unsplash images)
   ═══════════════════════════════════════════════════════════ */

const NEWS_DATA = [
  {
    headline: 'Sabor Cartagena prendió el piloto: 100 clientes atendidos con COFRE',
    category: 'COFRE',
    categoryColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
    description: 'El restaurante cartagenero alcanzó un hito histórico al completar más de 100 transacciones seguras con el sistema COFRE, demostrando la confianza del modelo.',
    date: '4 Mar 2026',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    source: 'SOCIAL FINDER News',
  },
  {
    headline: 'La historia de Dra. Angela: consultas a domicilio que conquistaron Cartagena',
    category: 'Historia',
    categoryColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
    description: 'Desde su consultorio hasta los hogares cartageneros, la doctora Angela demuestra que la confianza se construye puerta a puerta.',
    date: '2 Mar 2026',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80',
    source: 'Equipo Comunidad',
  },
  {
    headline: 'Belleza Tropical lanza reto de transformación para emprendedoras',
    category: 'Comunidad',
    categoryColor: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
    description: 'Las emprendedoras del sector belleza inician un ciclo de mentorías y retos gratuitos para nuevas emprendedoras en la plataforma.',
    date: '28 Feb 2026',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80',
    source: 'SOCIAL FINDER News',
  },
  {
    headline: 'Gala SOCIAL FINDER 2026: abiertas las nominaciones',
    category: 'Evento',
    categoryColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    description: 'Se confirman 5 categorías para la primera gala anual que celebrará a los emprendedores más confiables de la ciudad.',
    date: '25 Feb 2026',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    source: 'Equipo Comunidad',
  },
];

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Confetti Particle
   ═══════════════════════════════════════════════════════════ */

function ConfettiParticle({ delay, x, color }: { delay: number; x: number; color: string }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-full"
      style={{ left: `${x}%`, top: '-5%', backgroundColor: color }}
      initial={{ y: 0, opacity: 0, rotate: 0 }}
      animate={{ y: '110vh', opacity: [0, 1, 1, 0], rotate: 360 }}
      transition={{ duration: 3 + Math.random() * 2, delay, repeat: Infinity, ease: 'linear' }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Sparkle Effect
   ═══════════════════════════════════════════════════════════ */

function SparkleEffect() {
  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    size: 4 + Math.random() * 8,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Star className="text-yellow-300/60" style={{ width: s.size, height: s.size }} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Confetti Rain
   ═══════════════════════════════════════════════════════════ */

function ConfettiRain() {
  const colors = ['#F59E0B', '#10B981', '#7C3AED', '#2563EB', '#0F766E', '#ef4444', '#f97316'];
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    color: colors[i % colors.length],
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <ConfettiParticle key={p.id} delay={p.delay} x={p.x} color={p.color} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Podium Display
   ═══════════════════════════════════════════════════════════ */

function PodiumItem({
  business,
  rank,
  metric,
  metricLabel,
}: {
  business: { name: string; category: string; city: string; trustScore: number; logo: string; coverImage: string; owner: string; rating: number; reviewCount: number };
  rank: number;
  metric: string;
  metricLabel: string;
}) {
  const podiumColors = [
    'from-yellow-400 to-amber-500',
    'from-slate-300 to-slate-400',
    'from-amber-600 to-orange-700',
  ];
  const podiumHeights = ['h-28', 'h-20', 'h-16'];
  const medalEmojis = ['🥇', '🥈', '🥉'];
  const ringColors = [
    'ring-yellow-400',
    'ring-slate-400',
    'ring-amber-500',
  ];

  if (rank > 2) return null;

  const isCenter = rank === 0;

  return (
    <div
      className={cn(
        'flex flex-col items-center',
        isCenter ? 'order-2' : rank === 1 ? 'order-1' : 'order-3'
      )}
    >
      {/* Avatar + Crown */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + rank * 0.15 }}
        className="relative mb-2"
      >
        {isCenter && (
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-2xl">👑</div>
        )}
        <Avatar className={cn(
          'w-16 h-16 ring-4',
          isCenter ? 'w-20 h-20' : 'w-14 h-14',
          ringColors[rank]
        )}>
          <AvatarFallback className={cn(
            'font-bold text-sm',
            rank === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white' :
            rank === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white' :
            'bg-gradient-to-br from-amber-600 to-orange-700 text-white'
          )}>
            {business.logo || business.name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </motion.div>

      {/* Name & metric */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 + rank * 0.1 }}
        className="text-center mb-2 max-w-[120px]"
      >
        <div className="text-sm font-bold truncate">{business.name}</div>
        <div className="text-xs text-muted-foreground truncate">{business.category}</div>
        <div className={cn(
          'text-lg font-black mt-0.5',
          rank === 0 ? 'text-amber-500' : rank === 1 ? 'text-slate-500' : 'text-orange-500'
        )}>
          {metric}
        </div>
        <div className="text-[10px] text-muted-foreground">{metricLabel}</div>
      </motion.div>

      {/* Podium block */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 + rank * 0.1, duration: 0.4 }}
        className={cn(
          'w-20 rounded-t-lg bg-gradient-to-t flex items-start justify-center pt-2',
          podiumColors[rank],
          podiumHeights[rank],
          isCenter && 'w-24'
        )}
      >
        <span className="text-white font-black text-xl">{medalEmojis[rank]}</span>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Fallback Image Component
   ═══════════════════════════════════════════════════════════ */

function SafeImage({
  src,
  alt,
  fill,
  className,
  sizes,
  width,
  height,
  priority,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const [error, setError] = useState(false);

  // Extract initials from alt text for fallback
  const initials = alt
    .split(/\s+/)
    .filter(w => w.length > 0)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');

  if (error) {
    return (
      <div className={cn('bg-gradient-to-br from-teal-500/40 to-amber-500/40 flex items-center justify-center', className)}>
        <span className="text-xl font-bold text-white/70 select-none">{initials || '?'}</span>
      </div>
    );
  }

  return fill ? (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setError(true)}
    />
  ) : (
    <Image
      src={src}
      alt={alt}
      width={width || 400}
      height={height || 300}
      className={className}
      priority={priority}
      onError={() => setError(true)}
    />
  );
}

/* ═══════════════════════════════════════════════════════════
   PREMIOS — Main Page Component
   ═══════════════════════════════════════════════════════════ */

export default function PremiosPage() {
  const { businesses, hydrated } = useAppStore();
  const [galaVotes, setGalaVotes] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const stored = localStorage.getItem('sf_gala_votes');
      return stored ? JSON.parse(stored) : {};
    } catch { return {}; }
  });
  const [activeGamificationTab, setActiveGamificationTab] = useState<'nivel' | 'misiones' | 'rachas'>('nivel');

  useEffect(() => {
    if (!hydrated) {
      useAppStore.getState().hydrate();
    }
  }, [hydrated]);

  const handleGalaVote = useCallback((categoryId: string, nomineeId: string) => {
    const newVotes = { ...galaVotes, [categoryId]: nomineeId };
    setGalaVotes(newVotes);
    try {
      localStorage.setItem('sf_gala_votes', JSON.stringify(newVotes));
    } catch { /* empty */ }
    toast.success('🎉 ¡Voto registrado!', {
      description: 'Tu voto se guardó localmente',
    });
  }, [galaVotes]);

  // ── Computed Data ──

  const topConfianza = [...businesses]
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 5);

  const topVentas = [...businesses]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 5);

  const topRespuesta = [...businesses]
    .filter(b => b.responseTime)
    .sort((a, b) => {
      const aTime = parseInt(a.responseTime);
      const bTime = parseInt(b.responseTime);
      return aTime - bTime;
    })
    .slice(0, 5);

  const negocioRevelacion = [...businesses]
    .filter(b => b.joinedDate)
    .sort((a, b) => {
      const aDate = new Date(a.joinedDate).getTime();
      const bDate = new Date(b.joinedDate).getTime();
      return bDate - aDate;
    })
    .filter(b => b.trustScore >= 70)
    .slice(0, 5);

  // Emprendedor de la semana — highest trust + COFRE active
  const emprendedorSemana = [...businesses]
    .filter(b => b.cofreStatus === 'active' && b.trustScore >= 80)
    .sort((a, b) => b.trustScore - a.trustScore)[0];

  // Story subjects — top 10 businesses by trust
  const storySubjects = [...businesses]
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 10);

  // Demo user points
  const USER_POINTS = 205;
  const currentLevel = LEVELS.reduce((lvl, cur) => USER_POINTS >= cur.minPoints ? cur : lvl, LEVELS[0]);
  const nextLevel = LEVELS[LEVELS.indexOf(currentLevel) + 1];
  const levelProgress = nextLevel
    ? ((USER_POINTS - currentLevel.minPoints) / (nextLevel.minPoints - currentLevel.minPoints)) * 100
    : 100;

  // Reel data — use coverImage as fallback when feed is empty
  const REEL_CAPTIONS = [
    'Mira cómo preparamos nuestro producto estrella 🌟',
    'Detrás de escena del emprendimiento 💪',
    'Así empieza un negocio desde cero 🚀',
    'El secreto de nuestra confianza 🔒',
    'Un día en la vida de un emprendedor ✨',
    'Conoce nuestra historia de crecimiento 📈',
  ];

  const reelData = businesses
    .slice(0, 6)
    .map((b, i) => ({
      id: b.id,
      image: (b.feed && b.feed.length > 0) ? b.feed[0] : b.coverImage,
      business: b.name,
      views: b.reviewCount * 23 + 500,
      likes: Math.round(b.trustScore * 3 + 20),
      trending: i < 3,
      caption: REEL_CAPTIONS[i % REEL_CAPTIONS.length],
    }));

  // Gala nominees — pick 3 businesses per category
  const getNomineesForCategory = (catId: string) => {
    const shuffled = [...businesses].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  // Demo earned badges
  const DEMO_EARNED = ['verificado', 'cofre-piloto'];

  // Gala teaser nominees — pick top 3 by trust
  const galaTeaserNominees = [...businesses]
    .sort((a, b) => b.trustScore - a.trustScore)
    .slice(0, 3);

  return (
    <div className="min-h-screen">

      {/* ═══════════════════════════════════════════════════════
          1. HERO / BANNER PRINCIPAL
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-20 md:py-28">
        {/* Gradient background */}
        <div className="absolute inset-0 hero-gradient opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Decorative background image */}
        <div className="absolute right-0 bottom-0 h-full max-w-[45%] object-contain opacity-20 mix-blend-overlay pointer-events-none md:block hidden">
          <SafeImage
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
            alt="Celebration"
            fill
            className="object-contain object-right-bottom"
            sizes="45vw"
          />
        </div>
        {/* Mobile: lower opacity */}
        <div className="absolute right-0 bottom-0 h-full max-w-[45%] object-contain opacity-10 mix-blend-overlay pointer-events-none md:hidden">
          <SafeImage
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
            alt="Celebration"
            fill
            className="object-contain object-right-bottom"
            sizes="80vw"
          />
        </div>

        {/* Confetti */}
        <ConfettiRain />
        <SparkleEffect />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge className="mb-4 bg-white/20 text-white border-white/30 backdrop-blur-sm">
              <Sparkles className="h-3 w-3 mr-1" />
              La vitrina social de los emprendedores
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
              PREMIOS <span className="gradient-text-gold">SOCIAL FINDER</span>
            </h1>
            <motion.p
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Donde la confianza se premia y el esfuerzo se celebra 🎉
            </motion.p>
            <motion.div
              className="flex flex-wrap justify-center gap-3 mt-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {['🏆 Rankings', '🎊 Gala 2026', '🎮 Misiones', '📹 Reels'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full bg-white/15 text-white text-sm font-medium backdrop-blur-sm border border-white/20"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. HISTORIAS DE EMPRENDEDORES
          ═══════════════════════════════════════════════════════ */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-bold">Historias de emprendedores</h2>
            <Badge variant="secondary" className="text-xs ml-1">EN VIVO</Badge>
          </div>

          {/* Scrollable carousel with fade indicators */}
          <div className="relative">
            {/* Left fade */}
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            {/* Right fade */}
            <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2">
              {storySubjects.map((biz, i) => (
                <motion.div
                  key={biz.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="snap-start shrink-0 w-28 sm:w-32"
                >
                  <div className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-md">
                    {biz.coverImage ? (
                      <SafeImage
                        src={biz.coverImage}
                        alt={biz.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="128px"
                        priority={i === 0}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-teal-500 to-amber-500" />
                    )}
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Ring indicator */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-teal-600 p-0.5">
                        <Avatar className="w-full h-full border-2 border-black/50">
                          <AvatarFallback className="bg-teal-600 text-white text-[10px] font-bold">
                            {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-2">
                      <p className="text-white text-[11px] font-bold truncate">{biz.owner.split(' ').slice(0, 2).join(' ')}</p>
                      <p className="text-white/70 text-[9px] truncate">{biz.category}</p>
                      <div className="mt-1.5 w-full py-1 rounded-full bg-white/20 backdrop-blur-sm text-center text-white text-[10px] font-medium group-hover:bg-white/30 transition-colors">
                        Ver historia
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. EN TENDENCIA — Reels Grid
          ═══════════════════════════════════════════════════════ */}
      <section className="py-8 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-6"
          >
            <Flame className="h-6 w-6 text-red-500" />
            <h2 className="text-xl font-black">En tendencia</h2>
            <Badge className="bg-red-500 text-white border-0 text-xs gap-1">
              <Flame className="h-2.5 w-2.5" />
              HOT
            </Badge>
          </motion.div>

          {/* Desktop: centered grid of 6 cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {reelData.slice(0, 6).map((reel, i) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
                  <SafeImage
                    src={reel.image}
                    alt={reel.business}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    priority={i === 0}
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Business name top-left */}
                  <div className="absolute top-2 left-2 right-2">
                    <span className="text-white text-[11px] font-bold bg-black/30 backdrop-blur-sm rounded-full px-2 py-0.5 inline-flex items-center gap-1 max-w-full truncate">
                      <span className="w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-red-500 flex items-center justify-center text-[7px] font-black text-white shrink-0">
                        {reel.business.substring(0, 1)}
                      </span>
                      <span className="truncate">{reel.business}</span>
                    </span>
                  </div>

                  {/* Reel badge top-right */}
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-teal-600/80 text-white border-0 text-[9px] backdrop-blur-sm">
                      Reel
                    </Badge>
                  </div>

                  {/* Trending badge */}
                  {reel.trending && (
                    <div className="absolute top-10 left-2">
                      <Badge className="bg-red-500/90 text-white border-0 text-[9px] gap-0.5 backdrop-blur-sm">
                        <Flame className="h-2.5 w-2.5" />
                        Tendencia
                      </Badge>
                    </div>
                  )}

                  {/* Play button center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play className="h-5 w-5 text-white fill-white ml-0.5" />
                    </motion.div>
                  </div>

                  {/* Bottom info + caption */}
                  <div className="absolute bottom-0 left-0 right-0 p-2.5">
                    <p className="text-white text-[10px] leading-tight line-clamp-2 mb-1.5">
                      {reel.caption}
                    </p>
                    <div className="flex items-center gap-2.5">
                      <span className="text-white/80 text-[9px] flex items-center gap-0.5">
                        <Eye className="h-2.5 w-2.5" />
                        {reel.views >= 1000 ? `${(reel.views / 1000).toFixed(1)}K` : reel.views}
                      </span>
                      <span className="text-white/80 text-[9px] flex items-center gap-0.5">
                        <Heart className="h-2.5 w-2.5" />
                        {reel.likes}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3B. GALA TEASER (after En Tendencia, before Rankings)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden border-amber-300/50 dark:border-amber-700/30 shadow-lg">
              <div className="grid md:grid-cols-[1fr_1.5fr]">
                {/* Left: Event image */}
                <div className="relative min-h-[200px] md:min-h-[240px]">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
                    alt="Gala SOCIAL FINDER"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-amber-500/90 text-white border-0 text-xs mb-2">
                      <Crown className="h-3 w-3 mr-1" />
                      Evento exclusivo
                    </Badge>
                    <h3 className="text-white text-lg font-black">Gala Cartagena 2026</h3>
                  </div>
                </div>
                {/* Right: Content */}
                <div className="p-6 md:p-8 flex flex-col justify-center bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20">
                  <h3 className="text-xl font-black mb-2">
                    Nominados destacados
                  </h3>
                  {/* 3 avatar circles */}
                  <div className="flex items-center gap-3 mb-4">
                    {galaTeaserNominees.map((nom, i) => (
                      <div key={nom.id} className="flex flex-col items-center gap-1">
                        <div className="relative">
                          <Avatar className={cn(
                            'ring-2',
                            i === 0 ? 'w-12 h-12 ring-amber-400' :
                            i === 1 ? 'w-10 h-10 ring-slate-400' :
                            'w-9 h-9 ring-orange-400'
                          )}>
                            <AvatarFallback className={cn(
                              'font-bold text-xs',
                              i === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white' :
                              i === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white' :
                              'bg-gradient-to-br from-amber-600 to-orange-700 text-white'
                            )}>
                              {nom.logo || nom.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          {i === 0 && <span className="absolute -top-1 -right-1 text-sm">👑</span>}
                        </div>
                        <span className="text-[10px] font-semibold truncate max-w-[64px]">{nom.name.split(' ')[0]}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    La noche donde los emprendedores más confiables brillan. ¡Vota por tus favoritos! 🎭✨
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="#gala-section">
                      <Button size="sm" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 gap-1.5">
                        <Crown className="h-3.5 w-3.5" />
                        Nominar negocio
                      </Button>
                    </Link>
                    <Link href="#gala-section">
                      <Button variant="outline" size="sm" className="gap-1.5 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300">
                        Ver categorías
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Separator />
      </div>

      {/* ═══════════════════════════════════════════════════════
          4. RANKINGS — TOP CONFIANZA / TRUST SCORE (Integrated Card)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-2">
              Rankings <span className="gradient-text">SOCIAL FINDER</span> 🏆
            </h2>
            <p className="text-muted-foreground">Los mejores emprendedores, por mérito propio</p>
          </motion.div>

          {/* Top Confianza — Integrated ranking card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <Card className="overflow-hidden border-teal-200 dark:border-teal-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                    <ShieldCheck className="h-4 w-4 text-white" />
                  </div>
                  Top Confianza
                  <Badge variant="secondary" className="text-xs">Trust Score</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Podium for top 3 */}
                <div className="flex items-end justify-center gap-3 mb-6">
                  {topConfianza.slice(0, 3).map((biz, rank) => (
                    <PodiumItem
                      key={biz.id}
                      business={biz}
                      rank={rank}
                      metric={`${biz.trustScore}%`}
                      metricLabel="trust score"
                    />
                  ))}
                </div>

                {/* 4th and 5th — compact list */}
                <div className="max-w-md mx-auto space-y-2">
                  {topConfianza.slice(3, 5).map((biz, i) => (
                    <motion.div
                      key={biz.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <span className="text-sm font-bold text-muted-foreground w-6 text-center">{i + 4}</span>
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-teal-500/10 text-teal-700 dark:text-teal-300 font-semibold text-xs">
                            {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate">{biz.name}</p>
                          <p className="text-xs text-muted-foreground">{biz.category} · {biz.city}</p>
                        </div>
                        <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{biz.trustScore}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* ── Other Rankings (grid) ── */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Top Ventas Demo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-green-200 dark:border-green-900/30">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                      <TrendingUp className="h-3.5 w-3.5 text-white" />
                    </div>
                    Top Ventas Demo
                    <span className="text-xs">🛒</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {topVentas.slice(0, 5).map((biz, i) => (
                    <div key={biz.id} className="flex items-center gap-2.5">
                      <span className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold',
                        i === 0 ? 'bg-yellow-100 text-yellow-700' :
                        i === 1 ? 'bg-slate-100 text-slate-500' :
                        i === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-muted text-muted-foreground'
                      )}>
                        {i + 1}
                      </span>
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-[9px] font-bold bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                          {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs truncate flex-1">{biz.name}</span>
                      <span className="text-xs font-bold text-green-600 dark:text-green-400">{biz.reviewCount}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Mejor Respuesta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full border-amber-200 dark:border-amber-900/30">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                      <Zap className="h-3.5 w-3.5 text-white" />
                    </div>
                    Mejor Respuesta
                    <span className="text-xs">⚡</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {topRespuesta.slice(0, 5).map((biz, i) => (
                    <div key={biz.id} className="flex items-center gap-2.5">
                      <span className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold',
                        i === 0 ? 'bg-yellow-100 text-yellow-700' :
                        i === 1 ? 'bg-slate-100 text-slate-500' :
                        i === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-muted text-muted-foreground'
                      )}>
                        {i + 1}
                      </span>
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-[9px] font-bold bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                          {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs truncate flex-1">{biz.name}</span>
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">{biz.responseTime}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Negocio Revelación */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full border-violet-200 dark:border-violet-700/30">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-violet-600 flex items-center justify-center">
                      <Rocket className="h-3.5 w-3.5 text-white" />
                    </div>
                    Negocio Revelación
                    <span className="text-xs">🚀</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {negocioRevelacion.slice(0, 5).map((biz, i) => (
                    <div key={biz.id} className="flex items-center gap-2.5">
                      <span className={cn(
                        'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold',
                        i === 0 ? 'bg-yellow-100 text-yellow-700' :
                        i === 1 ? 'bg-slate-100 text-slate-500' :
                        i === 2 ? 'bg-orange-100 text-orange-600' :
                        'bg-muted text-muted-foreground'
                      )}>
                        {i + 1}
                      </span>
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-[9px] font-bold bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-300">
                          {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs truncate flex-1">{biz.name}</span>
                      <span className="text-xs font-bold text-violet-600 dark:text-violet-400">{biz.trustScore}%</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* ── Emprendedor de la Semana ── (Editorial layout) */}
          {emprendedorSemana && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10"
            >
              <Card className="overflow-hidden border-amber-300 dark:border-amber-700/50 p-0">
                <div className="grid md:grid-cols-[280px_1fr]">
                  {/* Left: large image */}
                  <div className="relative min-h-[220px] md:min-h-full">
                    {emprendedorSemana.coverImage ? (
                      <SafeImage
                        src={emprendedorSemana.coverImage}
                        alt={emprendedorSemana.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 280px"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                        <span className="text-white font-bold text-4xl">
                          {emprendedorSemana.logo}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    {/* Crown overlay */}
                    <div className="absolute top-3 left-3 text-3xl">👑</div>
                    <div className="absolute bottom-3 left-3">
                      <Badge className="bg-amber-500/90 text-white border-0 text-xs">
                        <Crown className="h-3 w-3 mr-1" />
                        Emprendedor de la Semana
                      </Badge>
                    </div>
                  </div>
                  {/* Right: content */}
                  <div className="p-6 md:p-8 bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20">
                    <h4 className="text-2xl font-black mb-1">{emprendedorSemana.name}</h4>
                    <p className="text-muted-foreground text-sm mb-3">
                      {emprendedorSemana.owner} · {emprendedorSemana.category} · {emprendedorSemana.city}
                    </p>
                    <p className="text-sm text-muted-foreground italic mb-4 border-l-2 border-amber-400 pl-3">
                      &quot;{emprendedorSemana.shortDescription}&quot;
                    </p>
                    <div className="flex flex-wrap gap-3 mb-5">
                      <span className="text-sm font-bold text-teal-600 dark:text-teal-400">
                        🛡️ {emprendedorSemana.trustScore}% confianza
                      </span>
                      <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                        ⭐ {emprendedorSemana.rating} rating
                      </span>
                      <span className="text-sm font-bold text-green-600 dark:text-green-400">
                        📊 {emprendedorSemana.reviewCount} reseñas
                      </span>
                      <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-0 text-xs">
                        COFRE Activo
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Link href={`/negocio/${emprendedorSemana.slug || emprendedorSemana.id}`}>
                        <Button size="sm" className="bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 gap-1.5">
                          <ChevronRight className="h-3.5 w-3.5" />
                          Ver perfil
                        </Button>
                      </Link>
                      <Link href={`/negocio/${emprendedorSemana.slug || emprendedorSemana.id}`}>
                        <Button variant="outline" size="sm" className="gap-1.5 border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300">
                          Ver historia
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. NOTICIAS DE LA COMUNIDAD (Editorial with photos)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-8"
          >
            <Newspaper className="h-6 w-6 text-teal-600 dark:text-teal-400" />
            <h2 className="text-2xl sm:text-3xl font-black">Noticias de la comunidad</h2>
          </motion.div>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-4">
            {/* Left: Main news (large card with 16:9 image) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden h-full group cursor-pointer hover:shadow-lg transition-shadow">
                <div className="relative aspect-[16/9]">
                  <SafeImage
                    src={NEWS_DATA[0].image}
                    alt={NEWS_DATA[0].headline}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={cn('border-0 text-[10px]', NEWS_DATA[0].categoryColor)}>
                        {NEWS_DATA[0].category}
                      </Badge>
                      <span className="text-[10px] text-white/70">{NEWS_DATA[0].date}</span>
                    </div>
                    <h3 className="text-white text-lg font-bold leading-snug line-clamp-2 mb-2">
                      {NEWS_DATA[0].headline}
                    </h3>
                    <p className="text-white/80 text-xs line-clamp-2 mb-2">
                      {NEWS_DATA[0].description}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                        <Newspaper className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-[10px] text-white/70 font-medium">{NEWS_DATA[0].source}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Right: 3 compact news with thumbnails */}
            <div className="flex flex-col gap-3">
              {NEWS_DATA.slice(1).map((news, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden cursor-pointer group hover:shadow-md transition-shadow h-full">
                    <div className="flex">
                      {/* Thumbnail */}
                      <div className="relative w-28 sm:w-36 shrink-0">
                        <SafeImage
                          src={news.image}
                          alt={news.headline}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="144px"
                        />
                      </div>
                      {/* Content */}
                      <CardContent className="p-3 flex flex-col justify-center flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <Badge className={cn('border-0 text-[9px] px-1.5 py-0', news.categoryColor)}>
                            {news.category}
                          </Badge>
                          <span className="text-[9px] text-muted-foreground">{news.date}</span>
                        </div>
                        <h3 className="text-xs font-bold leading-snug line-clamp-2 mb-1">
                          {news.headline}
                        </h3>
                        <p className="text-[10px] text-muted-foreground line-clamp-2">
                          {news.description}
                        </p>
                        <div className="flex items-center gap-1 mt-1.5">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center">
                            <Newspaper className="h-1.5 w-1.5 text-white" />
                          </div>
                          <span className="text-[9px] text-muted-foreground font-medium">{news.source}</span>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. GALA SOCIAL FINDER (Full Section)
          ═══════════════════════════════════════════════════════ */}
      <section id="gala-section" className="py-16 relative overflow-hidden">
        {/* Dark elegant background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#131c31] to-[#0B1120]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, #F59E0B 1px, transparent 1px), radial-gradient(circle at 75% 75%, #F59E0B 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <Badge className="mb-3 bg-amber-500/20 text-amber-300 border-amber-500/30">
              <Crown className="h-3 w-3 mr-1" />
              Evento exclusivo
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              Gala SOCIAL FINDER <span className="gradient-text-gold">Cartagena 2026</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto">
              La noche donde los emprendedores más confiables brillan. Vota por tus favoritos 🎭✨
            </p>
          </motion.div>

          {/* Categories with nominees */}
          <div className="space-y-8 max-w-4xl mx-auto">
            {GALA_CATEGORIES.map((cat, catIndex) => {
              const nominees = getNomineesForCategory(cat.id);
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1 }}
                >
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <span className="text-xl">{cat.emoji}</span>
                    {cat.name}
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {nominees.map((nom) => {
                      const isVoted = galaVotes[cat.id] === nom.id;
                      return (
                        <Card
                          key={nom.id}
                          className={cn(
                            'cursor-pointer transition-all duration-200',
                            isVoted
                              ? 'border-amber-400 bg-amber-500/10 shadow-lg'
                              : 'border-slate-700 bg-slate-800/50 hover:border-amber-500/50 hover:bg-slate-800'
                          )}
                          onClick={() => handleGalaVote(cat.id, nom.id)}
                        >
                          <CardContent className="p-3 flex items-center gap-3">
                            <Avatar className="h-10 w-10 ring-2 ring-slate-600">
                              <AvatarFallback className="bg-gradient-to-br from-amber-500 to-amber-700 text-white text-xs font-bold">
                                {nom.logo || nom.name.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className={cn(
                                'text-sm font-semibold truncate',
                                isVoted ? 'text-amber-300' : 'text-white'
                              )}>
                                {nom.name}
                              </p>
                              <p className="text-xs text-slate-400 truncate">
                                {nom.category} · {nom.city}
                              </p>
                            </div>
                            {isVoted && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                              >
                                <CheckCircle2 className="h-5 w-5 text-amber-400" />
                              </motion.div>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-2">
                    {galaVotes[cat.id] ? '✅ Votaste' : 'Toca para votar por tu favorito'}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Vote summary */}
          {Object.keys(galaVotes).length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-8"
            >
              <p className="text-slate-400 text-sm">
                Has votado en <span className="text-amber-400 font-bold">{Object.keys(galaVotes).length}/{GALA_CATEGORIES.length}</span> categorías
              </p>
              {Object.keys(galaVotes).length === GALA_CATEGORIES.length && (
                <p className="text-amber-400 font-bold mt-1">🎉 ¡Completaste todas tus votaciones!</p>
              )}
            </motion.div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. GAMIFICATION (Compact tabbed interface)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl sm:text-3xl font-black mb-2">
              Tu nivel de <span className="gradient-text-cofre">emprendedor</span> 🎮
            </h2>
            <p className="text-muted-foreground text-sm">Completa misiones, gana puntos y sube de nivel</p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {/* Tab buttons */}
            <div className="flex gap-1 mb-4 bg-muted rounded-lg p-1">
              {([
                { key: 'nivel' as const, label: 'Nivel', emoji: '🥉' },
                { key: 'misiones' as const, label: 'Misiones', emoji: '🎯' },
                { key: 'rachas' as const, label: 'Rachas', emoji: '🔥' },
              ]).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveGamificationTab(tab.key)}
                  className={cn(
                    'flex-1 py-2 rounded-md text-sm font-bold transition-all text-center',
                    activeGamificationTab === tab.key
                      ? 'bg-white dark:bg-slate-800 shadow-sm text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {tab.emoji} {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <Card className="overflow-hidden">
              {/* Nivel tab */}
              {activeGamificationTab === 'nivel' && (
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      className={cn('w-16 h-16 rounded-2xl flex items-center justify-center', currentLevel.bg)}
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      <span className="text-3xl">{currentLevel.emoji}</span>
                    </motion.div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-2xl font-black">{currentLevel.name}</h3>
                        <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-0">
                          Nivel {LEVELS.indexOf(currentLevel) + 1}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {USER_POINTS} pts
                        {nextLevel && ` → ${nextLevel.name} en ${nextLevel.minPoints - USER_POINTS} pts`}
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  {nextLevel && (
                    <div className="space-y-1.5 mb-4">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{currentLevel.name} ({currentLevel.minPoints})</span>
                        <span className="font-bold text-teal-600 dark:text-teal-400">{Math.round(levelProgress)}%</span>
                        <span className="text-muted-foreground">{nextLevel.name} ({nextLevel.minPoints})</span>
                      </div>
                      <Progress value={levelProgress} className="h-3" />
                    </div>
                  )}
                  {!nextLevel && (
                    <div className="text-center text-sm font-bold text-cyan-500 mt-2">
                      💎 ¡Nivel máximo alcanzado!
                    </div>
                  )}

                  {/* Level roadmap */}
                  <div className="flex gap-2">
                    {LEVELS.map((lvl) => (
                      <div
                        key={lvl.name}
                        className={cn(
                          'flex-1 py-2 rounded-lg text-xs font-bold text-center',
                          LEVELS.indexOf(lvl) <= LEVELS.indexOf(currentLevel)
                            ? 'bg-gradient-to-br from-teal-500 to-green-500 text-white'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {lvl.emoji} {lvl.name}
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}

              {/* Misiones tab */}
              {activeGamificationTab === 'misiones' && (
                <CardContent className="p-4">
                  <div className="grid sm:grid-cols-2 gap-2">
                    {MISSIONS.map((mission) => (
                      <div
                        key={mission.id}
                        className={cn(
                          'flex items-center gap-3 p-3 rounded-lg transition-all',
                          mission.done && 'bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/50'
                        )}
                      >
                        <span className="text-lg">{mission.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className={cn(
                            'text-sm font-medium',
                            mission.done && 'line-through text-muted-foreground'
                          )}>
                            {mission.label}
                          </p>
                          <p className="text-xs text-green-600 dark:text-green-400 font-bold">
                            +{mission.points} pts
                          </p>
                        </div>
                        {mission.done ? (
                          <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30 shrink-0" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}

              {/* Rachas tab */}
              {activeGamificationTab === 'rachas' && (
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    {STREAKS.map((streak, i) => (
                      <motion.div
                        key={streak.days}
                        initial={{ scale: 0.9 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={cn(
                          'flex-1 p-3 rounded-xl text-center border transition-all',
                          i === 0
                            ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800/50 shadow-sm'
                            : 'bg-card border-border'
                        )}
                      >
                        <div className="text-2xl">{streak.emoji}</div>
                        <div className="text-xs font-bold mt-1">{streak.label}</div>
                        {i === 0 && (
                          <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 border-0 text-[10px] mt-1">
                            Activa
                          </Badge>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Reto de la Semana — separate highlight card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-4"
            >
              <Card className="border-amber-300 dark:border-amber-700/50 overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-amber-400 via-red-500 to-amber-400" />
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-red-500 flex items-center justify-center">
                      <Trophy className="h-3.5 w-3.5 text-white" />
                    </div>
                    <h3 className="text-sm font-black">Reto de la Semana</h3>
                    <Badge className="bg-red-500 text-white border-0 text-[9px]">ACTIVO</Badge>
                  </div>

                  <p className="text-xs font-semibold mb-1">
                    Sube una foto de tu producto y etiqueta a @socialfinder
                  </p>
                  <p className="text-[11px] text-muted-foreground mb-3">
                    Comparte en tus redes y muestra de lo que eres capaz. ¡La comunidad votará!
                  </p>

                  <div className="flex flex-wrap items-center gap-3 mb-3 text-[11px]">
                    <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold">
                      <Trophy className="h-3 w-3" />
                      50 pts + Badge exclusiva
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      128 participantes
                    </span>
                    <span className="flex items-center gap-1 text-red-500 font-medium">
                      <Timer className="h-3 w-3" />
                      3 días restantes
                    </span>
                  </div>

                  <Button
                    onClick={() => toast.success('🎯 ¡Te inscribiste al reto!', {
                      description: 'Sube tu foto antes de que termine la semana',
                    })}
                    size="sm"
                    className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white hover:opacity-90 gap-1.5 font-bold"
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    Participar
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          8. LOGROS E INSIGNIAS (compact sub-section)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <h2 className="text-xl font-bold mb-1 flex items-center justify-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              Logros e insignias
            </h2>
            <p className="text-sm text-muted-foreground">Cada insignia suma puntos a tu trust score</p>
          </motion.div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 max-w-3xl mx-auto">
            {BADGES.map((badge, i) => {
              const Icon = badge.icon;
              const isEarned = DEMO_EARNED.includes(badge.id);
              return (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className={cn(
                    'text-center transition-all hover:shadow-md',
                    isEarned && 'border-green-200 dark:border-green-800/50'
                  )}>
                    <CardContent className="p-3">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 relative',
                        badge.bgColor
                      )}>
                        <Icon className={cn('h-5 w-5', badge.color)} />
                        {isEarned && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          </div>
                        )}
                      </div>
                      <p className={cn('text-[10px] font-bold', badge.color)}>{badge.name}</p>
                      <p className="text-[9px] text-muted-foreground mt-0.5">+{badge.trustImpact}% trust</p>
                      {isEarned && (
                        <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border-0 text-[8px] mt-1">
                          Obtenida
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          9. CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md mx-auto"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
              className="inline-block mb-4"
            >
              <span className="text-5xl">🏆</span>
            </motion.div>
            <h2 className="text-2xl font-black mb-3">Empieza a ganar premios</h2>
            <p className="text-muted-foreground mb-6">
              Registra tu negocio, completa misiones y sube en los rankings. ¡Tu esfuerzo tiene recompensa! 🎉
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/registro">
                <Button size="lg" className="hero-gradient text-white hover:opacity-90 gap-2">
                  <Store className="h-4 w-4" />
                  Registrar mi negocio
                </Button>
              </Link>
              <Link href="/cofre">
                <Button variant="outline" size="lg" className="gap-2 border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20">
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
