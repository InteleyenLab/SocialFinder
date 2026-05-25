'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES, REVIEWS, DEMO_USERS } from '@/data/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  ShoppingCart, Star, Shield, Eye, Plus, User, Settings,
  TrendingUp, MessageSquare, CreditCard, ArrowUpRight,
  CheckCircle2, Clock, XCircle, ExternalLink, Package
} from 'lucide-react';

// Demo stats
const DEMO_STATS = {
  ventas: 12,
  resenas: 47,
  trustScore: 92,
  visitas: 156,
};

export default function DashboardPage() {
  const { user, hydrated, hydrate, cofreTransactions } = useAppStore();

  // Hydrate store on mount
  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Always use seller user as fallback
  const seller = user?.role === 'seller' ? user : DEMO_USERS.seller;

  // Find the seller's business (b001 = Sabor Cartagena for the demo seller)
  const business = BUSINESSES.find((b) => b.id === 'b001');

  // Get reviews for this business
  const businessReviews = REVIEWS.filter((r) => r.businessId === 'b001');

  // COFRE transactions for this seller
  const sellerTransactions = cofreTransactions.filter(
    (tx) => tx.sellerBusinessId === 'b001'
  );

  // Computed stats
  const pendingTx = sellerTransactions.filter((tx) => tx.status === 'pending').length;
  const completedTx = sellerTransactions.filter((tx) => tx.status === 'completed').length;
  const totalRevenue = sellerTransactions
    .filter((tx) => tx.status === 'completed')
    .reduce((sum, tx) => sum + tx.amount, 0);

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
    <div className="container mx-auto px-4 py-6 space-y-6 max-w-6xl">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Hola, {seller.name.split(' ')[0]} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Aquí tienes un resumen de tu negocio en SOCIAL FINDER
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/buscar">
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="h-4 w-4" /> Ver perfil
            </Button>
          </Link>
          <Link href="/cofre">
            <Button size="sm" className="gap-2 bg-sf-teal hover:bg-sf-teal/90">
              <CreditCard className="h-4 w-4" /> COFRE
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Ventas</p>
                <p className="text-2xl sm:text-3xl font-bold mt-1">{DEMO_STATS.ventas}</p>
                <p className="text-xs text-sf-green flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +18% este mes
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sf-blue/10 flex items-center justify-center">
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-sf-blue" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Reseñas</p>
                <p className="text-2xl sm:text-3xl font-bold mt-1">{DEMO_STATS.resenas}</p>
                <p className="text-xs text-sf-gold flex items-center gap-1 mt-1">
                  <Star className="h-3 w-3 fill-sf-gold" /> 4.8 promedio
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sf-gold/10 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-sf-gold" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Trust Score</p>
                <p className="text-2xl sm:text-3xl font-bold mt-1">{DEMO_STATS.trustScore}%</p>
                <p className="text-xs text-sf-green flex items-center gap-1 mt-1">
                  <Shield className="h-3 w-3" /> Excelente
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sf-green/10 flex items-center justify-center">
                <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-sf-green" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-medium">Visitas</p>
                <p className="text-2xl sm:text-3xl font-bold mt-1">{DEMO_STATS.visitas}</p>
                <p className="text-xs text-sf-blue flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3" /> +24% esta semana
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sf-violet/10 flex items-center justify-center">
                <Eye className="h-5 w-5 sm:h-6 sm:w-6 text-sf-violet" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="resenas" className="space-y-4">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="resenas" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            <span className="hidden sm:inline">Reseñas recientes</span>
            <span className="sm:hidden">Reseñas</span>
          </TabsTrigger>
          <TabsTrigger value="cofre" className="gap-2">
            <CreditCard className="h-4 w-4" />
            <span className="hidden sm:inline">Transacciones COFRE</span>
            <span className="sm:hidden">COFRE</span>
          </TabsTrigger>
          <TabsTrigger value="perfil" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Mi negocio</span>
            <span className="sm:hidden">Perfil</span>
          </TabsTrigger>
        </TabsList>

        {/* Recent Reviews */}
        <TabsContent value="resenas">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reseñas recientes</CardTitle>
              <CardDescription>
                Lo que tus clientes dicen sobre {business?.name || 'tu negocio'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {businessReviews.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
                  {businessReviews.map((review) => (
                    <div
                      key={review.id}
                      className="flex gap-3 p-3 rounded-lg border hover:bg-accent/50 transition-smooth"
                    >
                      <div className="w-10 h-10 rounded-full bg-sf-blue/10 flex items-center justify-center shrink-0">
                        <span className="text-sf-blue font-semibold text-sm">
                          {review.author.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{review.author}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-sf-green/10 text-sf-green">
                                Verificada
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-0.5 shrink-0">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${
                                  i < review.rating
                                    ? 'text-sf-gold fill-sf-gold'
                                    : 'text-muted-foreground/30'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {review.comment}
                        </p>
                        <p className="text-xs text-muted-foreground/70 mt-1">
                          {new Date(review.date).toLocaleDateString('es-CO', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-10 w-10 mx-auto mb-2 opacity-30" />
                  <p>Aún no tienes reseñas</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* COFRE Transactions */}
        <TabsContent value="cofre">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-sf-teal" />
                    Transacciones COFRE
                  </CardTitle>
                  <CardDescription>
                    Historial de transacciones con protección COFRE
                  </CardDescription>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="text-center">
                    <p className="font-bold text-sf-green">${totalRevenue.toLocaleString('es-CO')}</p>
                    <p className="text-xs text-muted-foreground">Completadas</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-sf-gold">{pendingTx}</p>
                    <p className="text-xs text-muted-foreground">Pendientes</p>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {sellerTransactions.length > 0 ? (
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Comprador</TableHead>
                        <TableHead>Monto</TableHead>
                        <TableHead className="hidden sm:table-cell">Descripción</TableHead>
                        <TableHead>Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sellerTransactions.map((tx) => (
                        <TableRow key={tx.id}>
                          <TableCell className="font-medium text-sm">
                            {tx.buyerName}
                          </TableCell>
                          <TableCell className="text-sm">
                            ${tx.amount.toLocaleString('es-CO')}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-sm text-muted-foreground max-w-48 truncate">
                            {tx.description}
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={tx.status} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CreditCard className="h-10 w-10 mx-auto mb-2 opacity-30" />
                  <p>No hay transacciones COFRE aún</p>
                  <p className="text-xs mt-1">
                    Las transacciones aparecerán cuando los clientes compren con protección COFRE
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Profile */}
        <TabsContent value="perfil">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-lg">
                      {business?.name.charAt(0) || 'S'}
                    </span>
                  </div>
                  <div>
                    <CardTitle className="text-lg">{business?.name || 'Tu negocio'}</CardTitle>
                    <CardDescription className="mt-0.5">
                      {business?.shortDescription || 'Perfil de negocio'}
                    </CardDescription>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {business?.badges.map((badge) => (
                        <Badge key={badge} variant="secondary" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <Link href="/buscar">
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" /> Ver perfil público
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoItem label="Propietario" value={business?.owner || seller.name} icon={<User className="h-4 w-4" />} />
                <InfoItem label="Ciudad" value={`${business?.city || 'Cartagena'}, ${business?.neighborhood || ''}`} icon={<Eye className="h-4 w-4" />} />
                <InfoItem label="Categoría" value={business?.category || 'General'} icon={<Package className="h-4 w-4" />} />
                <InfoItem label="Plan actual" value={business?.plan || 'gratis'} icon={<Star className="h-4 w-4" />} />
                <InfoItem label="Teléfono" value={business?.phone || seller.phone || '-'} icon={<MessageSquare className="h-4 w-4" />} />
                <InfoItem label="Instagram" value={business?.instagram || '-'} icon={<ExternalLink className="h-4 w-4" />} />
                <InfoItem
                  label="Trust Score"
                  value={`${business?.trustScore || DEMO_STATS.trustScore}%`}
                  icon={<Shield className="h-4 w-4" />}
                />
                <InfoItem
                  label="Rating"
                  value={`${business?.rating || 4.8} (${business?.reviewCount || DEMO_STATS.resenas} reseñas)`}
                  icon={<Star className="h-4 w-4" />}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Acciones rápidas</CardTitle>
          <CardDescription>
            Accede rápidamente a las funciones más usadas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Link href="/cofre">
              <div className="flex items-center gap-3 p-4 rounded-xl border hover:bg-accent transition-smooth cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-sf-blue/10 flex items-center justify-center shrink-0 group-hover:bg-sf-blue/20 transition-smooth">
                  <Plus className="h-5 w-5 text-sf-blue" />
                </div>
                <div>
                  <p className="font-medium text-sm">Agregar producto</p>
                  <p className="text-xs text-muted-foreground">Publica un nuevo producto o servicio</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground ml-auto shrink-0" />
              </div>
            </Link>
            <Link href="/buscar">
              <div className="flex items-center gap-3 p-4 rounded-xl border hover:bg-accent transition-smooth cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-sf-green/10 flex items-center justify-center shrink-0 group-hover:bg-sf-green/20 transition-smooth">
                  <User className="h-5 w-5 text-sf-green" />
                </div>
                <div>
                  <p className="font-medium text-sm">Ver mi perfil</p>
                  <p className="text-xs text-muted-foreground">Revisa cómo te ven los compradores</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground ml-auto shrink-0" />
              </div>
            </Link>
            <Link href="/cofre">
              <div className="flex items-center gap-3 p-4 rounded-xl border hover:bg-accent transition-smooth cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-sf-teal/10 flex items-center justify-center shrink-0 group-hover:bg-sf-teal/20 transition-smooth">
                  <Settings className="h-5 w-5 text-sf-teal" />
                </div>
                <div>
                  <p className="font-medium text-sm">Configurar COFRE</p>
                  <p className="text-xs text-muted-foreground">Ajusta tu protección de pagos</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground ml-auto shrink-0" />
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper component for info items
function InfoItem({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border">
      <div className="text-muted-foreground shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

// Helper for transaction status badge
function StatusBadge({ status }: { status: string }) {
  switch (status) {
    case 'completed':
      return (
        <Badge variant="secondary" className="text-xs bg-sf-green/10 text-sf-green gap-1">
          <CheckCircle2 className="h-3 w-3" /> Completada
        </Badge>
      );
    case 'pending':
      return (
        <Badge variant="secondary" className="text-xs bg-sf-gold/10 text-sf-gold gap-1">
          <Clock className="h-3 w-3" /> Pendiente
        </Badge>
      );
    case 'confirmed':
      return (
        <Badge variant="secondary" className="text-xs bg-sf-blue/10 text-sf-blue gap-1">
          <CheckCircle2 className="h-3 w-3" /> Confirmada
        </Badge>
      );
    case 'cancelled':
      return (
        <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive gap-1">
          <XCircle className="h-3 w-3" /> Cancelada
        </Badge>
      );
    default:
      return <Badge variant="secondary" className="text-xs">{status}</Badge>;
  }
}
