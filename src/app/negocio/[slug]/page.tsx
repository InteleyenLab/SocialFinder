'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { BUSINESSES, REVIEWS } from '@/data/mock-data';
import { useAppStore } from '@/stores/app-store';
import { TrustScore } from '@/components/shared/trust-score';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Star,
  Shield,
  ShieldCheck,
  Heart,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  Calendar,
  Tag,
  ArrowLeft,
  CheckCircle2,
  Send,
  Clock,
  CreditCard,
  Truck,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Gradient colors based on business name initial
const GRADIENT_PALETTES: Record<string, string[]> = {
  A: ['from-rose-400 to-orange-300', 'from-pink-400 to-rose-300', 'from-orange-400 to-amber-300'],
  B: ['from-blue-400 to-cyan-300', 'from-indigo-400 to-blue-300', 'from-cyan-400 to-teal-300'],
  C: ['from-amber-400 to-yellow-300', 'from-orange-400 to-amber-300', 'from-yellow-400 to-lime-300'],
  D: ['from-violet-400 to-purple-300', 'from-purple-400 to-fuchsia-300', 'from-fuchsia-400 to-pink-300'],
  E: ['from-emerald-400 to-green-300', 'from-green-400 to-teal-300', 'from-teal-400 to-cyan-300'],
  F: ['from-sky-400 to-blue-300', 'from-blue-400 to-indigo-300', 'from-indigo-400 to-violet-300'],
  G: ['from-green-400 to-emerald-300', 'from-teal-400 to-green-300', 'from-emerald-400 to-lime-300'],
  H: ['from-pink-400 to-rose-300', 'from-rose-400 to-red-300', 'from-red-400 to-orange-300'],
  I: ['from-indigo-400 to-violet-300', 'from-blue-400 to-indigo-300', 'from-violet-400 to-purple-300'],
  J: ['from-amber-400 to-orange-300', 'from-orange-400 to-red-300', 'from-yellow-400 to-amber-300'],
  K: ['from-teal-400 to-emerald-300', 'from-cyan-400 to-teal-300', 'from-emerald-400 to-green-300'],
  L: ['from-lime-400 to-green-300', 'from-green-400 to-emerald-300', 'from-yellow-400 to-lime-300'],
  M: ['from-purple-400 to-violet-300', 'from-fuchsia-400 to-purple-300', 'from-violet-400 to-indigo-300'],
  N: ['from-neutral-400 to-stone-300', 'from-zinc-400 to-neutral-300', 'from-stone-400 to-amber-300'],
  O: ['from-orange-400 to-amber-300', 'from-amber-400 to-yellow-300', 'from-red-400 to-orange-300'],
  P: ['from-pink-400 to-fuchsia-300', 'from-rose-400 to-pink-300', 'from-fuchsia-400 to-purple-300'],
  Q: ['from-cyan-400 to-sky-300', 'from-sky-400 to-blue-300', 'from-teal-400 to-cyan-300'],
  R: ['from-red-400 to-rose-300', 'from-rose-400 to-pink-300', 'from-orange-400 to-red-300'],
  S: ['from-sky-400 to-cyan-300', 'from-blue-400 to-sky-300', 'from-cyan-400 to-teal-300'],
  T: ['from-teal-400 to-cyan-300', 'from-emerald-400 to-teal-300', 'from-cyan-400 to-sky-300'],
  U: ['from-blue-400 to-indigo-300', 'from-sky-400 to-blue-300', 'from-indigo-400 to-violet-300'],
  V: ['from-violet-400 to-purple-300', 'from-purple-400 to-fuchsia-300', 'from-indigo-400 to-violet-300'],
  W: ['from-emerald-400 to-teal-300', 'from-green-400 to-emerald-300', 'from-teal-400 to-cyan-300'],
  X: ['from-fuchsia-400 to-pink-300', 'from-purple-400 to-fuchsia-300', 'from-pink-400 to-rose-300'],
  Y: ['from-yellow-400 to-amber-300', 'from-amber-400 to-orange-300', 'from-lime-400 to-yellow-300'],
  Z: ['from-zinc-400 to-neutral-300', 'from-neutral-400 to-stone-300', 'from-slate-400 to-zinc-300'],
};

