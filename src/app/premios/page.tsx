'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, ShieldCheck, Clock, Zap, Trophy, TrendingUp,
  BadgeCheck, Star, ChevronRight,
  CheckCircle2, Target, Crown, Store,
  Eye, Play, Heart, Flame, Gem,
  Medal, Sparkles, Rocket, Newspaper, Users, Timer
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

  const podiumOrder = [1, 0, 2]; // 2nd, 1st, 3rd display order

  if (rank > 2) return null;

  const displayIndex = podiumOrder[rank];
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
  const [, setActiveLevel] = useState(0);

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

  // Reel data — use businesses with feed images (deterministic views/likes)
  const REEL_CAPTIONS = [
    'Mira cómo preparamos nuestro producto estrella 🌟',
    'Detrás de escena del emprendimiento 💪',
    'Así empieza un negocio desde cero 🚀',
    'El secreto de nuestra confianza 🔒',
    'Un día en la vida de un emprendedor ✨',
    'Conoce nuestra historia de crecimiento 📈',
  ];

  const reelData = businesses
    .filter(b => b.feed && b.feed.length > 0)
    .slice(0, 8)
    .map((b, i) => ({
      id: b.id,
      image: b.feed[0],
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

  return (
    <div className="min-h-screen">

      {/* ═══════════════════════════════════════════════════════
          1. HERO EDITORIAL
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-20 md:py-28">
        {/* Gradient background */}
        <div className="absolute inset-0 hero-gradient opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Confetti */}
        <ConfettiRain />
        <SparkleEffect />

        <div className="container mx-auto px-4 text-center relative z-10">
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
          2. STORIES FEED
          ═══════════════════════════════════════════════════════ */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="h-5 w-5 text-orange-500" />
            <h2 className="text-lg font-bold">Historias de emprendedores</h2>
            <Badge variant="secondary" className="text-xs ml-1">EN VIVO</Badge>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x snap-mandatory">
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
                    <Image
                      src={biz.coverImage}
                      alt={biz.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="128px"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-azul-500 to-violeta-600" />
                  )}
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Ring indicator */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 via-pink-500 to-violeta-600 p-0.5">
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
      </section>

      {/* ═══════════════════════════════════════════════════════
          2B. EN TENDENCIA — Reels Horizontal Scroll
          ═══════════════════════════════════════════════════════ */}
      <section className="py-8 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-4"
          >
            <Flame className="h-6 w-6 text-red-500" />
            <h2 className="text-xl font-black">En tendencia en SOCIAL FINDER</h2>
            <Badge className="bg-red-500 text-white border-0 text-xs gap-1">
              <Flame className="h-2.5 w-2.5" />
              HOT
            </Badge>
          </motion.div>

          <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x snap-mandatory">
            {reelData.slice(0, 6).map((reel, i) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="snap-start shrink-0 w-40 sm:w-44"
              >
                <div className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
                  <Image
                    src={reel.image}
                    alt={reel.business}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="176px"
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
                    <Badge className="bg-violeta-600/80 text-white border-0 text-[9px] backdrop-blur-sm">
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

      <Separator className="container mx-auto" />

      {/* ═══════════════════════════════════════════════════════
          3. RANKINGS
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12">
        <div className="container mx-auto px-4">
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

          {/* ── Top Confianza ── */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-azul-500 to-violeta-600 flex items-center justify-center">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-xl font-bold">Top Confianza</h3>
              <Badge variant="secondary" className="text-xs">Trust Score</Badge>
            </div>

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

            {/* 4th and 5th */}
            <div className="max-w-md mx-auto space-y-2">
              {topConfianza.slice(3, 5).map((biz, i) => (
                <motion.div
                  key={biz.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="hover:shadow-sm transition-smooth">
                    <CardContent className="p-3 flex items-center gap-3">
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
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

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
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-verde-500 to-verde-600 flex items-center justify-center">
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
                        <AvatarFallback className="text-[9px] font-bold bg-verde-50 text-verde-700 dark:bg-verde-900/30 dark:text-verde-300">
                          {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs truncate flex-1">{biz.name}</span>
                      <span className="text-xs font-bold text-verde-600 dark:text-verde-400">{biz.reviewCount}</span>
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
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-oro-500 to-oro-600 flex items-center justify-center">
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
                        <AvatarFallback className="text-[9px] font-bold bg-oro-50 text-oro-600 dark:bg-oro-900/30 dark:text-oro-400">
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
              <Card className="h-full border-violet-200 dark:border-violeta-700/30">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violeta-500 to-violeta-600 flex items-center justify-center">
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
                        <AvatarFallback className="text-[9px] font-bold bg-violeta-50 text-violeta-600 dark:bg-violeta-900/30 dark:text-violeta-300">
                          {biz.logo || biz.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs truncate flex-1">{biz.name}</span>
                      <span className="text-xs font-bold text-violeta-600 dark:text-violeta-400">{biz.trustScore}%</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* ── Emprendedor de la Semana ── */}
          {emprendedorSemana && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-10"
            >
              <Card className="overflow-hidden border-amber-300 dark:border-amber-700/50 shadow-oro">
                <div className="relative">
                  <div className="absolute inset-0 gold-gradient opacity-10" />
                  <CardContent className="p-6 relative">
                    <div className="flex items-center gap-2 mb-4">
                      <Crown className="h-5 w-5 text-amber-500" />
                      <h3 className="text-lg font-bold">Emprendedor de la Semana</h3>
                      <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-0 text-xs">
                        ⭐ Destacado
                      </Badge>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden ring-4 ring-amber-300/50 shadow-lg">
                          {emprendedorSemana.coverImage ? (
                            <Image
                              src={emprendedorSemana.coverImage}
                              alt={emprendedorSemana.name}
                              width={96}
                              height={96}
                              className="object-cover w-full h-full"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                              <span className="text-white font-bold text-2xl">
                                {emprendedorSemana.logo}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="absolute -top-2 -right-2 text-2xl">👑</div>
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <h4 className="text-xl font-black">{emprendedorSemana.name}</h4>
                        <p className="text-muted-foreground text-sm">
                          {emprendedorSemana.owner} · {emprendedorSemana.category} · {emprendedorSemana.city}
                        </p>
                        <p className="text-sm mt-2 text-muted-foreground italic">
                          &quot;{emprendedorSemana.shortDescription}&quot;
                        </p>
                        <div className="flex flex-wrap gap-3 mt-3 justify-center sm:justify-start">
                          <span className="text-sm font-bold text-teal-600 dark:text-teal-400">
                            🛡️ {emprendedorSemana.trustScore}% confianza
                          </span>
                          <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                            ⭐ {emprendedorSemana.rating} rating
                          </span>
                          <span className="text-sm font-bold text-verde-600 dark:text-verde-400">
                            📊 {emprendedorSemana.reviewCount} reseñas
                          </span>
                          <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-0 text-xs">
                            COFRE Activo
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3B. NOTICIAS DE LA COMUNIDAD
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Newspaper className="h-6 w-6 text-azul-600 dark:text-azul-400" />
              <h2 className="text-2xl sm:text-3xl font-black">Noticias de la comunidad</h2>
            </div>
            <p className="text-muted-foreground">Lo último en el ecosistema emprendedor de SOCIAL FINDER</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              {
                headline: 'Sabor Cartagena supera 100 clientes en COFRE piloto',
                category: 'COFRE',
                categoryColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
                description: 'El restaurante cartagenero alcanzó un hito histórico al completar más de 100 transacciones seguras con el sistema COFRE, demostrando la confianza del modelo.',
                date: '4 Mar 2026',
              },
              {
                headline: 'Crecimiento del 45% en nuevos negocios registrados',
                category: 'Crecimiento',
                categoryColor: 'bg-verde-100 text-verde-700 dark:bg-verde-900/30 dark:text-verde-300',
                description: 'Durante febrero, la plataforma registró un incremento significativo de emprendedores que se suman a la comunidad de confianza en Cartagena.',
                date: '2 Mar 2026',
              },
              {
                headline: 'Comunidad SUPERADORAS lanza programa de mentoría',
                category: 'Comunidad',
                categoryColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
                description: 'Las emprendedoras del sector belleza inician un ciclo de mentorías gratuitas para nuevas emprendedoras en la plataforma SOCIAL FINDER.',
                date: '28 Feb 2026',
              },
              {
                headline: 'Gala SOCIAL FINDER anuncia categorías 2026',
                category: 'Evento',
                categoryColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
                description: 'Se confirman 5 categorías para la primera gala anual que celebrará a los emprendedores más confiables de la ciudad.',
                date: '25 Feb 2026',
              },
            ].map((news, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-4 flex flex-col h-full">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={cn('border-0 text-[10px]', news.categoryColor)}>
                        {news.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">{news.date}</span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug mb-2 group-hover:text-azul-600 dark:group-hover:text-azul-400 transition-colors line-clamp-2">
                      {news.headline}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                      {news.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-border/50">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-azul-500 to-violeta-600 flex items-center justify-center">
                        <Newspaper className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="text-[10px] text-muted-foreground font-medium">SOCIAL FINDER News</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="container mx-auto" />

      {/* ═══════════════════════════════════════════════════════
          4. GALA SECTION
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 relative overflow-hidden">
        {/* Dark elegant background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#131c31] to-[#0B1120]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, #F59E0B 1px, transparent 1px), radial-gradient(circle at 75% 75%, #F59E0B 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="container mx-auto px-4 relative z-10">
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
                              ? 'border-amber-400 bg-amber-500/10 shadow-oro'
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
          5. GAMIFICATION
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-2">
              Tu nivel de <span className="gradient-text-cofre">emprendedor</span> 🎮
            </h2>
            <p className="text-muted-foreground">Completa misiones, gana puntos y sube de nivel</p>
          </motion.div>

          {/* Level Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto mb-8"
          >
            <Card className="border-teal-200 dark:border-teal-800 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-amber-400 via-slate-400 to-cyan-400" />
              <CardContent className="p-6">
                {/* Current Level */}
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
                  <div className="space-y-1.5">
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
                <div className="flex gap-2 mt-4">
                  {LEVELS.map((lvl, i) => (
                    <button
                      key={lvl.name}
                      onClick={() => setActiveLevel(i)}
                      className={cn(
                        'flex-1 py-2 rounded-lg text-xs font-bold transition-all text-center',
                        i <= LEVELS.indexOf(currentLevel)
                          ? 'bg-gradient-to-br from-teal-500 to-verde-500 text-white shadow-teal'
                          : 'bg-muted text-muted-foreground'
                      )}
                    >
                      {lvl.emoji} {lvl.name}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Missions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mb-8"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-verde-600" />
              Misiones activas
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {MISSIONS.map((mission, i) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className={cn(
                    'transition-all cursor-pointer hover:shadow-md',
                    mission.done && 'border-verde-200 dark:border-verde-800/50 bg-verde-50/50 dark:bg-verde-900/10'
                  )}>
                    <CardContent className="p-3 flex items-center gap-3">
                      <span className="text-xl">{mission.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          'text-sm font-medium',
                          mission.done && 'line-through text-muted-foreground'
                        )}>
                          {mission.label}
                        </p>
                        <p className="text-xs text-verde-600 dark:text-verde-400 font-bold">
                          +{mission.points} pts
                        </p>
                      </div>
                      {mission.done ? (
                        <CheckCircle2 className="h-5 w-5 text-verde-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground/30" />
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Streaks */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              Rachas activas
            </h3>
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
                      ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800/50 shadow-oro'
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
          </motion.div>

          {/* Reto de la Semana */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto mt-8"
          >
            <Card className="border-amber-300 dark:border-amber-700/50 overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-amber-400 via-red-500 to-amber-400" />
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-red-500 flex items-center justify-center">
                    <Trophy className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-lg font-black">Reto de la Semana</h3>
                  <Badge className="bg-red-500 text-white border-0 text-[10px]">ACTIVO</Badge>
                </div>

                <p className="text-sm font-semibold mb-1">
                  Sube una foto de tu producto y etiqueta a @socialfinder
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  Comparte en tus redes y muestra de lo que eres capaz. ¡La comunidad votará por el mejor contenido!
                </p>

                <div className="flex flex-wrap items-center gap-4 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold">
                    <Trophy className="h-3.5 w-3.5" />
                    50 puntos + Badge exclusiva
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    128 participantes
                  </div>
                  <div className="flex items-center gap-1.5 text-red-500 font-medium">
                    <Timer className="h-3.5 w-3.5" />
                    3 días restantes
                  </div>
                </div>

                <Button
                  onClick={() => toast.success('🎯 ¡Te inscribiste al reto!', {
                    description: 'Sube tu foto antes de que termine la semana',
                  })}
                  className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white hover:opacity-90 gap-2 font-bold"
                >
                  <Trophy className="h-4 w-4" />
                  Participar
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. REELS / TIKTOK MODULE
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-2">
              <Play className="h-5 w-5 text-violeta-600 dark:text-violeta-400" />
              <h2 className="text-xl font-bold">Reels</h2>
              <Badge variant="secondary" className="text-xs">Tendencia</Badge>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {reelData.map((reel, i) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer shadow-md"
              >
                <Image
                  src={reel.image}
                  alt={reel.business}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Trending badge */}
                {reel.trending && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-red-500 text-white border-0 text-[10px] gap-1">
                      <Flame className="h-2.5 w-2.5" />
                      Tendencia
                    </Badge>
                  </div>
                )}

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="h-5 w-5 text-white fill-white" />
                  </motion.div>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-xs font-bold truncate">{reel.business}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-white/80 text-[10px] flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {reel.views >= 1000 ? `${(reel.views / 1000).toFixed(1)}K` : reel.views}
                    </span>
                    <span className="text-white/80 text-[10px] flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      {reel.likes}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. INSIGNIAS (Compact sub-section)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-10 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-6"
          >
            <h2 className="text-xl font-bold mb-1">Insignias de confianza 🏅</h2>
            <p className="text-sm text-muted-foreground">Cada insignia suma puntos a tu trust score</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 max-w-4xl mx-auto">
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
                    isEarned && 'border-verde-200 dark:border-verde-800/50'
                  )}>
                    <CardContent className="p-3">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2 relative',
                        badge.bgColor
                      )}>
                        <Icon className={cn('h-5 w-5', badge.color)} />
                        {isEarned && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-verde-500 text-white flex items-center justify-center">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          </div>
                        )}
                      </div>
                      <p className={cn('text-xs font-bold', badge.color)}>{badge.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">+{badge.trustImpact}% trust</p>
                      {isEarned && (
                        <Badge className="bg-verde-100 text-verde-700 dark:bg-verde-900/30 dark:text-verde-300 border-0 text-[9px] mt-1">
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
          8. CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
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
                <Button size="lg" className="hero-gradient text-white hover:opacity-90 gap-2 shadow-azul">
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
