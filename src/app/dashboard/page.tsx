'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';
import { REVIEWS, DEMO_USERS } from '@/data/mock-data';
import { formatCurrency, getTrustLevel, getWhatsAppLink, timeAgo } from '@/lib/utils';
import type { Business, CofreStatus, PlanType } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Star, Shield, Eye, MessageSquare, CreditCard,
  TrendingUp, CheckCircle2, Clock, XCircle, ExternalLink,
  Phone, Share2, Camera, UserPlus, Pencil, Crown,
  AlertTriangle, Sparkles, ShoppingBag, ArrowUpRight,
  BarChart3, Users, Heart, Zap, MessageCircle, Info
} from 'lucide-react';
import { toast } from 'sonner';

// ── Demo Stats (simulated) ──

const DEMO_ANALYTICS = {
  visitas: 156,
  visitasDelta: '+24% (demo)',
  clicksWhatsApp: 34,
  clicksDelta: '+18% (demo)',
  clicksInstagram: 22,
  clicksDelta: '+12% (demo)',
  favoritos: 18,
  favoritosDelta: '+8% (demo)',
};

// ── Profile completeness calculator ──

function calcProfileProgress(b: Business): { pct: number; missing: string[] } {
  const missing: string[] = [];
  let filled = 0;
  const total = 10;

  if (b.name) filled++; else missing.push('Nombre del negocio');
  if (b.description && b.description.length > 20) filled++; else missing.push('Descripción larga');
  if (b.category) filled++; else missing.push('Categoría');
  if (b.city && b.neighborhood) filled++; else missing.push('Ciudad y barrio');
  if (b.whatsapp) filled++; else missing.push('WhatsApp');
  if (b.instagram) filled++; else missing.push('Instagram');
  if (b.horario) filled++; else missing.push('Horario');
  if (b.metodosPago.length > 0) filled++; else missing.push('Métodos de pago');
  if (b.metodosEntrega.length > 0) filled++; else missing.push('Métodos de entrega');
  if (b.feed.length >= 3) filled++; else missing.push('Al menos 3 fotos');

  return { pct: Math.round((filled / total) * 100), missing };
}

// ── Recommendations engine ──

function getRecommendations(b: Business): { icon: React.ReactNode; title: string; desc: string; action: string; href: string; priority: 'high' | 'medium' | 'low' }[] {
  const recs: { icon: React.ReactNode; title: string; desc: string; action: string; href: string; priority: 'high' | 'medium' | 'low' }[] = [];

  if (!b.verified) {
    recs.push({
      icon: <Shield className="h-5 w-5 text-sf-blue" />,
      title: 'Verifica tu identidad',
      desc: 'Los negocios verificados pueden aumentar su visibilidad significativamente',
      action: 'Verificar',
      href: '/planes',
      priority: 'high',
    });
  }

  if (b.cofreStatus === 'none') {
    recs.push({
      icon: <CreditCard className="h-5 w-5 text-sf-teal" />,
      title: 'Activa COFRE',
      desc: 'Protege los pagos de tus clientes y aumenta la confianza',
      action: 'Activar COFRE',
      href: '/cofre',
      priority: 'high',
    });
  }

  if (b.feed.length < 3) {
    recs.push({
      icon: <Camera className="h-5 w-5 text-sf-violet" />,
      title: 'Sube más fotos',
      desc: 'Los perfiles con 3+ fotos tienden a obtener más interacciones',
      action: 'Subir fotos',
      href: '#edit-profile',
      priority: 'medium',
    });
  }

  if (b.reviewCount < 10) {
    recs.push({
      icon: <Star className="h-5 w-5 text-sf-gold" />,
      title: 'Consigue más reseñas',
      desc: 'Comparte tu perfil con clientes satisfechos',
      action: 'Invitar clientes',
      href: '#pilot',
      priority: 'medium',
    });
  }

  if (b.plan === 'gratis') {
    recs.push({
      icon: <Crown className="h-5 w-5 text-sf-gold" />,
      title: 'Sube a Pro',
      desc: 'Desbloquea verificación, COFRE y estadísticas avanzadas',
      action: 'Ver planes',
      href: '/planes',
      priority: 'low',
    });
  }

  if (!b.horario) {
    recs.push({
      icon: <Clock className="h-5 w-5 text-muted-foreground" />,
      title: 'Agrega tu horario',
      desc: 'Los clientes buscan negocios con horario claro',
      action: 'Editar',
      href: '#edit-profile',
      priority: 'low',
    });
  }

  return recs;
}

