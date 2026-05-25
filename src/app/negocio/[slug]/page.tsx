'use client';

import { useState, useEffect } from 'react';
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
import {
  Star, Shield, ShieldCheck, Heart, MapPin, Phone, Instagram,
  MessageCircle, Clock, CreditCard, Truck, Tag, ArrowLeft,
  CheckCircle2, Send, Share2, Crown, Store, AlertCircle,
  Images, ChevronRight, Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES } from '@/lib/types';
import { getWhatsAppLink, timeAgo } from '@/lib/utils';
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
          className={`${cls} ${s <= Math.round(rating) ? 'fill-sf-gold text-sf-gold' : 'text-muted-foreground/25'}`}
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
          <Link href="/buscar">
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

  useEffect(() => { hydrate(); }, [hydrate]);

  // Use store businesses so admin changes (verify, COFRE, badges) are reflected
  const business = businesses.find(b => b.slug === slug);

  // ── 404 ──
  if (!business) return <NotFoundPage />;

  const fav = isFavorite(business.id);
  const businessReviews = reviews.filter(r => r.businessId === business.id);
  const categoryLabel = CATEGORIES.find(c => c.value === business.category)?.label ?? business.category;
  const gradient = getGradient(business.name);

  // Related businesses: same category and/or city, excluding self
  const related = businesses
    .filter(b => b.id !== business.id && (b.category === business.category || b.city === business.city))
    .sort((a, b) => {
      const aScore = (a.category === business.category ? 2 : 0) + (a.city === business.city ? 1 : 0) + a.trustScore * 0.01;
      const bScore = (b.category === business.category ? 2 : 0) + (b.city === business.city ? 1 : 0) + b.trustScore * 0.01;
      return bScore - aScore;
    })
    .slice(0, 4);

  // COFRE messages per spec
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

  const planLabel = business.plan === 'empresarial' ? '⭐ Empresarial' : business.plan === 'pro' ? 'Pro' : '';
  const planGradient = business.plan === 'empresarial' ? 'gold-gradient' : business.plan === 'pro' ? 'tech-gradient' : '';

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">

        {/* Back nav */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <Link href="/buscar" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-4">
            <ArrowLeft className="h-4 w-4" /> Volver a resultados
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* ═══════════════════════════════════════════
              MAIN COLUMN
              ═══════════════════════════════════════════ */}
          <div className="lg:col-span-2 space-y-5">

            {/* ── Cover + Logo ── */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}>
              {/* Cover */}
              <div className={`relative h-44 sm:h-56 md:h-64 -mx-4 sm:-mx-0 sm:rounded-xl overflow-hidden ${business.coverImage ? '' : 'bg-gradient-to-br ' + gradient}`}>
                {business.coverImage ? (
                  <img
                    src={business.coverImage}
                    alt={`Portada de ${business.name}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl sm:text-8xl font-black text-white/10 select-none">{business.name.charAt(0)}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {/* Plan badge on cover */}
                {planLabel && (
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                    <Badge className={`${planGradient} text-white border-0 text-xs font-bold px-2.5 py-1 gap-1 shadow-lg`}>
                      {business.plan === 'empresarial' && <Crown className="h-3 w-3" />}
                      {planLabel}
                    </Badge>
                  </div>
                )}
                {/* Favorite on cover */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 left-3 sm:top-4 sm:left-4 h-10 w-10 rounded-full bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black/70 backdrop-blur-sm"
                  onClick={() => fav ? removeFavorite(business.id) : addFavorite(business.id)}
                  aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                >
                  <Heart className={`h-5 w-5 transition-colors ${fav ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'}`} />
                </Button>
              </div>

              {/* Logo initials overlapping cover */}
              <div className="-mt-8 ml-4 sm:ml-6 relative z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-card border-4 border-card shadow-lg flex items-center justify-center">
                  <span className="text-xl sm:text-2xl font-bold text-sf-blue">{business.logo || business.name.charAt(0)}</span>
                </div>
              </div>
            </motion.div>

            {/* ── Name, Category, Location, Rating, Trust ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">{business.name}</h1>
                    {business.verified && (
                      <Badge className="bg-sf-blue/10 text-sf-blue border-0 gap-1 text-xs">
                        <ShieldCheck className="h-3.5 w-3.5" /> Verificado
                      </Badge>
                    )}
                    {business.cofreStatus !== 'none' && (
                      <CofreBadge size="sm" status={business.cofreStatus} clickable />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <Badge variant="outline" className="text-xs">{categoryLabel}</Badge>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {business.neighborhood}, {business.city}
                    </span>
                  </div>
                </div>

                {/* Rating + Trust */}
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <RatingStars rating={business.rating} />
                    <span className="text-sm font-semibold">{business.rating}</span>
                    <span className="text-sm text-muted-foreground">({business.reviewCount} reseñas)</span>
                  </div>
                  <TrustScore score={business.trustScore} size="md" showLabel />
                </div>
              </div>
            </motion.div>

            {/* ── Action Buttons: WhatsApp, Instagram, Share ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
              <div className="flex gap-2 flex-wrap">
                <a
                  href={getWhatsAppLink(business.whatsapp, `Hola, vi tu negocio ${business.name} en SOCIAL FINDER`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px]"
                >
                  <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white h-11">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </Button>
                </a>
                <a
                  href={`https://instagram.com/${business.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px]"
                >
                  <Button variant="outline" className="w-full gap-2 border-pink-300 text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-950/30 h-11">
                    <Instagram className="h-4 w-4" /> Instagram
                  </Button>
                </a>
                <Button
                  variant="outline"
                  className="gap-2 h-11 px-4"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4" /> {shared ? '¡Copiado!' : 'Compartir'}
                </Button>
              </div>
            </motion.div>

            {/* ── Badges ── */}
            {business.badges.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
                <div className="flex items-center gap-2 flex-wrap">
                  {business.badges.map(badge => (
                    <Badge key={badge} variant="secondary" className={`gap-1 ${badgeColor(badge)}`}>
                      {badgeIcon(badge)}
                      {badge}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            )}

            <Separator />

            {/* ── Description ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Sobre este negocio</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">{business.description}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* ── Tags ── */}
            {business.tags.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.22 }}>
                <div className="flex items-start gap-2">
                  <Tag className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                  <div className="flex flex-wrap gap-1.5">
                    {business.tags.map(tag => (
                      <Link key={tag} href={`/buscar?q=${encodeURIComponent(tag)}`}>
                        <Badge variant="outline" className="text-xs hover:bg-sf-blue/5 hover:border-sf-blue/30 hover:text-sf-blue cursor-pointer transition-smooth">
                          {tag}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Operational Info: Schedule, Payments, Delivery ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Información operativa</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {business.horario && (
                    <div className="flex items-start gap-3">
                      <Clock className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Horario</p>
                        <p className="text-sm text-muted-foreground">{business.horario}</p>
                      </div>
                    </div>
                  )}
                  {business.metodosPago.length > 0 && (
                    <div className="flex items-start gap-3">
                      <CreditCard className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                      <div>
                        <p className="text-sm font-medium mb-1.5">Métodos de pago</p>
                        <div className="flex flex-wrap gap-1.5">
                          {business.metodosPago.map(m => (
                            <Badge key={m} variant="outline" className="text-xs">{m}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {business.metodosEntrega.length > 0 && (
                    <div className="flex items-start gap-3">
                      <Truck className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                      <div>
                        <p className="text-sm font-medium mb-1.5">Métodos de entrega</p>
                        <div className="flex flex-wrap gap-1.5">
                          {business.metodosEntrega.map(m => (
                            <Badge key={m} variant="outline" className="text-xs">{m}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {business.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                      <div>
                        <p className="text-sm font-medium">Teléfono</p>
                        <p className="text-sm text-muted-foreground">{business.phone}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* ── COFRE Section ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.28 }}>
              <Card className={
                business.cofreStatus === 'active'
                  ? 'border-sf-teal/30 bg-sf-teal/5 dark:bg-sf-teal/10'
                  : business.cofreStatus === 'requested'
                    ? 'border-teal-400/40 border-dashed'
                    : 'border-dashed border-muted-foreground/20'
              }>
                <CardContent className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-xl shrink-0 ${
                      business.cofreStatus === 'active'
                        ? 'cofre-gradient'
                        : business.cofreStatus === 'requested'
                          ? 'bg-teal-50 dark:bg-teal-950/30'
                          : 'bg-muted'
                    }`}>
                      <Shield className={`h-5 w-5 ${
                        business.cofreStatus === 'active' ? 'text-white'
                          : business.cofreStatus === 'requested' ? 'text-teal-500'
                            : 'text-muted-foreground'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold text-sm ${
                          business.cofreStatus === 'active' ? 'text-sf-teal'
                            : business.cofreStatus === 'requested' ? 'text-teal-600 dark:text-teal-400'
                              : ''
                        }`}>COFRE</h3>
                        <CofreBadge size="sm" status={business.cofreStatus} />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                        {cofreMessages[business.cofreStatus].title}
                      </p>
                      {business.cofreStatus === 'active' && (
                        <Link href="/cofre">
                          <Button size="sm" className="cofre-gradient text-white gap-1.5">
                            <Shield className="h-3.5 w-3.5" /> Simular transacción COFRE
                          </Button>
                        </Link>
                      )}
                      {business.cofreStatus === 'none' && (
                        <p className="text-xs text-muted-foreground/70">{cofreMessages[business.cofreStatus].desc}</p>
                      )}
                      {business.cofreStatus === 'requested' && (
                        <p className="text-xs text-muted-foreground/70">{cofreMessages[business.cofreStatus].desc}</p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* ── Photo Gallery ── */}
            {business.feed.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }}>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Images className="h-4 w-4" /> Galería
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {business.feed.map((img, i) => (
                        <div
                          key={i}
                          className={`relative aspect-square rounded-lg overflow-hidden ${img ? '' : 'bg-gradient-to-br ' + GRADIENTS[(i + 1) % GRADIENTS.length]} group cursor-pointer`}
                        >
                          {img ? (
                            <img
                              src={img}
                              alt={`${business.name} foto ${i + 1}`}
                              className="absolute inset-0 w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-3xl font-bold text-white/20">{business.name.charAt(i + 1) || business.name.charAt(0)}</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-smooth flex items-center justify-center">
                            <Images className="h-6 w-6 text-white opacity-0 group-hover:opacity-80 transition-smooth" />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 text-center">Fotos demo · MVP piloto</p>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* ── Reviews ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.33 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Reseñas ({businessReviews.length})</CardTitle>
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-sf-gold text-sf-gold" />
                      <span className="text-sm font-semibold">{business.rating}</span>
                      <span className="text-xs text-muted-foreground">promedio</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {businessReviews.length === 0 ? (
                    <div className="py-8 text-center">
                      <Star className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Aún no hay reseñas para este negocio.</p>
                      <p className="text-xs text-muted-foreground/60 mt-1">Sé el primero en compartir tu experiencia.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
                      {businessReviews.map((review, idx) => (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.35 + idx * 0.04 }}
                        >
                          <div className="flex gap-3">
                            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                              <span className="text-xs font-semibold">{review.author.charAt(0)}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-medium">{review.author}</span>
                                <RatingStars rating={review.rating} size="sm" />
                                {review.verified && (
                                  <Badge variant="secondary" className="text-[10px] h-5 gap-0.5 bg-sf-blue/10 text-sf-blue">
                                    <CheckCircle2 className="h-2.5 w-2.5" /> Verificada
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{review.comment}</p>
                              <p className="text-xs text-muted-foreground/60 mt-1">
                                {new Date(review.date).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
                              </p>
                            </div>
                          </div>
                          {idx < businessReviews.length - 1 && <Separator className="mt-4" />}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* ── Add Review ── */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.38 }}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Deja tu reseña</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <Input
                    placeholder="Tu nombre"
                    value={reviewName}
                    onChange={e => setReviewName(e.target.value)}
                    className="max-w-xs"
                  />
                  <div>
                    <label className="text-sm text-muted-foreground block mb-1.5">Calificación</label>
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
                          <Star className={`h-6 w-6 ${s <= (hoverStar || reviewRating) ? 'fill-sf-gold text-sf-gold' : 'text-muted-foreground/25'}`} />
                        </button>
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">{reviewRating}/5</span>
                    </div>
                  </div>
                  <Textarea
                    placeholder="Escribe tu experiencia con este negocio..."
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

          </div>

          {/* ═══════════════════════════════════════════
              SIDEBAR
              ═══════════════════════════════════════════ */}
          <div className="space-y-5">

            {/* Trust Score Card */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.12 }}>
              <Card className="border-sf-blue/20">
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

            {/* Quick Info */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18 }}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Información</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {business.horario && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Horario</span>
                        <span className="text-sm font-medium">{business.horario}</span>
                      </div>
                      <Separator />
                    </>
                  )}
                  {business.metodosPago.length > 0 && (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm text-muted-foreground flex items-center gap-1.5 shrink-0"><CreditCard className="h-3.5 w-3.5" /> Pagos</span>
                        <div className="flex flex-wrap gap-1 justify-end">
                          {business.metodosPago.map(m => <Badge key={m} variant="outline" className="text-[10px] h-5">{m}</Badge>)}
                        </div>
                      </div>
                      <Separator />
                    </>
                  )}
                  {business.metodosEntrega.length > 0 && (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm text-muted-foreground flex items-center gap-1.5 shrink-0"><Truck className="h-3.5 w-3.5" /> Entrega</span>
                        <div className="flex flex-wrap gap-1 justify-end">
                          {business.metodosEntrega.map(m => <Badge key={m} variant="outline" className="text-[10px] h-5">{m}</Badge>)}
                        </div>
                      </div>
                      <Separator />
                    </>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Propietario</span>
                    <span className="text-sm font-medium">{business.owner}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Se unió</span>
                    <span className="text-sm font-medium">
                      {new Date(business.joinedDate).toLocaleDateString('es-CO', { year: 'numeric', month: 'short' })}
                    </span>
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
              <Link href={`/buscar?categoria=${encodeURIComponent(business.category)}`} className="text-sm text-sf-blue hover:underline flex items-center gap-1">
                Ver más <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((relBiz, i) => (
                <motion.div
                  key={relBiz.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                >
                  <Card className="group overflow-hidden hover:shadow-lg transition-smooth border-border/50">
                    {/* Mini cover */}
                    <div className={`relative h-24 bg-gradient-to-br ${getGradient(relBiz.name)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-black text-white/15">{relBiz.name.charAt(0)}</span>
                      </div>
                      {relBiz.verified && (
                        <Badge variant="secondary" className="absolute top-1.5 left-1.5 bg-blue-500/90 text-white text-[9px] gap-0.5 border-0 py-0 z-10">
                          <ShieldCheck className="h-2.5 w-2.5" /> Verificado
                        </Badge>
                      )}
                      {relBiz.cofreStatus === 'active' && (
                        <div className="absolute top-1.5 right-1.5 z-10">
                          <CofreBadge size="sm" status="active" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-3">
                      <Link href={`/negocio/${relBiz.slug}`}>
                        <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-sf-blue transition-smooth">{relBiz.name}</h3>
                      </Link>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{relBiz.shortDescription}</p>
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{relBiz.neighborhood}, {relBiz.city}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <TrustScore score={relBiz.trustScore} size="sm" />
                        <div className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-sf-gold text-sf-gold" />
                          <span className="text-xs font-medium">{relBiz.rating}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
