'use client';

import { useEffect } from 'react';
import {
  Download,
  Shield,
  Star,
  Store,
  MessageSquare,
  Wallet,
  TrendingUp,
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAppStore } from '@/stores/app-store';
import { BUSINESSES } from '@/data/mock-data';
import { toast } from 'sonner';
import type { Business } from '@/lib/types';

function TrustScoreBadge({ score }: { score: number }) {
  if (score >= 90) return <Badge className="bg-emerald-500 hover:bg-emerald-600">{score}</Badge>;
  if (score >= 80) return <Badge className="bg-amber-500 hover:bg-amber-600">{score}</Badge>;
  if (score >= 70) return <Badge variant="secondary">{score}</Badge>;
  return <Badge variant="outline" className="text-muted-foreground">{score}</Badge>;
}

function PlanBadge({ plan }: { plan: Business['plan'] }) {
  switch (plan) {
    case 'empresarial':
      return <Badge className="bg-amber-500 hover:bg-amber-600">Empresarial</Badge>;
    case 'pro':
      return <Badge className="bg-blue-500 hover:bg-blue-600">Pro</Badge>;
    case 'gratis':
      return <Badge variant="outline">Gratis</Badge>;
  }
}

function RatingDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      <span className="text-sm font-medium">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function AdminDemoPage() {
  const {
    businesses,
    reviews,
    cofreLeads,
    investorLeads,
    registrationLeads,
    demoChanges,
    hydrate,
    hydrated,
  } = useAppStore();

  useEffect(() => {
    if (!hydrated) hydrate();
  }, [hydrated, hydrate]);

  const handleExport = () => {
    toast.info('Función de exportación disponible próximamente');
  };

  // Use store businesses (which may include dynamically added ones) or fallback to BUSINESSES
  const allBusinesses = businesses.length > 0 ? businesses : BUSINESSES;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-6 h-6 text-primary" />
                <h1 className="text-2xl sm:text-3xl font-bold">Admin Demo</h1>
                <Badge variant="secondary" className="text-xs">Demo</Badge>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base">
                Panel de administración para gestión del demo de SOCIAL FINDER + COFRE
              </p>
            </div>
            <Button variant="outline" onClick={handleExport} className="w-fit">
              <Download className="w-4 h-4 mr-2" />
              Exportar datos
            </Button>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-amber-500" />
                <span className="text-xs text-muted-foreground">Negocios</span>
              </div>
              <p className="text-xl font-bold mt-1">{allBusinesses.length}</p>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-500" />
                <span className="text-xs text-muted-foreground">Reviews</span>
              </div>
              <p className="text-xl font-bold mt-1">{reviews.length}</p>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-muted-foreground">Leads COFRE</span>
              </div>
              <p className="text-xl font-bold mt-1">{cofreLeads.length}</p>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-500" />
                <span className="text-xs text-muted-foreground">Leads Inversión</span>
              </div>
              <p className="text-xl font-bold mt-1">{investorLeads.length}</p>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-purple-500" />
                <span className="text-xs text-muted-foreground">Registros</span>
              </div>
              <p className="text-xl font-bold mt-1">{registrationLeads.length}</p>
            </Card>
            <Card className="p-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-500" />
                <span className="text-xs text-muted-foreground">Cambios Demo</span>
              </div>
              <p className="text-xl font-bold mt-1">{demoChanges.length}</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="negocios" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted p-1">
            <TabsTrigger value="negocios" className="gap-1.5 text-xs sm:text-sm">
              <Store className="w-3.5 h-3.5" />
              Negocios
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {allBusinesses.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="gap-1.5 text-xs sm:text-sm">
              <MessageSquare className="w-3.5 h-3.5" />
              Reviews
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {reviews.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="cofre-leads" className="gap-1.5 text-xs sm:text-sm">
              <Wallet className="w-3.5 h-3.5" />
              Leads COFRE
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {cofreLeads.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="investor-leads" className="gap-1.5 text-xs sm:text-sm">
              <TrendingUp className="w-3.5 h-3.5" />
              Leads Inversión
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {investorLeads.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="registros" className="gap-1.5 text-xs sm:text-sm">
              <ClipboardList className="w-3.5 h-3.5" />
              Registros
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {registrationLeads.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="cambios" className="gap-1.5 text-xs sm:text-sm">
              <Clock className="w-3.5 h-3.5" />
              Cambios Demo
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {demoChanges.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Negocios */}
          <TabsContent value="negocios">
            <Card>
              <CardHeader>
                <CardTitle>Negocios registrados</CardTitle>
                <CardDescription>
                  Todos los negocios en la plataforma SOCIAL FINDER
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[180px]">Nombre</TableHead>
                        <TableHead className="min-w-[120px]">Ciudad</TableHead>
                        <TableHead className="min-w-[140px]">Categoría</TableHead>
                        <TableHead className="min-w-[100px]">Trust Score</TableHead>
                        <TableHead className="min-w-[80px]">Plan</TableHead>
                        <TableHead className="min-w-[80px]">COFRE</TableHead>
                        <TableHead className="min-w-[80px]">Verificado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allBusinesses.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-medium">{b.name}</TableCell>
                          <TableCell>{b.city}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs capitalize">
                              {b.category.replace('-', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <TrustScoreBadge score={b.trustScore} />
                          </TableCell>
                          <TableCell>
                            <PlanBadge plan={b.plan} />
                          </TableCell>
                          <TableCell>
                            {b.cofreStatus === 'active' ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : b.cofreStatus === 'requested' ? (
                              <Clock className="w-4 h-4 text-amber-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-muted-foreground/40" />
                            )}
                          </TableCell>
                          <TableCell>
                            {b.verified ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-muted-foreground/40" />
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Reviews */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
                <CardDescription>
                  Todas las reseñas de negocios en la plataforma
                </CardDescription>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay reviews todavía</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[160px]">Negocio</TableHead>
                          <TableHead className="min-w-[120px]">Autor</TableHead>
                          <TableHead className="min-w-[80px]">Rating</TableHead>
                          <TableHead className="min-w-[250px]">Comentario</TableHead>
                          <TableHead className="min-w-[100px]">Fecha</TableHead>
                          <TableHead className="min-w-[80px]">Verificado</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reviews.map((r) => {
                          const business = allBusinesses.find((b) => b.id === r.businessId);
                          return (
                            <TableRow key={r.id}>
                              <TableCell className="font-medium">
                                {business?.name || r.businessId}
                              </TableCell>
                              <TableCell>{r.author}</TableCell>
                              <TableCell>
                                <RatingDisplay rating={r.rating} />
                              </TableCell>
                              <TableCell className="max-w-[300px] truncate">
                                {r.comment}
                              </TableCell>
                              <TableCell className="text-muted-foreground text-sm">
                                {new Date(r.date).toLocaleDateString('es-CO')}
                              </TableCell>
                              <TableCell>
                                {r.verified ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-muted-foreground/40" />
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: Leads COFRE */}
          <TabsContent value="cofre-leads">
            <Card>
              <CardHeader>
                <CardTitle>Leads COFRE</CardTitle>
                <CardDescription>
                  Personas interesadas en el sistema de pagos protegidos COFRE
                </CardDescription>
              </CardHeader>
              <CardContent>
                {cofreLeads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Wallet className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay leads COFRE todavía</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[160px]">Nombre</TableHead>
                          <TableHead className="min-w-[180px]">Email</TableHead>
                          <TableHead className="min-w-[120px]">Tipo</TableHead>
                          <TableHead className="min-w-[100px]">Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cofreLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell>{lead.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {lead.type.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {new Date(lead.createdAt).toLocaleDateString('es-CO')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 4: Leads Inversión */}
          <TabsContent value="investor-leads">
            <Card>
              <CardHeader>
                <CardTitle>Leads de Inversión</CardTitle>
                <CardDescription>
                  Inversionistas y aliados interesados en SOCIAL FINDER + COFRE
                </CardDescription>
              </CardHeader>
              <CardContent>
                {investorLeads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay leads de inversión todavía</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[160px]">Nombre</TableHead>
                          <TableHead className="min-w-[180px]">Email</TableHead>
                          <TableHead className="min-w-[140px]">Empresa</TableHead>
                          <TableHead className="min-w_[140px]">Tipo</TableHead>
                          <TableHead className="min-w-[100px]">Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {investorLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell>{lead.email}</TableCell>
                            <TableCell>{lead.city || '—'}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {lead.type.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {new Date(lead.createdAt).toLocaleDateString('es-CO')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 5: Registros */}
          <TabsContent value="registros">
            <Card>
              <CardHeader>
                <CardTitle>Registros de negocios</CardTitle>
                <CardDescription>
                  Solicitudes de registro de nuevos negocios en la plataforma
                </CardDescription>
              </CardHeader>
              <CardContent>
                {registrationLeads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay registros de negocios todavía</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[160px]">Nombre</TableHead>
                          <TableHead className="min-w-[180px]">Email</TableHead>
                          <TableHead className="min-w-[120px]">Tipo</TableHead>
                          <TableHead className="min-w-[120px]">Ciudad</TableHead>
                          <TableHead className="min-w-[100px]">Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {registrationLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell>{lead.email}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {lead.type.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell>{lead.city || '—'}</TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {new Date(lead.createdAt).toLocaleDateString('es-CO')}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 6: Cambios Demo */}
          <TabsContent value="cambios">
            <Card>
              <CardHeader>
                <CardTitle>Cambios en el Demo</CardTitle>
                <CardDescription>
                  Registro de todas las acciones realizadas durante la sesión de demo
                </CardDescription>
              </CardHeader>
              <CardContent>
                {demoChanges.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay cambios de demo registrados</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="min-w-[80px]">ID</TableHead>
                          <TableHead className="min-w-[120px]">Tipo</TableHead>
                          <TableHead className="min-w-[200px]">Detalles</TableHead>
                          <TableHead className="min-w-[140px]">Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {demoChanges.map((change, i) => (
                          <TableRow key={(change as Record<string, unknown>).id as string || i}>
                            <TableCell className="font-mono text-xs">
                              {(change as Record<string, unknown>).id as string || `dc_${i}`}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {(change as Record<string, unknown>).type as string || 'N/A'}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-[300px] truncate text-sm text-muted-foreground">
                              {JSON.stringify(change).slice(0, 100)}
                            </TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {(change as Record<string, unknown>).createdAt
                                ? new Date(
                                    (change as Record<string, unknown>).createdAt as string
                                  ).toLocaleDateString('es-CO')
                                : '—'}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