// ── Pilot readiness items ──

interface PilotItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  done: boolean;
  cta: string;
  href: string;
}

function getPilotItems(b: Business): PilotItem[] {
  const progress = calcProfileProgress(b);
  return [
    {
      id: 'complete-data',
      icon: <Pencil className="h-5 w-5" />,
      title: 'Completar datos del perfil',
      desc: progress.pct < 100
        ? `Faltan: ${progress.missing.slice(0, 3).join(', ')}${progress.missing.length > 3 ? '...' : ''}`
        : 'Todos los datos están completos',
      done: progress.pct === 100,
      cta: progress.pct < 100 ? 'Completar' : 'Ver perfil',
      href: progress.pct < 100 ? '#edit-profile' : `/negocio/${b.slug}`,
    },
    {
      id: 'invite-reviews',
      icon: <UserPlus className="h-5 w-5" />,
      title: 'Invitar clientes a reseñar',
      desc: b.reviewCount < 5
        ? 'Necesitas al menos 5 reseñas para ganar confianza'
        : `Tienes ${b.reviewCount} reseñas. ¡Sigue creciendo!`,
      done: b.reviewCount >= 5,
      cta: 'Compartir enlace',
      href: '#share',
    },
    {
      id: 'activate-cofre',
      icon: <CreditCard className="h-5 w-5" />,
      title: 'Activar COFRE',
      desc: b.cofreStatus === 'active'
        ? 'COFRE está activo protegiendo tus ventas'
        : b.cofreStatus === 'requested'
          ? 'Tu solicitud COFRE está en proceso'
          : 'Protege los pagos de tus clientes con COFRE',
      done: b.cofreStatus === 'active',
      cta: b.cofreStatus === 'none' ? 'Activar' : 'Ver estado',
      href: '/cofre',
    },
    {
      id: 'improve-photos',
      icon: <Camera className="h-5 w-5" />,
      title: 'Mejorar fotos',
      desc: b.feed.length < 3
        ? 'Sube al menos 3 fotos para destacar'
        : b.feed.length < 6
          ? 'Agrega más fotos para un perfil premium'
          : 'Tu galería se ve genial',
      done: b.feed.length >= 6,
      cta: b.feed.length < 6 ? 'Subir fotos' : 'Ver galería',
      href: '#edit-profile',
    },
    {
      id: 'share-profile',
      icon: <Share2 className="h-5 w-5" />,
      title: 'Compartir perfil',
      desc: 'Comparte tu enlace en redes sociales y WhatsApp',
      done: false,
      cta: 'Compartir',
      href: '#share',
    },
  ];
}

// ═══════════════════════════════════════════════════════════════
//  Main Dashboard Page
// ═══════════════════════════════════════════════════════════════