function getGradients(name: string): string[] {
  const initial = name.charAt(0).toUpperCase();
  return GRADIENT_PALETTES[initial] || ['from-sf-blue/20 to-sf-violet/20', 'from-sf-violet/20 to-sf-green/20', 'from-sf-green/20 to-sf-blue/20'];
}

function RatingStars({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const iconSize = size === 'sm' ? 'h-3 w-3' : size === 'md' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconSize} ${star <= Math.round(rating) ? 'fill-sf-gold text-sf-gold' : 'text-muted-foreground/30'}`}
        />
      ))}
    </div>
  );
}

export default function BusinessProfilePage() {
  const params = useParams();
  const slug = params.slug as string;
  const business = BUSINESSES.find((b) => b.slug === slug);

  const { reviews, isFavorite, addFavorite, removeFavorite, addReview, hydrate, hydrated } = useAppStore();
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hoverStar, setHoverStar] = useState(0);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // 404 handling
  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold mb-2">Negocio no encontrado</h1>
          <p className="text-muted-foreground mb-6">
            Lo sentimos, no pudimos encontrar el negocio que buscas.
          </p>
          <Link href="/buscar">
            <Button className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver a buscar
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  const fav = isFavorite(business.id);
  const businessReviews = reviews.filter((r) => r.businessId === business.id);
  const gradients = getGradients(business.name);
  const planLabel = business.plan === 'empresarial' ? '⭐ Empresarial' : business.plan === 'pro' ? 'Pro' : 'Gratis';
  const planColor = business.plan === 'empresarial' ? 'gold-gradient' : business.plan === 'pro' ? 'tech-gradient' : 'bg-muted';
  const categoryLabel = business.category.charAt(0).toUpperCase() + business.category.slice(1).replace('-', ' ');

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
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <Link href="/buscar" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-smooth mb-4">
            <ArrowLeft className="h-4 w-4" />
            Volver a resultados
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Photo Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl overflow-hidden">
                {/* Cover image as large first item */}
                <div
                  className="relative aspect-square col-span-2 row-span-2 bg-gradient-to-br bg-cover bg-center"
                  style={{ backgroundImage: business.coverImage ? `url(${business.coverImage})` : undefined }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${gradients[0]} flex items-center justify-center`}>
                    {business.logo ? (
                      <span className="text-6xl font-bold text-white/80">{business.logo}</span>
                    ) : (
                      <span className="text-6xl font-bold text-white/30">{business.name.charAt(0)}</span>
                    )}
                  </div>
                  <span className="absolute bottom-3 left-3 text-sm font-medium text-white/60">
                    {business.name}
                  </span>
                </div>
                {/* Feed images */}
                {business.feed.map((_, i) => (
                  <div
                    key={i}
                    className={`relative aspect-square bg-gradient-to-br ${gradients[(i + 1) % gradients.length]} flex items-center justify-center`}
                  >
                    <span className="text-3xl font-bold text-white/30">
                      {business.name.charAt(i + 1) || business.name.charAt(0)}
                    </span>
                  </div>
                ))}
                {/* Fill grid if fewer than 5 total images */}
                {(1 + business.feed.length) < 5 &&
                  Array.from({ length: 5 - 1 - business.feed.length }).map((_, i) => (
                    <div
                      key={`fill-${i}`}
                      className={`relative aspect-square bg-gradient-to-br ${gradients[(1 + business.feed.length + i) % gradients.length]} flex items-center justify-center`}
                    >
                      <span className="text-3xl font-bold text-white/20">
                        {business.name.charAt(i + 2) || business.name.charAt(0)}
                      </span>
                    </div>
                  ))}
              </div>
            </motion.div>

            {/* Business Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <h1 className="text-xl sm:text-2xl font-bold truncate">{business.name}</h1>
                        <Badge variant="secondary" className="text-xs">{categoryLabel}</Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span>{business.neighborhood}, {business.city}</span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <TrustScore score={business.trustScore} size="md" />
                        <div className="flex items-center gap-1.5">
                          <RatingStars rating={business.rating} size="sm" />
                          <span className="text-sm font-medium">{business.rating}</span>
                          <span className="text-sm text-muted-foreground">({business.reviewCount} reseñas)</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      className="shrink-0 h-10 w-10 rounded-full"
                      onClick={() => (fav ? removeFavorite(business.id) : addFavorite(business.id))}
                    >
                      <Heart className={`h-5 w-5 ${fav ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Badges */}
            {business.badges.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
              >
                <Card>
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-center gap-2 flex-wrap">
                      {business.badges.map((badge) => (
                        <Badge
                          key={badge}
                          variant="secondary"
                          className={`gap-1 ${
                            badge === 'Verificado'
                              ? 'bg-sf-blue/10 text-sf-blue'
                              : badge === 'COFRE Activo'
                              ? 'bg-sf-teal/10 text-sf-teal'
                              : badge === 'Top Ventas'
                              ? 'bg-sf-gold/10 text-sf-gold'
                              : badge === 'Profesional Certificado'
                              ? 'bg-sf-violet/10 text-sf-violet'
                              : badge === 'Impacto Social'
                              ? 'bg-sf-green/10 text-sf-green'
                              : badge === 'Eco-Friendly'
                              ? 'bg-sf-green/10 text-sf-green'
                              : badge === 'Empresarial'
                              ? 'bg-amber-500/10 text-amber-600'
                              : badge === 'Artesanal'
                              ? 'bg-amber-500/10 text-amber-600'
                              : badge === 'Garantía'
                              ? 'bg-sf-blue/10 text-sf-blue'
                              : badge === 'Experiencia Local'
                              ? 'bg-sf-green/10 text-sf-green'
                              : badge === 'RETIE'
                              ? 'bg-sf-violet/10 text-sf-violet'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {badge === 'Verificado' && <ShieldCheck className="h-3 w-3" />}
                          {badge === 'COFRE Activo' && <Shield className="h-3 w-3" />}
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Descripción</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">{business.description}</p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Contacto</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={`https://wa.me/${business.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white">
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </Button>
                    </a>
                    <a
                      href={`https://instagram.com/${business.instagram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full gap-2 border-pink-300 text-pink-600 hover:bg-pink-50 dark:hover:bg-pink-950/30">
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </Button>
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{business.phone}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* COFRE Section */}
            {business.cofreStatus === 'active' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Card className="border-sf-teal/30 bg-sf-teal/5 dark:bg-sf-teal/10">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-sf-teal/10">
                        <Shield className="h-6 w-6 text-sf-teal" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-sf-teal mb-1">Transacciones con COFRE</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          Este negocio usa COFRE para transacciones más seguras. Tu dinero está protegido hasta que confirmes la recepción del servicio o producto.
                        </p>
                        <Link href="/cofre">
                          <Button className="gap-2 bg-[#0F766E] hover:bg-[#0F766E]/90 text-white">
                            <Shield className="h-4 w-4" />
                            Simular transacción COFRE
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            {business.cofreStatus === 'requested' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Card className="border-teal-300 dark:border-teal-700 border-2 border-dashed">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/30">
                        <Shield className="h-6 w-6 text-teal-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-teal-600 dark:text-teal-400 mb-1">COFRE Solicitado</h3>
                        <p className="text-sm text-muted-foreground">
                          Este negocio ha solicitado activar COFRE. La protección de transacciones estará disponible próximamente.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
            {business.cofreStatus === 'none' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <Card className="border-dashed border-muted-foreground/20">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-muted">
                        <Shield className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">Protección COFRE no disponible</h3>
                        <p className="text-sm text-muted-foreground">
                          Este negocio aún no tiene COFRE activo. Las transacciones no cuentan con protección de pago.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Reviews Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Reseñas ({businessReviews.length})</CardTitle>
                    <div className="flex items-center gap-1.5">
                      <Star className="h-4 w-4 fill-sf-gold text-sf-gold" />
                      <span className="text-sm font-medium">{business.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {businessReviews.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      Aún no hay reseñas para este negocio.
                    </p>
                  ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar pr-1">
                      {businessReviews.map((review, idx) => (
                        <motion.div
                          key={review.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.5 + idx * 0.05 }}
                        >
                          <div className="flex gap-3">
                            <Avatar className="h-9 w-9 shrink-0">
                              <AvatarFallback className="text-xs bg-muted">
                                {review.author.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-medium">{review.author}</span>
                                <RatingStars rating={review.rating} size="sm" />
                                {review.verified && (
                                  <Badge variant="secondary" className="text-[10px] h-5 gap-0.5 bg-sf-blue/10 text-sf-blue">
                                    <CheckCircle2 className="h-2.5 w-2.5" />
                                    Verificada
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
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

            {/* Add Review Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Deja tu reseña</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-4">
                  <div>
                    <Input
                      placeholder="Tu nombre"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="max-w-xs"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground block mb-1.5">Calificación</label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="p-0.5 hover:scale-110 transition-transform"
                          onMouseEnter={() => setHoverStar(star)}
                          onMouseLeave={() => setHoverStar(0)}
                          onClick={() => setReviewRating(star)}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= (hoverStar || reviewRating)
                                ? 'fill-sf-gold text-sf-gold'
                                : 'text-muted-foreground/30'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-sm text-muted-foreground ml-2">{reviewRating}/5</span>
                    </div>
                  </div>
                  <div>
                    <Textarea
                      placeholder="Escribe tu experiencia con este negocio..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <Button
                    onClick={handleSubmitReview}
                    disabled={!reviewName.trim() || !reviewComment.trim() || submitting}
                    className="gap-2"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Enviando...' : 'Enviar reseña'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Información rápida</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Plan</span>
                    <Badge className={`${planColor} text-white border-0 text-xs`}>
                      {planLabel}
                    </Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      Se unió
                    </span>
                    <span className="text-sm font-medium">
                      {new Date(business.joinedDate).toLocaleDateString('es-CO', { year: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Categoría</span>
                    <Badge variant="secondary" className="text-xs">{categoryLabel}</Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Propietario</span>
                    <span className="text-sm font-medium">{business.owner}</span>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      Horario
                    </span>
                    <span className="text-sm font-medium">{business.horario}</span>
                  </div>
                  <Separator />
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5 shrink-0">
                      <CreditCard className="h-3.5 w-3.5" />
                      Pagos
                    </span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {business.metodosPago.map((m) => (
                        <Badge key={m} variant="outline" className="text-[10px] h-5">{m}</Badge>
                      ))}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5 shrink-0">
                      <Truck className="h-3.5 w-3.5" />
                      Entrega
                    </span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {business.metodosEntrega.map((m) => (
                        <Badge key={m} variant="outline" className="text-[10px] h-5">{m}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Etiquetas
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {business.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Trust Score Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
            >
              <Card className="border-sf-blue/20">
                <CardContent className="p-4 sm:p-6">
                  <div className="text-center">
                    <ShieldCheck className={`h-10 w-10 mx-auto mb-2 ${
                      business.trustScore >= 85 ? 'text-sf-green' : business.trustScore >= 70 ? 'text-sf-gold' : 'text-orange-500'
                    }`} />
                    <div className="text-3xl font-bold mb-1">{business.trustScore}%</div>
                    <p className="text-sm text-muted-foreground">Puntuación de Confianza</p>
                    <Separator className="my-3" />
                    <div className="space-y-2 text-left text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-sf-green" />
                        <span>Identidad verificada</span>
                      </div>
                      {business.cofreStatus === 'active' && (
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-sf-teal" />
                          <span>Pagos seguros con COFRE</span>
                        </div>
                      )}
                      {business.cofreStatus === 'requested' && (
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4 text-teal-500" />
                          <span>COFRE solicitado</span>
                        </div>
                      )}
                      {business.reviewCount >= 20 && (
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-sf-gold" />
                          <span>Múltiples reseñas verificadas</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
            >
              <Card className="cofre-gradient text-white">
                <CardContent className="p-4 sm:p-6 text-center">
                  <h3 className="font-semibold text-lg mb-2">¿Tienes un negocio?</h3>
                  <p className="text-sm text-white/80 mb-4">
                    Únete a Social Finder y llega a miles de clientes. Planes desde gratis.
                  </p>
                  <Link href="/registro">
                    <Button variant="secondary" className="gap-2">
                      Registrar mi negocio
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
