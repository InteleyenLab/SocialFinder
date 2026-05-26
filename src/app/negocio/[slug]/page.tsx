'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAppStore } from '@/stores/app-store';
import { TrustScore } from '@/components/shared/trust-score';
import { CofreBadge } from '@/components/shared/cofre-badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Star, Shield, ShieldCheck, Heart, MapPin, Phone, Instagram,
  MessageCircle, Clock, CreditCard, Truck, Tag, ArrowLeft,
  CheckCircle2, Send, Share2, Crown, Store, AlertCircle,
  ChevronRight, Sparkles, Facebook, Play, Eye, Users,
  Package, FileText, Zap, Globe, Bookmark, ThumbsUp, Flame, ExternalLink,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/types';
import { getWhatsAppLink, cn } from '@/lib/utils';
import { toast } from 'sonner';

/* ═══════════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════════ */

const GRADIENTS = [
  'from-blue-500/25 via-violet-500/20 to-teal-500/15',
  'from-emerald-500/25 via-cyan-500/20 to-blue-500/15',
  'from-amber-500/25 via-orange-500/20 to-rose-500/15',
  'from-violet-500/25 via-fuchsia-500/20 to-pink-500/15',
  'from-teal-500/25 via-green-500/20 to-emerald-500/15',
  'from-rose-500/25 via-pink-500/20 to-fuchsia-500/15',
];

function getGradient(name: string) {
  return GRADIENTS[name.charCodeAt(0) % GRADIENTS.length];
}

function RatingStars({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <Star
          key={s}
          className={cn(cls, s <= Math.round(rating) ? 'fill-sf-gold text-sf-gold' : 'text-muted-foreground/25')}
        />
      ))}
    </div>
  );
}

function badgeColor(badge: string) {
  const map: Record<string, string> = {
    'Verificado': 'bg-sf-blue/10 text-sf-blue',
    'COFRE Activo': 'bg-sf-teal/10 text-sf-teal',
    'Top Ventas': 'bg-sf-gold/10 text-sf-gold',
    'Excelencia': 'bg-sf-gold/10 text-sf-gold',
    'Profesional Certificado': 'bg-sf-violet/10 text-sf-violet',
    'Impacto Social': 'bg-sf-green/10 text-sf-green',
    'Eco-Friendly': 'bg-sf-green/10 text-sf-green',
    'Empresarial': 'bg-amber-500/10 text-amber-600',
    'Nuevo': 'bg-sf-violet/10 text-sf-violet',
  };
  return map[badge] || 'bg-muted text-muted-foreground';
}

function badgeIcon(badge: string) {
  if (badge === 'Verificado') return <ShieldCheck className="h-3 w-3" />;
  if (badge === 'COFRE Activo') return <Shield className="h-3 w-3" />;
  if (badge === 'Top Ventas') return <Crown className="h-3 w-3" />;
  if (badge === 'Nuevo') return <Sparkles className="h-3 w-3" />;
  return null;
}