export default function DashboardPage() {
  const { user, hydrated, hydrate, cofreTransactions, addCOFRELead, addDemoChange, reviews, businesses } = useAppStore();

  // Hydrate on mount
  useEffect(() => { hydrate(); }, [hydrate]);

  // Always use demo seller as fallback — NO redirects
  const seller = user?.role === 'seller' ? user : DEMO_USERS.seller;

  // Find business from store data (not static import)
  // If logged in as seller, find their business; otherwise use first business with COFRE active as demo
  const business = user?.role === 'seller'
    ? businesses.find((b) => b.owner === user.name) || businesses.find((b) => b.cofreStatus === 'active') || businesses[0]
    : businesses.find((b) => b.cofreStatus === 'active') || businesses[0];

  const businessId = business?.id || 'b001';

  // Reviews for this business (from store + mock data)
  const storeReviews = reviews.filter((r) => r.businessId === businessId);
  const mockReviews = REVIEWS.filter((r) => r.businessId === businessId);
  const businessReviews = storeReviews.length > 0 ? storeReviews : mockReviews;

  // COFRE transactions
  const sellerTx = cofreTransactions.filter((tx) => tx.sellerBusinessId === businessId);
  const pendingTx = sellerTx.filter((tx) => tx.status === 'pending').length;
  const completedTx = sellerTx.filter((tx) => tx.status === 'completed').length;

  // If no business found, show a fallback — always render, never crash
  if (!business) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertTriangle className="h-10 w-10 text-sf-gold" />
          <p className="text-muted-foreground">No se encontró el negocio. Intenta recargar la página.</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Recargar
          </Button>
        </div>
      </div>
    );
  }

  // Computed
  const profileProgress = calcProfileProgress(business);
  const recommendations = getRecommendations(business);
  const pilotItems = getPilotItems(business);
  const trustLevel = getTrustLevel(business.trustScore);
  const pilotDone = pilotItems.filter((i) => i.done).length;

  // Loading state
  if (!hydrated) {
    return (
      <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-sf-blue border-t-transparent" />
          <p className="text-muted-foreground text-sm">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6 max-w-6xl animate-fade-in">

      {/* ═══ 1. SALUDO CON NOMBRE DEL NEGOCIO ═══ */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center shrink-0 shadow-azul">
            <span className="text-white font-bold text-xl">{business.logo}</span>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Hola, {business.name} 👋
            </h1>
            <p className="text-muted-foreground mt-0.5">
              {business.shortDescription}
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link href={`/negocio/${business.slug}`}>
            <Button variant="outline" size="sm" className="gap-2 border-sf-blue/30 text-sf-blue hover:bg-sf-blue/5">
              <Eye className="h-4 w-4" /> Ver perfil
            </Button>
          </Link>
          <Link href="/cofre">
            <Button size="sm" className="gap-2 bg-sf-teal hover:bg-sf-teal/90 text-white">
              <CreditCard className="h-4 w-4" /> COFRE
            </Button>
          </Link>
        </div>
      </div>

      {/* ═══ 2. RESUMEN DE PERFIL ═══ */}
      <Card className="shadow-premium">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <img
                src={business.coverImage}
                alt={`Foto de perfil de ${business.name}`}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-lg truncate">{business.name}</h3>
                  {business.verified && (
                    <Badge className="bg-sf-blue/10 text-sf-blue border-0 gap-1 text-xs">
                      <CheckCircle2 className="h-3 w-3" /> Verificado
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {business.category.replace(/-/g, ' ')} · {business.city}, {business.neighborhood}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(business.rating) ? 'text-sf-gold fill-sf-gold' : 'text-muted-foreground/30'}`} />
                    ))}
                    <span className="text-sm font-medium ml-1">{business.rating.toFixed(1)}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({business.reviewCount} reseñas)</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {business.badges.slice(0, 4).map((badge) => (
                <Badge key={badge} variant="secondary" className="text-xs">{badge}</Badge>
              ))}
              {business.badges.length > 4 && (
                <Badge variant="secondary" className="text-xs">+{business.badges.length - 4}</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ═══ 3-6. STATS GRID: Visitas, Clicks WhatsApp, Reseñas, Rating, Trust Score ═══ */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Visitas al perfil"
          value={DEMO_ANALYTICS.visitas}
          delta={DEMO_ANALYTICS.visitasDelta}
          deltaColor="text-sf-blue"
          icon={<Eye className="h-5 w-5 sm:h-6 sm:w-6 text-sf-blue" />}
          iconBg="bg-sf-blue/10"
        />
        <StatCard
          label="Clicks WhatsApp"
          value={DEMO_ANALYTICS.clicksWhatsApp}
          delta={DEMO_ANALYTICS.clicksDelta}
          deltaColor="text-sf-green"
          icon={<MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 text-sf-green" />}
          iconBg="bg-sf-green/10"
        />
        <StatCard
          label="Reseñas"
          value={business.reviewCount}
          delta={business.rating.toFixed(1)}
          deltaColor="text-sf-gold"
          deltaIcon={<Star className="h-3 w-3 fill-sf-gold" />}
          icon={<MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-sf-gold" />}
          iconBg="bg-sf-gold/10"
        />
        <StatCard
          label="Trust Score"
          value={`${business.trustScore}%`}
          delta={trustLevel.label}
          deltaColor={trustLevel.color}
          icon={<Shield className="h-5 w-5 sm:h-6 sm:w-6 text-sf-green" />}
          iconBg="bg-sf-green/10"
        />
      </div>

      {/* ═══ 7. TRUST SCORE DETAIL ═══ */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5 text-sf-green" />
            Trust Score detallado
          </CardTitle>
          <CardDescription>Tu puntuación de confianza se basa en múltiples factores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 shrink-0">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="currentColor" strokeWidth="2.5"
                    className="text-muted/30"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none" stroke="currentColor" strokeWidth="2.5"
                    strokeDasharray={`${business.trustScore}, 100`}
                    className={business.trustScore >= 80 ? 'text-sf-green' : business.trustScore >= 50 ? 'text-sf-gold' : 'text-muted-foreground'}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold">{business.trustScore}</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <TrustFactor label="Identidad verificada" done={business.verified} />
                <TrustFactor label="COFRE activo" done={business.cofreStatus === 'active'} />
                <TrustFactor label="Reseñas verificadas" done={business.reviewCount >= 10} />
                <TrustFactor label="Rating alto (4.5+)" done={business.rating >= 4.5} />
                <TrustFactor label="Perfil completo" done={profileProgress.pct >= 80} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ═══ 8. PROGRESO DE PERFIL ═══ */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Progreso del perfil</CardTitle>
              <CardDescription>Completa tu perfil para mejorar tu visibilidad</CardDescription>
            </div>
            <span className={`text-2xl font-bold ${profileProgress.pct >= 80 ? 'text-sf-green' : profileProgress.pct >= 50 ? 'text-sf-gold' : 'text-muted-foreground'}`}>
              {profileProgress.pct}%
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={profileProgress.pct} className="h-3" />
          {profileProgress.missing.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {profileProgress.missing.map((item) => (
                <Badge key={item} variant="outline" className="text-xs gap-1 text-muted-foreground">
                  <AlertTriangle className="h-3 w-3" /> {item}
                </Badge>
              ))}
            </div>
          )}
          {profileProgress.pct < 100 && (
            <EditProfileDialog business={business}>
              <Button variant="outline" size="sm" className="gap-2 border-sf-blue/30 text-sf-blue hover:bg-sf-blue/5">
                <Pencil className="h-4 w-4" /> Completar perfil
              </Button>
            </EditProfileDialog>
          )}
        </CardContent>
      </Card>

      {/* ═══ 9. PLAN ACTUAL ═══ 10. ESTADO COFRE ═══ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Plan */}
        <Card className={business.plan === 'empresarial' ? 'border-sf-gold/50' : business.plan === 'pro' ? 'border-sf-blue/50' : ''}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Crown className={`h-5 w-5 ${business.plan === 'empresarial' ? 'text-sf-gold' : business.plan === 'pro' ? 'text-sf-blue' : 'text-muted-foreground'}`} />
              Plan actual
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <PlanDisplay plan={business.plan} />
                <p className="text-sm text-muted-foreground mt-1">
                  {business.plan === 'gratis' && 'Funciones básicas incluidas'}
                  {business.plan === 'pro' && `${formatCurrency(49900)}/mes`}
                  {business.plan === 'empresarial' && `${formatCurrency(89900)}/mes`}
                </p>
              </div>
              {business.plan !== 'empresarial' && (
                <Link href="/planes">
                  <Button size="sm" variant="outline" className="gap-1 border-sf-blue/30 text-sf-blue hover:bg-sf-blue/5">
                    <ArrowUpRight className="h-3.5 w-3.5" /> Mejorar plan
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        {/* COFRE Status */}
        <Card className={business.cofreStatus === 'active' ? 'border-sf-teal/50' : business.cofreStatus === 'requested' ? 'border-sf-gold/50' : ''}>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-sf-teal" />
              Estado COFRE
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CofreStatusDisplay status={business.cofreStatus} />
            {sellerTx.length > 0 && (
              <div className="flex gap-4 mt-3 text-sm">
                <div>
                  <span className="font-bold text-sf-green">{completedTx}</span>
                  <span className="text-muted-foreground ml-1">completadas</span>
                </div>
                <div>
                  <span className="font-bold text-sf-gold">{pendingTx}</span>
                  <span className="text-muted-foreground ml-1">pendientes</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ═══ 11. RECOMENDACIONES ACCIONABLES ═══ */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="h-5 w-5 text-sf-gold" />
              Recomendaciones para crecer
            </CardTitle>
            <CardDescription>Acciones que pueden mejorar tu visibilidad y ventas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recommendations.map((rec, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-smooth group">
                  <div className="shrink-0">{rec.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{rec.title}</p>
                    <p className="text-xs text-muted-foreground">{rec.desc}</p>
                  </div>
                  <Link href={rec.href}>
                    <Button size="sm" variant="outline" className="gap-1 shrink-0 border-sf-blue/30 text-sf-blue hover:bg-sf-blue/5 opacity-70 group-hover:opacity-100 transition-smooth">
                      {rec.action} <ArrowUpRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ═══ 12. ACTIVIDAD RECIENTE ═══ */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-sf-violet" />
            Actividad reciente
          </CardTitle>
        </CardHeader>
        <CardContent>
          {businessReviews.length > 0 || sellerTx.length > 0 ? (
            <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
              {/* Recent reviews */}
              {businessReviews.slice(0, 5).map((review) => (
                <div key={review.id} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className="w-8 h-8 rounded-full bg-sf-gold/10 flex items-center justify-center shrink-0">
                    <Star className="h-4 w-4 text-sf-gold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{review.author}</span>
                      <span className="text-xs text-muted-foreground">dejó una reseña</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-2.5 w-2.5 ${i < review.rating ? 'text-sf-gold fill-sf-gold' : 'text-muted-foreground/30'}`} />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{review.comment}</p>
                  </div>
                  <span className="text-[10px] text-muted-foreground shrink-0">{timeAgo(review.date)}</span>
                </div>
              ))}

              {/* Recent COFRE transactions */}
              {sellerTx.slice(0, 3).map((tx) => (
                <div key={tx.id} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className="w-8 h-8 rounded-full bg-sf-teal/10 flex items-center justify-center shrink-0">
                    <CreditCard className="h-4 w-4 text-sf-teal" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{tx.buyerName}</span>
                      <span className="text-xs text-muted-foreground">compró con COFRE</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">${tx.amount.toLocaleString('es-CO')} — {tx.description}</p>
                  </div>
                  <TxStatusBadge status={tx.status} />
                </div>
              ))}

              {/* Demo placeholder activities */}
              {businessReviews.length === 0 && sellerTx.length === 0 && (
                <>
                  <DemoActivity icon={<Eye className="h-4 w-4" />} color="bg-sf-blue/10" text="15 personas vieron tu perfil esta semana" time="esta semana" />
                  <DemoActivity icon={<MessageCircle className="h-4 w-4" />} color="bg-sf-green/10" text="3 personas hicieron clic en tu WhatsApp" time="hace 2 días" />
                  <DemoActivity icon={<Heart className="h-4 w-4" />} color="bg-sf-violet/10" text="2 personas guardaron tu negocio como favorito" time="hace 3 días" />
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <DemoActivity icon={<Eye className="h-4 w-4" />} color="bg-sf-blue/10" text="15 personas vieron tu perfil esta semana" time="esta semana" />
              <DemoActivity icon={<MessageCircle className="h-4 w-4" />} color="bg-sf-green/10" text="3 personas hicieron clic en tu WhatsApp" time="hace 2 días" />
              <DemoActivity icon={<Heart className="h-4 w-4" />} color="bg-sf-violet/10" text="2 personas guardaron tu negocio como favorito" time="hace 3 días" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* ═══ 13. RESEÑAS RECIENTES ═══ */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-sf-gold" />
                Reseñas recientes
              </CardTitle>
              <CardDescription>Lo que tus clientes dicen de ti</CardDescription>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-sf-gold fill-sf-gold" />
              <span className="font-bold">{business.rating.toFixed(1)}</span>
              <span className="text-muted-foreground text-sm">({business.reviewCount})</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {businessReviews.length > 0 ? (
            <div className="space-y-3 max-h-72 overflow-y-auto custom-scrollbar">
              {businessReviews.slice(0, 6).map((review) => (
                <div key={review.id} className="flex gap-3 p-3 rounded-lg border hover:bg-accent/30 transition-smooth">
                  <div className="w-9 h-9 rounded-full bg-sf-blue/10 flex items-center justify-center shrink-0">
                    <span className="text-sf-blue font-semibold text-sm">{review.author.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm">{review.author}</span>
                        {review.verified && (
                          <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-sf-green/10 text-sf-green">Verificada</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'text-sf-gold fill-sf-gold' : 'text-muted-foreground/30'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{review.comment}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">
                      {new Date(review.date).toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-10 w-10 mx-auto mb-2 opacity-30" />
              <p>Aún no tienes reseñas</p>
              <p className="text-xs mt-1">Comparte tu perfil con clientes para que te dejen reseñas</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ═══ PREPARADO PARA PILOOTO ═══ */}
      <Card className="border-2 border-dashed border-sf-teal/40 bg-teal-50/30 dark:bg-teal-900/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-sf-teal" />
                Preparado para piloto
              </CardTitle>
              <CardDescription>Completa estos pasos para maximizar tu éxito en SOCIAL FINDER</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-sf-teal/10 text-sf-teal border-0">
              {pilotDone}/{pilotItems.length} completados
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pilotItems.map((item) => (
              <div key={item.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-smooth ${item.done ? 'bg-sf-green/5 border-sf-green/20' : 'hover:bg-accent/50'}`}>
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${item.done ? 'bg-sf-green/10 text-sf-green' : 'bg-muted text-muted-foreground'}`}>
                  {item.done ? <CheckCircle2 className="h-4 w-4" /> : item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-medium text-sm ${item.done ? 'line-through text-muted-foreground' : ''}`}>{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                {!item.done && (
                  item.id === 'share-profile' ? (
                    <ShareProfileButton business={business} />
                  ) : item.id === 'activate-cofre' && business.cofreStatus === 'none' ? (
                    <ActivateCOFREButton businessName={business.name} />
                  ) : (
                    <Link href={item.href}>
                      <Button size="sm" variant="outline" className="gap-1 shrink-0 border-sf-blue/30 text-sf-blue hover:bg-sf-blue/5">
                        {item.cta} <ArrowUpRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  )
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ═══ 14. EDITAR PERFIL DEMO ═══ */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Pencil className="h-5 w-5 text-sf-blue" />
            Editar perfil (demo)
          </CardTitle>
          <CardDescription>
            Modifica los datos de tu negocio. Los cambios se guardan localmente para la demo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <EditProfileDialog business={business}>
            <Button className="gap-2 bg-sf-blue hover:bg-sf-blue/90">
              <Pencil className="h-4 w-4" /> Editar datos del negocio
            </Button>
          </EditProfileDialog>
        </CardContent>
      </Card>

      {/* ═══ PILOT NOTE ═══ */}
      <div className="flex items-center gap-2 bg-gradient-to-r from-sf-violet/5 via-sf-blue/5 to-sf-teal/5 border border-sf-violet/10 rounded-lg px-4 py-2.5">
        <Info className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <p className="text-[11px] leading-relaxed text-muted-foreground">Piloto MVP · Datos simulados para demo</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  Sub-components
// ═══════════════════════════════════════════════════════════════

function StatCard({ label, value, delta, deltaColor, deltaIcon, icon, iconBg }: {
  label: string; value: number | string; delta: string; deltaColor: string;
  deltaIcon?: React.ReactNode; icon: React.ReactNode; iconBg: string;
}) {
  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{label}</p>
            <p className="text-2xl sm:text-3xl font-bold mt-1">{value}</p>
            <p className={`text-xs flex items-center gap-1 mt-1 ${deltaColor}`}>
              {deltaIcon} {delta}
            </p>
          </div>
          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TrustFactor({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center gap-2">
      {done ? (
        <CheckCircle2 className="h-4 w-4 text-sf-green shrink-0" />
      ) : (
        <XCircle className="h-4 w-4 text-muted-foreground/40 shrink-0" />
      )}
      <span className={`text-sm ${done ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
    </div>
  );
}

function PlanDisplay({ plan }: { plan: PlanType }) {
  switch (plan) {
    case 'empresarial':
      return <Badge className="bg-sf-gold/10 text-sf-gold border-0 gap-1"><Crown className="h-3 w-3" /> Empresarial</Badge>;
    case 'pro':
      return <Badge className="bg-sf-blue/10 text-sf-blue border-0 gap-1"><Star className="h-3 w-3" /> Pro</Badge>;
    case 'gratis':
      return <Badge variant="outline" className="gap-1"><Sparkles className="h-3 w-3" /> Gratis</Badge>;
  }
}

function CofreStatusDisplay({ status }: { status: CofreStatus }) {
  switch (status) {
    case 'active':
      return (
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-sf-green animate-pulse" />
          <span className="font-medium text-sf-green">COFRE Activo</span>
          <span className="text-sm text-muted-foreground">— Protección activa para tus ventas</span>
        </div>
      );
    case 'requested':
      return (
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-sf-gold animate-pulse" />
          <span className="font-medium text-sf-gold">Solicitud en proceso</span>
          <span className="text-sm text-muted-foreground">— Estamos verificando tus datos</span>
        </div>
      );
    case 'none':
      return (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground/30" />
            <span className="font-medium text-muted-foreground">No activado</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Activa COFRE para proteger los pagos de tus clientes y aumentar la confianza en tu negocio.
          </p>
          <Link href="/cofre">
            <Button size="sm" className="gap-2 bg-sf-teal hover:bg-sf-teal/90 text-white">
              <CreditCard className="h-4 w-4" /> Activar COFRE
            </Button>
          </Link>
        </div>
      );
  }
}

function TxStatusBadge({ status }: { status: string }) {
  switch (status) {
    case 'completed':
      return <Badge variant="secondary" className="text-xs bg-sf-green/10 text-sf-green gap-1"><CheckCircle2 className="h-3 w-3" /></Badge>;
    case 'pending':
      return <Badge variant="secondary" className="text-xs bg-sf-gold/10 text-sf-gold gap-1"><Clock className="h-3 w-3" /></Badge>;
    case 'confirmed':
      return <Badge variant="secondary" className="text-xs bg-sf-blue/10 text-sf-blue gap-1"><CheckCircle2 className="h-3 w-3" /></Badge>;
    case 'cancelled':
      return <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive gap-1"><XCircle className="h-3 w-3" /></Badge>;
    default:
      return <Badge variant="secondary" className="text-xs">{status}</Badge>;
  }
}

function DemoActivity({ icon, color, text, time }: { icon: React.ReactNode; color: string; text: string; time: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border">
      <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center shrink-0`}>{icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm">{text}</p>
      </div>
      <span className="text-[10px] text-muted-foreground shrink-0">{time}</span>
    </div>
  );
}

// ═══ Edit Profile Dialog ═══

function EditProfileDialog({ business, children }: { business: Business; children: React.ReactNode }) {
  const { addDemoChange } = useAppStore();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: business.name,
    shortDescription: business.shortDescription,
    description: business.description,
    whatsapp: business.whatsapp,
    instagram: business.instagram,
    horario: business.horario,
    phone: business.phone,
  });

  const handleSave = () => {
    addDemoChange({
      type: 'profile_edit',
      businessId: business.id,
      changes: { ...form },
    });
    toast.success('Perfil actualizado (demo). Los cambios son locales.');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar perfil (demo)</DialogTitle>
          <DialogDescription>
            Modifica los datos de tu negocio. Los cambios se guardan localmente.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>Nombre del negocio</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Descripción corta</Label>
            <Input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Descripción larga</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Teléfono</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>WhatsApp</Label>
              <Input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Instagram</Label>
              <Input value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Horario</Label>
              <Input value={form.horario} onChange={(e) => setForm({ ...form, horario: e.target.value })} />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button>
          <Button onClick={handleSave} className="bg-sf-blue hover:bg-sf-blue/90">Guardar cambios</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ═══ Share Profile Button ═══

function ShareProfileButton({ business }: { business: Business }) {
  const handleShare = useCallback(() => {
    const url = `${window.location.origin}/negocio/${business.slug}`;
    const text = `Mira ${business.name} en SOCIAL FINDER — ${business.shortDescription}`;

    if (navigator.share) {
      navigator.share({ title: business.name, text, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        toast.success('Enlace copiado al portapapeles');
      });
    }

    // Log the action
    const { addDemoChange } = useAppStore.getState();
    addDemoChange({ type: 'share_profile', businessId: business.id });
  }, [business]);

  return (
    <Button size="sm" variant="outline" className="gap-1 shrink-0" onClick={handleShare}>
      <Share2 className="h-3.5 w-3.5" /> Compartir
    </Button>
  );
}

// ═══ Activate COFRE Button ═══

function ActivateCOFREButton({ businessName }: { businessName: string }) {
  const { addCOFRELead, addDemoChange } = useAppStore();
  const [clicked, setClicked] = useState(false);

  const handleActivate = () => {
    addCOFRELead({
      type: 'cofre_seller',
      name: businessName,
      email: 'vendedor@socialfinder.co',
      phone: '3001234567',
      city: 'Cartagena',
      message: 'Solicitud de activación COFRE desde dashboard',
    });
    addDemoChange({ type: 'cofre_activation_request', businessName });
    toast.success('¡Interés en COFRE registrado! Te contactaremos pronto.');
    setClicked(true);
  };

  if (clicked) {
    return (
      <Badge className="bg-sf-teal/10 text-sf-teal border-0 gap-1">
        <CheckCircle2 className="h-3 w-3" /> Solicitado
      </Badge>
    );
  }

  return (
    <Button size="sm" className="gap-1 shrink-0 bg-sf-teal hover:bg-sf-teal/90 text-white" onClick={handleActivate}>
      <CreditCard className="h-3.5 w-3.5" /> Activar COFRE
    </Button>
  );
}