// Parse "Lun-Dom 11:00-21:00" or "Lun-Vie 8:00-17:00, Sáb 9:00-14:00" or "24/7"
function isOpenNow(horario: string): { open: boolean; label: string } {
  if (!horario) return { open: false, label: 'Sin horario' };
  if (horario === '24/7') return { open: true, label: 'Abierto 24/7' };

  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon...
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const dayMap: Record<string, number[]> = {
    'Dom': [0], 'Lun': [1], 'Mar': [2], 'Mié': [3], 'Jue': [4], 'Vie': [5], 'Sáb': [6],
  };

  // Parse ranges like Lun-Dom, Lun-Vie
  function resolveDays(dayStr: string): number[] {
    const parts = dayStr.split('-');
    if (parts.length === 2) {
      const startDays = dayMap[parts[0]] || [];
      const endDays = dayMap[parts[1]] || [];
      if (startDays.length && endDays.length) {
        const result: number[] = [];
        let d = startDays[0];
        const end = endDays[0];
        while (d !== end) {
          result.push(d);
          d = (d + 1) % 7;
        }
        result.push(end);
        return result;
      }
    }
    return dayMap[dayStr] || [];
  }

  // Split by comma for multi-segment schedules
  const segments = horario.split(',').map(s => s.trim());

  for (const seg of segments) {
    // Try pattern: "DayRange HH:MM-HH:MM"
    const match = seg.match(/^(\S+)\s+(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/);
    if (match) {
      const days = resolveDays(match[1]);
      const openMin = parseInt(match[2]) * 60 + parseInt(match[3]);
      const closeMin = parseInt(match[4]) * 60 + parseInt(match[5]);
      if (days.includes(dayOfWeek) && currentTime >= openMin && currentTime <= closeMin) {
        return { open: true, label: 'Abierto ahora' };
      }
    }
  }

  return { open: false, label: 'Cerrado ahora' };
}

function formatNumber(n: number | undefined): string {
  if (n == null) return '0';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return n.toString();
}

function formatViews(n: number | undefined): string {
  if (n == null) return '0';
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

// Demo reel captions for videos
const REEL_CAPTIONS = [
  'Mira nuestro proceso creativo ✨',
  'Detrás de escena 🔥',
  'Así preparamos tu pedido 💚',
  'Nuevos productos disponibles 🛍️',
  'Un día en el negocio 🌟',
  'Cliente feliz 😍',
  'Transformación increíble ✨',
  'Te mostramos cómo hacemos todo 👀',
];

const AVATAR_GRADIENTS = [
  'from-sf-blue to-sf-violet',
  'from-sf-violet to-pink-500',
  'from-sf-green to-sf-teal',
  'from-sf-gold to-orange-500',
  'from-pink-500 to-rose-500',
  'from-sf-teal to-sf-blue',
];

const REVIEW_TAGS = [
  { label: 'Compra verificada', color: 'bg-sf-green/10 text-sf-green' },
  { label: 'Contacto por WhatsApp', color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  { label: 'COFRE piloto', color: 'bg-sf-teal/10 text-sf-teal' },
  { label: 'Cliente recurrente', color: 'bg-sf-violet/10 text-sf-violet' },
];

/* ═══════════════════════════════════════════════════════════
   404 Page
   ═══════════════════════════════════════════════════════════ */

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-5">
          <AlertCircle className="h-9 w-9 text-muted-foreground/60" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Negocio no encontrado</h1>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          Lo sentimos, no pudimos encontrar el negocio que buscas. Puede que haya sido eliminado o el enlace sea incorrecto.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/explorar">
            <Button className="gap-2 bg-sf-blue hover:bg-sf-blue/90">
              <MapPin className="h-4 w-4" /> Buscar negocios
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Ir al inicio
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Main Page
   ═══════════════════════════════════════════════════════════ */

export default function BusinessProfilePage() {
  const params = useParams();
  const slug = params.slug as string;

  const { businesses, reviews, isFavorite, addFavorite, removeFavorite, addReview, hydrate, hydrated } = useAppStore();
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);
  const [shared, setShared] = useState(false);
  const [activeTab, setActiveTab] = useState('feed');
  const [bioExpanded, setBioExpanded] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId); else next.add(postId);
      return next;
    });
  };

  useEffect(() => { hydrate(); }, [hydrate]);

  const business = businesses.find(b => b.slug === slug);

  if (!business) return <NotFoundPage />;

  const fav = isFavorite(business.id);
  const businessReviews = reviews.filter(r => r.businessId === business.id);
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;
  const gradient = getGradient(business.name);
  const openStatus = isOpenNow(business.horario);

  // Facebook & TikTok links
  const facebookUrl = business.facebook || `https://facebook.com/${business.name.toLowerCase().replace(/\s+/g, '')}`;
  const tiktokUrl = business.tiktok || `https://tiktok.com/@${business.name.toLowerCase().replace(/\s+/g, '')}`;

  // Related businesses
  const related = businesses
    .filter(b => b.id !== business.id && (b.category === business.category || b.city === business.city))
    .sort((a, b) => {
      const aScore = (a.category === business.category ? 2 : 0) + (a.city === business.city ? 1 : 0) + a.trustScore * 0.01;
      const bScore = (b.category === business.category ? 2 : 0) + (b.city === business.city ? 1 : 0) + b.trustScore * 0.01;
      return bScore - aScore;
    })
    .slice(0, 4);

  // COFRE messages
  const cofreMessages: Record<string, { title: string; desc: string }> = {
    active: {
      title: 'Este negocio participa en el flujo piloto de confianza COFRE dentro de SOCIAL FINDER.',
      desc: 'En el piloto, el flujo simula que tu pago queda protegido hasta que confirmes la recepción. En producción, COFRE retendría fondos reales.',
    },
    requested: {
      title: 'Este negocio solicitó activar COFRE. Validación en proceso.',
      desc: 'La protección de transacciones estará disponible próximamente para este negocio.',
    },
    none: {
      title: 'COFRE no está activo para este negocio.',
      desc: 'Las transacciones con este negocio no cuentan con protección de pago. Te recomendamos tomar precauciones.',
    },
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: business.name, url }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
      toast.success('¡Enlace copiado!');
    }
  };

  const handleSubmitReview = () => {
    if (!reviewName.trim() || !reviewComment.trim()) return;
    setSubmitting(true);
    addReview({
      businessId: business.id,
      author: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: false,
    });
    setReviewName('');
    setReviewRating(5);
    setReviewComment('');
    setSubmitting(false);
    toast.success('¡Reseña enviada! Se guardó en el panel admin demo.');
  };

  const planLabel = business.plan === 'empresarial' ? 'Empresarial' : business.plan === 'pro' ? 'Pro' : '';
  const planGradient = business.plan === 'empresarial' ? 'gold-gradient' : business.plan === 'pro' ? 'tech-gradient' : '';

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">

      {/* ═══════════════════════════════════════════
          COVER PHOTO
          ═══════════════════════════════════════════ */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className={cn(
          'relative h-56 sm:h-72 md:h-80 -mx-4 sm:-mx-0 sm:rounded-xl overflow-hidden',
          !business.coverImage && 'bg-gradient-to-br ' + gradient
        )}>
          {business.coverImage ? (
            <img src={business.coverImage} alt={`Portada de ${business.name}`} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-8xl sm:text-9xl font-black text-white/10 select-none">{business.name.charAt(0)}</span>
            </div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

          {/* Top bar: back + actions */}
          <div className="absolute top-0 left-0 right-0 p-3 sm:p-4 flex items-center justify-between z-10">
            <Link href="/explorar" className="flex items-center gap-1.5 text-sm text-white/90 hover:text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Volver
            </Link>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm text-white"
                onClick={handleShare}
                aria-label="Compartir"
              >
                <Share2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'h-9 w-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm',
                  fav ? 'text-red-400' : 'text-white'
                )}
                onClick={() => { if (fav) { removeFavorite(business.id); } else { addFavorite(business.id); } toast.success(fav ? 'Eliminado de favoritos' : 'Agregado a favoritos'); }}
                aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              >
                <Heart className={cn('h-4 w-4', fav && 'fill-current')} />
              </Button>
            </div>
          </div>

          {/* Plan badge */}
          {planLabel && (
            <div className="absolute top-14 sm:top-16 right-3 sm:right-4 z-10">
              <Badge className={cn(planGradient, 'text-white border-0 text-xs font-bold px-2.5 py-1 gap-1 shadow-lg')}>
                {business.plan === 'empresarial' && <Crown className="h-3 w-3" />}
                {planLabel}
              </Badge>
            </div>
          )}
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto px-4">

        {/* ═══════════════════════════════════════════
            AVATAR + HEADER ROW
            ═══════════════════════════════════════════ */}
        <div className="-mt-12 relative z-10">
          {/* Avatar */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-card border-4 border-card shadow-xl flex items-center justify-center overflow-hidden">
            {business.avatarImage ? (
              <img src={business.avatarImage} alt={business.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl sm:text-3xl font-bold text-sf-blue">{business.logo || business.name.charAt(0)}</span>
            )}
          </div>
        </div>

        {/* Name + badges */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} className="mt-3 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold">{business.name}</h1>
            {business.verified && (
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sf-blue text-white">
                <ShieldCheck className="h-4 w-4" />
              </span>
            )}
            {business.cofreStatus !== 'none' && (
              <CofreBadge size="sm" status={business.cofreStatus} clickable />
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs">{categoryLabel}</Badge>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {business.neighborhood}, {business.city}
            </span>
            {/* Open/Closed status */}
            <span className={cn(
              'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full',
              openStatus.open
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : 'bg-red-500/10 text-red-600 dark:text-red-400'
            )}>
              <span className={cn('w-1.5 h-1.5 rounded-full', openStatus.open ? 'bg-emerald-500' : 'bg-red-500')} />
              {openStatus.label}
            </span>
          </div>

          {/* Rating inline */}
          <div className="flex items-center gap-2">
            <RatingStars rating={business.rating} size="sm" />
            <span className="text-sm font-semibold">{business.rating}</span>
            <span className="text-sm text-muted-foreground">({business.reviewCount} reseñas)</span>
            <TrustScore score={business.trustScore} size="sm" showLabel />
          </div>
        </motion.div>

        {/* ═══════════════════════════════════════════
            SOCIAL METRICS ROW
            ═══════════════════════════════════════════ */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
          <div className="flex items-center gap-6 mt-4 py-3 border-y border-border/50">
            <div className="text-center">
              <p className="text-lg font-bold">{formatNumber(business.followers)}</p>
              <p className="text-xs text-muted-foreground">Seguidores</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">{business.publications ?? 0}</p>
              <p className="text-xs text-muted-foreground">Publicaciones</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold">{business.clientsServed ?? 0}</p>
              <p className="text-xs text-muted-foreground">Clientes</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-sf-green">{business.responseTime}</p>
              <p className="text-xs text-muted-foreground">Respuesta</p>
            </div>
          </div>
        </motion.div>

        {/* ═══════════════════════════════════════════
            BIO SECTION
            ═══════════════════════════════════════════ */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.17 }} className="mt-3">
          <p className={cn('text-sm leading-relaxed text-muted-foreground', !bioExpanded && 'line-clamp-2')}>
            {business.description}
          </p>
          {business.description.length > 120 && (
            <button
              onClick={() => setBioExpanded(!bioExpanded)}
              className="text-sm font-semibold text-foreground/80 hover:text-foreground mt-0.5 transition-colors"
            >
              {bioExpanded ? 'Ver menos' : 'Ver más'}
            </button>
          )}
          {/* Hashtag pills */}
          {business.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {business.tags.map(tag => (
                <Link key={tag} href={`/explorar?q=${encodeURIComponent(tag)}`}>
                  <span className="text-xs text-sf-blue hover:text-sf-blue/80 cursor-pointer transition-colors">#{tag}</span>
                </Link>
              ))}
            </div>
          )}
          {/* Website link */}
          {business.website && (
            <a
              href={business.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-sf-blue hover:text-sf-blue/80 mt-2 transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              {business.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </motion.div>

        {/* ═══════════════════════════════════════════
            ACTION BUTTONS
            ═══════════════════════════════════════════ */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
          <div className="flex gap-2 mt-4 flex-wrap">
            <a
              href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[120px]"
            >
              <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white h-10 text-sm">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </Button>
            </a>
            <a
              href={`https://instagram.com/${business.instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="icon" className="h-10 w-10 border-pink-300 text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30">
                <Instagram className="h-4 w-4" />
              </Button>
            </a>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-10 w-10 border-blue-300 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30">
                <Facebook className="h-4 w-4" />
              </Button>
            </a>
            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="icon" className="h-10 w-10 border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.91a8.27 8.27 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.32z"/></svg>
              </Button>
            </a>
            <Button
              variant="outline"
              className="gap-2 h-10 px-3"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" /> <span className="hidden sm:inline">{shared ? '¡Copiado!' : 'Compartir'}</span>
            </Button>
            <Button
              variant="outline"
              className={cn('gap-2 h-10 px-3', fav && 'border-red-300 text-red-500')}
              onClick={() => { if (fav) { removeFavorite(business.id); } else { addFavorite(business.id); } toast.success(fav ? 'Eliminado de favoritos' : 'Agregado a favoritos'); }}
            >
              <Bookmark className={cn('h-4 w-4', fav && 'fill-current')} /> <span className="hidden sm:inline">{fav ? 'Guardado' : 'Guardar'}</span>
            </Button>
            {business.cofreStatus === 'active' && (
              <Link href="/cofre">
                <Button size="sm" className="cofre-gradient text-white gap-1.5 h-10">
                  <Shield className="h-4 w-4" /> COFRE
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* ═══════════════════════════════════════════
            STORIES / HIGHLIGHTS ROW
            ═══════════════════════════════════════════ */}
        {(business.stories?.length ?? 0) > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <div className="mt-5 flex gap-4 overflow-x-auto pb-2 scrollbar-none">
              {business.stories.map((story) => (
                <div key={story.id} className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group">
                  <div className={cn(
                    'w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full p-[3px] bg-gradient-to-br from-sf-violet via-sf-blue to-sf-green',
                    !story.hasNew && 'opacity-50'
                  )}>
                    <div className="w-full h-full rounded-full border-2 border-card overflow-hidden">
                      <img src={story.image} alt={story.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <span className="text-[10px] sm:text-xs text-muted-foreground text-center max-w-[72px] truncate">{story.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════
            MAIN LAYOUT: CONTENT + SIDEBAR
            ═══════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5">

          {/* ──── MAIN COLUMN ──── */}
          <div className="lg:col-span-2">

            {/* TABS */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full overflow-x-auto justify-start sm:justify-center mb-4 bg-muted/50">
                <TabsTrigger value="feed" className="gap-1 text-xs sm:text-sm"><FileText className="h-3.5 w-3.5" /> Feed</TabsTrigger>
                <TabsTrigger value="videos" className="gap-1 text-xs sm:text-sm"><Play className="h-3.5 w-3.5" /> Videos</TabsTrigger>
                <TabsTrigger value="services" className="gap-1 text-xs sm:text-sm"><Package className="h-3.5 w-3.5" /> Servicios</TabsTrigger>
                <TabsTrigger value="reviews" className="gap-1 text-xs sm:text-sm"><Star className="h-3.5 w-3.5" /> Reseñas</TabsTrigger>
                <TabsTrigger value="info" className="gap-1 text-xs sm:text-sm"><AlertCircle className="h-3.5 w-3.5" /> Info</TabsTrigger>
                <TabsTrigger value="cofre" className="gap-1 text-xs sm:text-sm"><Shield className="h-3.5 w-3.5" /> COFRE</TabsTrigger>
              </TabsList>

              {/* ──── FEED TAB ──── */}
              <TabsContent value="feed">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>

                  {/* Post Grid - Mixed social feed layout */}
                  {(business.posts?.length ?? 0) > 0 ? (
                    <div className="space-y-3">
                      {(() => {
                        // Group posts: every 3rd is a featured card, the other 2 are compact grid
                        const groups: { type: 'featured'; post: typeof business.posts[0] } | { type: 'compact'; posts: typeof business.posts }[] = [];
                        let i = 0;
                        while (i < business.posts.length) {
                          if (i % 3 === 0) {
                            groups.push({ type: 'featured', post: business.posts[i] });
                            i++;
                          } else {
                            const compactPosts = business.posts.slice(i, i + 2);
                            groups.push({ type: 'compact', posts: compactPosts });
                            i += compactPosts.length;
                          }
                        }
                        return groups.map((group, gIdx) => {
                          if (group.type === 'featured') {
                            const post = group.post;
                            const isLiked = likedPosts.has(post.id);
                            return (
                              <motion.div
                                key={post.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: gIdx * 0.06 }}
                              >
                                <Card className="overflow-hidden">
                                  <div className="relative aspect-square sm:aspect-[4/3]">
                                    <img src={post.image} alt={post.caption} className="absolute inset-0 w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                                      <p className="text-white text-sm sm:text-base font-medium line-clamp-2 leading-snug">{post.caption}</p>
                                      <span className="text-white/60 text-xs mt-1 block">{post.timeAgo}</span>
                                    </div>
                                  </div>
                                  <CardContent className="p-3 sm:p-4">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-4">
                                        <button
                                          onClick={() => toggleLike(post.id)}
                                          className="flex items-center gap-1.5 group/like"
                                        >
                                          <Heart className={cn('h-5 w-5 transition-all group-hover/like:scale-110', isLiked ? 'fill-red-500 text-red-500' : 'text-muted-foreground')} />
                                          <span className={cn('text-sm font-semibold', isLiked ? 'text-red-500' : 'text-muted-foreground')}>{post.likes + (isLiked ? 1 : 0)}</span>
                                        </button>
                                        <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                                          <MessageCircle className="h-5 w-5" />
                                          <span className="text-sm font-semibold">{post.comments}</span>
                                        </button>
                                      </div>
                                      <button
                                        onClick={() => { addFavorite(business.id); toast.success('Guardado en favoritos'); }}
                                        className="text-muted-foreground hover:text-foreground transition-colors"
                                      >
                                        <Bookmark className="h-5 w-5" />
                                      </button>
                                    </div>
                                  </CardContent>
                                </Card>
                              </motion.div>
                            );
                          }
                          // Compact pair
                          return (
                            <motion.div
                              key={`compact-${gIdx}`}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: gIdx * 0.06 }}
                            >
                              <div className="grid grid-cols-2 gap-1 sm:gap-2">
                                {group.posts.map(post => (
                                  <div key={post.id} className="group relative aspect-square rounded-lg overflow-hidden cursor-pointer">
                                    <img src={post.image} alt={post.caption} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                                      <div className="hidden group-hover:flex items-center gap-3 text-white text-sm font-semibold">
                                        <span className="flex items-center gap-1"><Heart className="h-4 w-4 fill-current" /> {post.likes}</span>
                                        <span className="flex items-center gap-1"><MessageCircle className="h-4 w-4" /> {post.comments}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          );
                        });
                      })()}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <FileText className="h-10 w-10 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">Aún no hay publicaciones.</p>
                    </div>
                  )}
                </motion.div>
              </TabsContent>

              {/* ──── VIDEOS TAB ──── */}
              <TabsContent value="videos">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  {business.feed.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {business.feed.slice(0, 6).map((img, i) => {
                        const views = Math.floor(Math.random() * 15000 + 500);
                        const likes = Math.floor(Math.random() * 800 + 50);
                        const isTrending = i < 3;
                        return (
                          <div key={i} className="relative aspect-[9/16] rounded-xl overflow-hidden group cursor-pointer bg-gradient-to-br from-gray-900 to-gray-800">
                            <img src={img} alt={`Video ${i + 1}`} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />

                            {/* Animated play button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <motion.div
                                className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <Play className="h-7 w-7 text-white fill-white ml-1" />
                              </motion.div>
                            </div>

                            {/* Business name overlay top-left */}
                            <div className="absolute top-2 left-2 right-10">
                              <div className="flex items-center gap-1.5">
                                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-sm overflow-hidden shrink-0">
                                  {business.avatarImage ? (
                                    <img src={business.avatarImage} alt="" className="w-full h-full object-cover" />
                                  ) : (
                                    <span className="text-[8px] font-bold text-white flex items-center justify-center h-full">{business.name.charAt(0)}</span>
                                  )}
                                </div>
                                <span className="text-white text-[10px] font-semibold truncate drop-shadow-lg">{business.name}</span>
                              </div>
                            </div>

                            {/* Reel badge top-right */}
                            <div className="absolute top-2 right-2 flex items-center gap-1">
                              {isTrending && (
                                <Badge className="text-[8px] bg-red-500/90 text-white border-0 px-1.5 py-0 gap-0.5 shadow-lg">
                                  <Flame className="h-2.5 w-2.5" /> Tendencia
                                </Badge>
                              )}
                              <Badge variant="secondary" className="text-[8px] bg-black/50 text-white border-0 px-1.5 py-0 backdrop-blur-sm">Reel</Badge>
                            </div>

                            {/* Bottom overlay with caption + stats */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pt-8 pb-3 px-3">
                              <p className="text-white text-xs font-medium line-clamp-2 leading-snug mb-2">
                                {REEL_CAPTIONS[i % REEL_CAPTIONS.length]}
                              </p>
                              <div className="flex items-center gap-3 text-white/80 text-[10px]">
                                <span className="flex items-center gap-0.5"><Eye className="h-3 w-3" /> {formatViews(views)}</span>
                                <span className="flex items-center gap-0.5"><Heart className="h-3 w-3" /> {formatViews(likes)}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <Play className="h-10 w-10 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">Aún no hay videos.</p>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground mt-3 text-center">Videos demo · MVP piloto</p>
                </motion.div>
              </TabsContent>

              {/* ──── SERVICES TAB ──── */}
              <TabsContent value="services">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {business.tags.map((tag, i) => {
                      const feedImg = business.feed[i % business.feed.length];
                      return (
                        <Card key={tag} className="group overflow-hidden hover:shadow-md transition-shadow">
                          {feedImg && (
                            <div className="relative h-32 overflow-hidden">
                              <img src={feedImg} alt={tag} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </div>
                          )}
                          <CardContent className="p-3">
                            <h4 className="font-semibold text-sm capitalize">{tag.replace(/-/g, ' ')}</h4>
                            <p className="text-xs text-muted-foreground mt-1">Servicio disponible · Consultar precio</p>
                            <a
                              href={getWhatsAppLink(business.whatsapp, `Hola, me interesa el servicio de ${tag} de ${business.name}`)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button size="sm" variant="outline" className="mt-2 gap-1 text-xs h-8">
                                <MessageCircle className="h-3 w-3" /> Consultar
                              </Button>
                            </a>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  {business.tags.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                      <Package className="h-10 w-10 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No hay servicios registrados.</p>
                    </div>
                  )}
                </motion.div>
              </TabsContent>

              {/* ──── REVIEWS TAB ──── */}
              <TabsContent value="reviews">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  {/* Rating overview */}
                  <Card className="mb-4">
                    <CardContent className="p-4 flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-4xl font-bold">{business.rating}</p>
                        <RatingStars rating={business.rating} />
                        <p className="text-xs text-muted-foreground mt-1">{business.reviewCount} reseñas</p>
                      </div>
                      <div className="flex-1 space-y-1.5">
                        {[5, 4, 3, 2, 1].map(star => {
                          const pct = star === 5 ? 60 : star === 4 ? 25 : star === 3 ? 10 : star === 2 ? 3 : 2;
                          return (
                            <div key={star} className="flex items-center gap-2">
                              <span className="text-xs w-3 text-right">{star}</span>
                              <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                              <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                                <div className="h-full bg-sf-gold rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-xs text-muted-foreground w-8">{pct}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Review list */}
                  <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
                    {businessReviews.length === 0 ? (
                      <div className="py-8 text-center">
                        <Star className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Aún no hay reseñas. ¡Sé el primero!</p>
                      </div>
                    ) : (
                      businessReviews.map((review, idx) => {
                        const gradientIdx = review.author.charCodeAt(0) % AVATAR_GRADIENTS.length;
                        const avatarGrad = AVATAR_GRADIENTS[gradientIdx];
                        const tagIdx = idx % REVIEW_TAGS.length;
                        return (
                          <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: idx * 0.04 }}
                          >
                            <Card>
                              <CardContent className="p-4">
                                <div className="flex gap-3">
                                  <div className={cn('w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center shrink-0 shadow-sm', avatarGrad)}>
                                    <span className="text-sm font-bold text-white">{review.author.charAt(0)}</span>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm font-semibold">{review.author}</span>
                                      <RatingStars rating={review.rating} size="sm" />
                                      {review.verified && (
                                        <Badge variant="secondary" className="text-[10px] h-5 gap-0.5 bg-sf-blue/10 text-sf-blue">
                                          <CheckCircle2 className="h-2.5 w-2.5" /> Verificada
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{review.comment}</p>
                                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                                      <Badge variant="secondary" className={cn('text-[9px] h-4 gap-0.5 px-1.5 border-0', REVIEW_TAGS[tagIdx].color)}>
                                        {REVIEW_TAGS[tagIdx].label}
                                      </Badge>
                                      {idx % 3 === 0 && (
                                        <Badge variant="secondary" className="text-[9px] h-4 gap-0.5 px-1.5 border-0 bg-sf-gold/10 text-sf-gold">
                                          <ThumbsUp className="h-2.5 w-2.5" /> Recomendado
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-xs text-muted-foreground/60 mt-2">
                                      {new Date(review.date).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      })
                    )}
                  </div>

                  {/* Add review form */}
                  <Card className="mt-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">Deja tu reseña</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 space-y-3">
                      <Input
                        placeholder="Tu nombre"
                        value={reviewName}
                        onChange={e => setReviewName(e.target.value)}
                        className="max-w-xs"
                      />
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(s => (
                          <button
                            key={s}
                            type="button"
                            className="p-0.5 hover:scale-110 transition-transform"
                            onMouseEnter={() => setHoverStar(s)}
                            onMouseLeave={() => setHoverStar(0)}
                            onClick={() => setReviewRating(s)}
                          >
                            <Star className={cn('h-6 w-6', s <= (hoverStar || reviewRating) ? 'fill-sf-gold text-sf-gold' : 'text-muted-foreground/25')} />
                          </button>
                        ))}
                        <span className="text-sm text-muted-foreground ml-2">{reviewRating}/5</span>
                      </div>
                      <Textarea
                        placeholder="Escribe tu experiencia..."
                        value={reviewComment}
                        onChange={e => setReviewComment(e.target.value)}
                        rows={3}
                      />
                      <Button
                        onClick={handleSubmitReview}
                        disabled={!reviewName.trim() || !reviewComment.trim() || submitting}
                        className="gap-2 bg-sf-blue hover:bg-sf-blue/90"
                      >
                        <Send className="h-4 w-4" /> {submitting ? 'Enviando...' : 'Enviar reseña'}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* ──── INFO TAB ──── */}
              <TabsContent value="info">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Hours */}
                    {business.horario && (
                      <Card>
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className={cn('p-2.5 rounded-xl', openStatus.open ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
                            <Clock className={cn('h-5 w-5', openStatus.open ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')} />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">Horario</p>
                            <p className="text-sm text-muted-foreground">{business.horario}</p>
                            <span className={cn('text-xs font-medium', openStatus.open ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
                              {openStatus.label}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Payment methods */}
                    {business.metodosPago.length > 0 && (
                      <Card>
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className="p-2.5 rounded-xl bg-sf-violet/10">
                            <CreditCard className="h-5 w-5 text-sf-violet" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">Métodos de pago</p>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {business.metodosPago.map(m => (
                                <Badge key={m} variant="outline" className="text-xs">{m}</Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Delivery methods */}
                    {business.metodosEntrega.length > 0 && (
                      <Card>
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className="p-2.5 rounded-xl bg-sf-blue/10">
                            <Truck className="h-5 w-5 text-sf-blue" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">Entrega</p>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {business.metodosEntrega.map(m => (
                                <Badge key={m} variant="outline" className="text-xs">{m}</Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Phone */}
                    {business.phone && (
                      <Card>
                        <CardContent className="p-4 flex items-start gap-3">
                          <div className="p-2.5 rounded-xl bg-sf-green/10">
                            <Phone className="h-5 w-5 text-sf-green" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">Teléfono</p>
                            <p className="text-sm text-muted-foreground">{business.phone}</p>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Owner */}
                    <Card>
                      <CardContent className="p-4 flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-sf-gold/10">
                          <Users className="h-5 w-5 text-sf-gold" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Propietario</p>
                          <p className="text-sm text-muted-foreground">{business.owner}</p>
                          <p className="text-xs text-muted-foreground/60 mt-0.5">
                            Se unió {new Date(business.joinedDate).toLocaleDateString('es-CO', { year: 'numeric', month: 'long' })}
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Response time */}
                    <Card>
                      <CardContent className="p-4 flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-sf-green/10">
                          <Zap className="h-5 w-5 text-sf-green" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Tiempo de respuesta</p>
                          <p className="text-sm text-sf-green font-semibold">{business.responseTime}</p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Website / Social */}
                    <Card>
                      <CardContent className="p-4 flex items-start gap-3">
                        <div className="p-2.5 rounded-xl bg-sf-blue/10">
                          <Globe className="h-5 w-5 text-sf-blue" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">Redes sociales</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <a href={`https://instagram.com/${business.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:text-pink-600">
                              <Instagram className="h-5 w-5" />
                            </a>
                            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                              <Facebook className="h-5 w-5" />
                            </a>
                            <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100">
                              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.91a8.27 8.27 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.32z"/></svg>
                            </a>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Badges */}
                  {business.badges.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold mb-2">Distinciones</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        {business.badges.map(badge => (
                          <Badge key={badge} variant="secondary" className={cn('gap-1', badgeColor(badge))}>
                            {badgeIcon(badge)}
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </TabsContent>

              {/* ──── COFRE TAB ──── */}
              <TabsContent value="cofre">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <Card className={cn(
                    business.cofreStatus === 'active'
                      ? 'border-sf-teal/30 bg-sf-teal/5 dark:bg-sf-teal/10'
                      : business.cofreStatus === 'requested'
                        ? 'border-teal-400/40 border-dashed'
                        : 'border-dashed border-muted-foreground/20'
                  )}>
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          'p-3 rounded-xl shrink-0',
                          business.cofreStatus === 'active' ? 'cofre-gradient'
                            : business.cofreStatus === 'requested' ? 'bg-teal-50 dark:bg-teal-950/30'
                              : 'bg-muted'
                        )}>
                          <Shield className={cn(
                            'h-7 w-7',
                            business.cofreStatus === 'active' ? 'text-white'
                              : business.cofreStatus === 'requested' ? 'text-teal-500'
                                : 'text-muted-foreground'
                          )} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className={cn(
                              'text-lg font-bold',
                              business.cofreStatus === 'active' ? 'text-sf-teal'
                                : business.cofreStatus === 'requested' ? 'text-teal-600 dark:text-teal-400'
                                  : ''
                            )}>COFRE</h3>
                            <CofreBadge size="sm" status={business.cofreStatus} />
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                            {cofreMessages[business.cofreStatus].title}
                          </p>
                          {business.cofreStatus !== 'active' && (
                            <p className="text-xs text-muted-foreground/70 mb-3">{cofreMessages[business.cofreStatus].desc}</p>
                          )}
                          {business.cofreStatus === 'active' && (
                            <>
                              <p className="text-xs text-muted-foreground/70 mb-4">{cofreMessages[business.cofreStatus].desc}</p>
                              <Link href="/cofre">
                                <Button className="cofre-gradient text-white gap-2">
                                  <Shield className="h-4 w-4" /> Simular transacción COFRE
                                </Button>
                              </Link>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* How COFRE works */}
                  <Card className="mt-4">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">¿Cómo funciona COFRE?</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {[
                          { step: '1', title: 'Compras', desc: 'Realizas tu compra al negocio a través de SOCIAL FINDER' },
                          { step: '2', title: 'COFRE protege', desc: 'Tu pago queda protegido hasta que confirmes la recepción' },
                          { step: '3', title: 'Confirmas', desc: 'Recibes tu producto/servicio y confirmas la satisfacción' },
                          { step: '4', title: 'Se libera', desc: 'El pago se libera al vendedor automáticamente' },
                        ].map(item => (
                          <div key={item.step} className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full cofre-gradient text-white flex items-center justify-center text-xs font-bold shrink-0">{item.step}</div>
                            <div>
                              <p className="text-sm font-medium">{item.title}</p>
                              <p className="text-xs text-muted-foreground">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>

          {/* ═══════════════════════════════════════════
              SIDEBAR (Desktop sticky conversion panel)
              ═══════════════════════════════════════════ */}
          <div className="hidden lg:block">
            <div className="sticky top-20 space-y-5">

              {/* ── Conversion Panel ── */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.12 }}>
                <Card className="border-sf-blue/20">
                  <CardContent className="p-5 space-y-4">
                    {/* Contactar section */}
                    <div>
                      <h3 className="text-sm font-semibold mb-2.5">Contactar</h3>
                      <a
                        href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white h-11">
                          <MessageCircle className="h-4 w-4" /> WhatsApp
                        </Button>
                      </a>
                    </div>

                    {/* Simular COFRE */}
                    {business.cofreStatus === 'active' && (
                      <Link href="/cofre" className="block">
                        <Button variant="outline" className="w-full gap-2 h-11 border-sf-teal/30 text-sf-teal hover:bg-sf-teal/5">
                          <Shield className="h-4 w-4" /> Simular COFRE
                        </Button>
                      </Link>
                    )}

                    <Separator />

                    {/* Horario */}
                    {business.horario && (
                      <div className="flex items-center gap-2.5">
                        <div className={cn('p-2 rounded-lg', openStatus.open ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
                          <Clock className={cn('h-4 w-4', openStatus.open ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className={cn('text-sm font-semibold', openStatus.open ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
                            {openStatus.label}
                          </span>
                          <p className="text-xs text-muted-foreground truncate">{business.horario}</p>
                        </div>
                      </div>
                    )}

                    {/* Métodos de pago compact */}
                    {business.metodosPago.length > 0 && (
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-1.5">Métodos de pago</h4>
                        <div className="flex flex-wrap gap-1">
                          {business.metodosPago.slice(0, 4).map(m => (
                            <span key={m} className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{m}</span>
                          ))}
                          {business.metodosPago.length > 4 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">+{business.metodosPago.length - 4}</span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Ver disponibilidad */}
                    <a
                      href={getWhatsAppLink(business.whatsapp, `Hola, quiero consultar disponibilidad de ${business.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-sf-blue hover:text-sf-blue/80 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      Ver disponibilidad
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Trust Score Card */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
                <Card>
                  <CardContent className="p-5 text-center">
                    <TrustScore score={business.trustScore} size="lg" showLabel />
                    <Separator className="my-4" />
                    <div className="space-y-2 text-left text-sm">
                      {business.verified && (
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-sf-green shrink-0" />
                          <span>Identidad verificada</span>
                        </div>
                      )}
                      {business.cofreStatus === 'active' && (
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-sf-teal shrink-0" />
                          <span>Flujo piloto COFRE activo</span>
                        </div>
                      )}
                      {business.cofreStatus === 'requested' && (
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-teal-500 shrink-0" />
                          <span>COFRE solicitado</span>
                        </div>
                      )}
                      {business.reviewCount >= 20 && (
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-sf-gold shrink-0" />
                          <span>Múltiples reseñas (demo)</span>
                        </div>
                      )}
                      {business.badges.includes('Top Ventas') && (
                        <div className="flex items-center gap-2">
                          <Crown className="h-4 w-4 text-sf-gold shrink-0" />
                          <span>Alto volumen de ventas</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* CTA: Register similar business */}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}>
                <Card className="hero-gradient text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-8 translate-x-8" />
                  <CardContent className="p-5 relative">
                    <Store className="h-8 w-8 text-white/80 mb-3" />
                    <h3 className="font-semibold text-lg mb-1">¿Tienes un negocio similar?</h3>
                    <p className="text-sm text-white/75 mb-4 leading-relaxed">
                      Regístrate en SOCIAL FINDER y llega a más compradores. Planes desde gratis.
                    </p>
                    <Link href="/registro">
                      <Button variant="secondary" className="gap-2 w-full">
                        Registrar mi negocio <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════
            RELATED BUSINESSES
            ═══════════════════════════════════════════ */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="mt-10"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold">Negocios relacionados</h2>
              <Link href={`/explorar?categoria=${encodeURIComponent(business.category)}`} className="text-sm text-sf-blue hover:underline flex items-center gap-1">
                Ver más <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {related.map((relBiz, i) => (
                <motion.div
                  key={relBiz.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                >
                  <Link href={`/negocio/${relBiz.slug}`}>
                    <Card className="group overflow-hidden hover:shadow-lg transition-shadow border-border/50 h-full !py-0 !gap-0 rounded-lg">
                      {/* Mini cover */}
                      <div className={cn('relative h-24 sm:h-28 bg-gradient-to-br rounded-t-lg', getGradient(relBiz.name))}>
                        {relBiz.coverImage ? (
                          <img src={relBiz.coverImage} alt={relBiz.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-black text-white/15">{relBiz.name.charAt(0)}</span>
                          </div>
                        )}
                        {relBiz.verified && (
                          <Badge variant="secondary" className="absolute top-1.5 left-1.5 bg-blue-500/90 text-white text-[9px] gap-0.5 border-0 py-0 z-10">
                            <ShieldCheck className="h-2.5 w-2.5" />
                          </Badge>
                        )}
                        {relBiz.cofreStatus === 'active' && (
                          <div className="absolute top-1.5 right-1.5 z-10">
                            <CofreBadge size="sm" status="active" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-2.5 sm:p-3">
                        <h3 className="font-semibold text-xs sm:text-sm line-clamp-1 group-hover:text-sf-blue transition-colors">{relBiz.name}</h3>
                        <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1">{relBiz.neighborhood}, {relBiz.city}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                          <span className="text-xs font-medium">{relBiz.rating}</span>
                          <span className="text-[10px] text-muted-foreground">· {relBiz.reviewCount}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* ═══════════════════════════════════════════
          MOBILE BOTTOM ACTION BAR
          ═══════════════════════════════════════════ */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-t border-border/50 safe-area-bottom">
        <div className="flex items-center justify-around max-w-lg mx-auto px-2 py-1.5">
          <a
            href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 text-green-600 hover:text-green-700 transition-colors py-1 px-2"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-[9px] font-medium">WhatsApp</span>
          </a>
          <a
            href={`https://instagram.com/${business.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 text-pink-500 hover:text-pink-600 transition-colors py-1 px-2"
          >
            <Instagram className="h-5 w-5" />
            <span className="text-[9px] font-medium">Instagram</span>
          </a>
          <a href={facebookUrl} target="_blank" rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 text-blue-600 hover:text-blue-700 transition-colors py-1 px-2"
          >
            <Facebook className="h-5 w-5" />
            <span className="text-[9px] font-medium">Facebook</span>
          </a>
          <a href={tiktokUrl} target="_blank" rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors py-1 px-2"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.91a8.27 8.27 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.32z"/></svg>
            <span className="text-[9px] font-medium">TikTok</span>
          </a>
          {business.cofreStatus === 'active' ? (
            <Link href="/cofre" className="flex flex-col items-center gap-0.5 text-sf-teal hover:text-sf-teal/80 transition-colors py-1 px-2">
              <Shield className="h-5 w-5" />
              <span className="text-[9px] font-medium">COFRE</span>
            </Link>
          ) : (
            <button
              onClick={handleShare}
              className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors py-1 px-2"
            >
              <Share2 className="h-5 w-5" />
              <span className="text-[9px] font-medium">Compartir</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
