'use client';

import { useState, useMemo } from 'react';
import {
  Shield,
  Store,
  MessageSquare,
  Wallet,
  TrendingUp,
  ClipboardList,
  Clock,
  CheckCircle2,
  XCircle,
  Star,
  Search,
  Filter,
  Download,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Award,
  BadgeCheck,
  ArrowUpRight,
  AlertCircle,
  Users,
  Building2,
  Globe,
  Trash2,
  ExternalLink,
  RefreshCw,
  ChevronDown,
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
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';
import type { Business } from '@/lib/types';
import { CATEGORIES, CITIES } from '@/lib/types';
import Link from 'next/link';

// ── Helper components ──

function TrustScoreBadge({ score }: { score: number }) {
  if (score >= 90) return <Badge className="bg-emerald-500 hover:bg-emerald-600">{score}</Badge>;
  if (score >= 75) return <Badge className="bg-amber-500 hover:bg-amber-600">{score}</Badge>;
  if (score >= 50) return <Badge className="bg-orange-500 hover:bg-orange-600">{score}</Badge>;
  return <Badge variant="destructive">{score}</Badge>;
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

function CofreStatusBadge({ status }: { status: Business['cofreStatus'] }) {
  switch (status) {
    case 'active':
      return <Badge className="bg-emerald-500 hover:bg-emerald-600 text-xs">Activo</Badge>;
    case 'requested':
      return <Badge className="bg-amber-500 hover:bg-amber-600 text-xs">Solicitado</Badge>;
    case 'none':
      return <Badge variant="outline" className="text-xs text-muted-foreground">Inactivo</Badge>;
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

// ── Main page ──

export default function AdminDemoPage() {
  const {
    businesses,
    reviews,
    cofreLeads,
    investorLeads,
    registrationLeads,
    demoChanges,
    cofreTransactions,
    updateBusiness,
    removeReview,
    addDemoChange,
  } = useAppStore();

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterCofre, setFilterCofre] = useState('all');
  const [filterVerified, setFilterVerified] = useState('all');

  // Computed stats
  const stats = useMemo(() => {
    const totalBusinesses = businesses.length;
    const verifiedCount = businesses.filter(b => b.verified).length;
    const unverifiedCount = totalBusinesses - verifiedCount;
    const cofreActive = businesses.filter(b => b.cofreStatus === 'active').length;
    const cofreRequested = businesses.filter(b => b.cofreStatus === 'requested').length;
    const avgTrust = businesses.length > 0
      ? Math.round(businesses.reduce((s, b) => s + b.trustScore, 0) / businesses.length)
      : 0;
    const planPro = businesses.filter(b => b.plan === 'pro').length;
    const planEmpresarial = businesses.filter(b => b.plan === 'empresarial').length;
    const payingBusinesses = planPro + planEmpresarial;
    const conversionRate = totalBusinesses > 0
      ? Math.round((payingBusinesses / totalBusinesses) * 100)
      : 0;

    return {
      totalBusinesses,
      verifiedCount,
      unverifiedCount,
      cofreActive,
      cofreRequested,
      avgTrust,
      payingBusinesses,
      conversionRate,
      totalReviews: reviews.length,
    };
  }, [businesses, reviews]);

  // Filtered businesses
  const filteredBusinesses = useMemo(() => {
    return businesses.filter(b => {
      if (searchQuery && !b.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !b.owner.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !b.city.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterCity !== 'all' && b.city !== filterCity) return false;
      if (filterCategory !== 'all' && b.category !== filterCategory) return false;
      if (filterPlan !== 'all' && b.plan !== filterPlan) return false;
      if (filterCofre !== 'all' && b.cofreStatus !== filterCofre) return false;
      if (filterVerified === 'yes' && !b.verified) return false;
      if (filterVerified === 'no' && b.verified) return false;
      return true;
    });
  }, [businesses, searchQuery, filterCity, filterCategory, filterPlan, filterCofre, filterVerified]);

  // Pending items
  const pendingVerification = useMemo(() => businesses.filter(b => !b.verified), [businesses]);
  const pendingCofre = useMemo(() => businesses.filter(b => b.cofreStatus === 'requested'), [businesses]);

  // Demo actions
  const handleVerify = (business: Business) => {
    const newVerified = !business.verified;
    const newBadges = newVerified
      ? [...new Set([...business.badges, 'Verificado'])]
      : business.badges.filter(bg => bg !== 'Verificado');
    updateBusiness(business.id, { verified: newVerified, badges: newBadges });
    addDemoChange({
      type: 'verify_business',
      businessId: business.id,
      businessName: business.name,
      action: newVerified ? 'verified' : 'unverified',
    });
    toast.success(newVerified ? `${business.name} verificado` : `${business.name} desverificado`);
  };

  const handleApproveCofre = (business: Business) => {
    const newBadges = [...new Set([...business.badges, 'COFRE Activo'])];
    updateBusiness(business.id, { cofreStatus: 'active', badges: newBadges });
    addDemoChange({
      type: 'approve_cofre',
      businessId: business.id,
      businessName: business.name,
      action: 'approved',
    });
    toast.success(`COFRE aprobado para ${business.name}`);
  };

  const handleRejectCofre = (business: Business) => {
    const newBadges = business.badges.filter(bg => bg !== 'COFRE Activo');
    updateBusiness(business.id, { cofreStatus: 'none', badges: newBadges });
    addDemoChange({
      type: 'reject_cofre',
      businessId: business.id,
      businessName: business.name,
      action: 'rejected',
    });
    toast.info(`COFRE rechazado para ${business.name}`);
  };

  const handleFeature = (business: Business) => {
    const newBadges = business.badges.includes('Excelencia')
      ? business.badges.filter(bg => bg !== 'Excelencia')
      : [...new Set([...business.badges, 'Excelencia'])];
    updateBusiness(business.id, { badges: newBadges });
    addDemoChange({
      type: 'feature_business',
      businessId: business.id,
      businessName: business.name,
      action: newBadges.includes('Excelencia') ? 'featured' : 'unfeatured',
    });
    toast.success(
      newBadges.includes('Excelencia')
        ? `${business.name} destacado con badge Excelencia`
        : `Badge Excelencia removido de ${business.name}`
    );
  };

  const handleDeleteReview = (reviewId: string, author: string) => {
    removeReview(reviewId);
    addDemoChange({
      type: 'delete_review',
      reviewId,
      action: 'deleted',
    });
    toast.success(`Review de "${author}" eliminada`);
  };

  const handleExportData = () => {
    const data = {
      businesses,
      reviews,
      cofreLeads,
      investorLeads,
      registrationLeads,
      demoChanges,
      cofreTransactions,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `socialfinder-admin-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addDemoChange({ type: 'export_data', action: 'exported' });
    toast.success('Datos exportados exitosamente');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterCity('all');
    setFilterCategory('all');
    setFilterPlan('all');
    setFilterCofre('all');
    setFilterVerified('all');
  };

  const handleClearData = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('sf_app_state');
      toast.success('localStorage limpiado. Recarga la página para ver datos frescos.');
    }
  };

  const activeFiltersCount = [filterCity, filterCategory, filterPlan, filterCofre, filterVerified]
    .filter(f => f !== 'all').length + (searchQuery ? 1 : 0);

  return (
    <div className="min-h-screen bg-background">
      {/* ═══════════════════════════════════════════════════
          FLOATING ADMIN BADGE
          ═══════════════════════════════════════════════════ */}
      <div className="fixed top-20 right-4 z-50">
        <Badge className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-1.5 text-sm font-bold shadow-lg shadow-rose-500/20">
          <Shield className="w-4 h-4 mr-1.5" />
          ADMIN DEMO
        </Badge>
      </div>

      {/* ═══════════════════════════════════════════════════
          HEADER
          ═══════════════════════════════════════════════════ */}
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-rose-500 flex items-center justify-center shadow-md">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold">Panel de Administración</h1>
                  <p className="text-muted-foreground text-sm">
                    Control operativo de SOCIAL FINDER + COFRE
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleResetFilters} className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Resetear filtros
              </Button>
              <Button variant="outline" onClick={handleExportData} className="gap-2">
                <Download className="w-4 h-4" />
                Exportar JSON
              </Button>
              <Button variant="outline" onClick={handleClearData} className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20">
                <Trash2 className="w-4 h-4" />
                Limpiar datos
              </Button>
            </div>
          </div>

          {/* MVP Notice */}
          <Alert className="mt-4 border-amber-200 bg-amber-50 dark:bg-amber-950/20">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <AlertTitle className="text-amber-700 dark:text-amber-400">Panel de demostración</AlertTitle>
            <AlertDescription className="text-amber-600/80 dark:text-amber-400/70">
              Este es un panel administrativo demo. Las acciones se simulan y persisten en localStorage.
              No representa un panel de producción con seguridad real.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          METRICS
          ═══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-3">
          {[
            { icon: Store, label: 'Negocios', value: stats.totalBusinesses, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
            { icon: BadgeCheck, label: 'Verificados', value: stats.verifiedCount, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
            { icon: AlertCircle, label: 'Sin verificar', value: stats.unverifiedCount, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/30' },
            { icon: Shield, label: 'COFRE activo', value: stats.cofreActive, color: 'text-teal-600', bg: 'bg-teal-100 dark:bg-teal-900/30' },
            { icon: Clock, label: 'COFRE pendiente', value: stats.cofreRequested, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
            { icon: TrendingUp, label: 'Trust promedio', value: stats.avgTrust, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
            { icon: Users, label: 'Pagantes', value: stats.payingBusinesses, color: 'text-violet-600', bg: 'bg-violet-100 dark:bg-violet-900/30' },
            { icon: Building2, label: 'Conversión', value: `${stats.conversionRate}%`, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
          ].map((metric) => (
            <Card key={metric.label} className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-6 h-6 rounded ${metric.bg} flex items-center justify-center`}>
                  <metric.icon className={`w-3.5 h-3.5 ${metric.color}`} />
                </div>
                <span className="text-[10px] text-muted-foreground leading-tight">{metric.label}</span>
              </div>
              <p className="text-xl font-bold">{metric.value}</p>
            </Card>
          ))}
        </div>

        {/* ── Datos capturados localmente ── */}
        <Card className="mt-4 border-2 border-dashed border-sf-blue/30 bg-sf-blue/5 dark:bg-sf-blue/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-sf-blue" />
              Datos capturados localmente
            </CardTitle>
            <CardDescription>
              Registros guardados en localStorage durante la sesión demo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Leads COFRE', value: cofreLeads.length, color: 'text-teal-600', bg: 'bg-teal-100 dark:bg-teal-900/30' },
                { label: 'Leads Inversión', value: investorLeads.length, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/30' },
                { label: 'Registros', value: registrationLeads.length, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
                { label: 'Reviews', value: reviews.length, color: 'text-violet-600', bg: 'bg-violet-100 dark:bg-violet-900/30' },
                { label: 'Tx COFRE', value: cofreTransactions.length, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
                { label: 'Cambios demo', value: demoChanges.length, color: 'text-rose-600', bg: 'bg-rose-100 dark:bg-rose-900/30' },
              ].map((metric) => (
                <div key={metric.label} className="flex items-center gap-2 p-2 rounded-lg bg-background border">
                  <div className={`w-8 h-8 rounded ${metric.bg} flex items-center justify-center shrink-0`}>
                    <span className={`text-sm font-bold ${metric.color}`}>{metric.value}</span>
                  </div>
                  <span className="text-xs text-muted-foreground leading-tight">{metric.label}</span>
                </div>
              ))}
            </div>
            {(cofreLeads.length + investorLeads.length + registrationLeads.length) === 0 && (
              <p className="text-xs text-muted-foreground mt-3 text-center">
                Aún no hay datos capturados. Completa formularios en COFRE, Invertir o Registro para verlos aquí.
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      {/* ═══════════════════════════════════════════════════
          PENDING ALERTS
          ═══════════════════════════════════════════════════ */}
      {(pendingVerification.length > 0 || pendingCofre.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {pendingVerification.length > 0 && (
              <Alert className="border-red-200 bg-red-50 dark:bg-red-950/20">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <AlertTitle className="text-red-700 dark:text-red-400">
                  {pendingVerification.length} negocio{pendingVerification.length > 1 ? 's' : ''} sin verificar
                </AlertTitle>
                <AlertDescription className="text-red-600/80 dark:text-red-400/70">
                  Revisa y verifica las identidades de estos negocios para activar sus badges de confianza.
                </AlertDescription>
              </Alert>
            )}
            {pendingCofre.length > 0 && (
              <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
                <Clock className="w-4 h-4 text-amber-600" />
                <AlertTitle className="text-amber-700 dark:text-amber-400">
                  {pendingCofre.length} solicitud{pendingCofre.length > 1 ? 'es' : ''} COFRE pendiente{pendingCofre.length > 1 ? 's' : ''}
                </AlertTitle>
                <AlertDescription className="text-amber-600/80 dark:text-amber-400/70">
                  Aprueba o rechaza las solicitudes de protección COFRE.
                </AlertDescription>
              </Alert>
            )}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════
          TABS
          ═══════════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Tabs defaultValue="negocios" className="w-full">
          <TabsList className="flex flex-wrap h-auto gap-1 bg-muted p-1 mb-6">
            <TabsTrigger value="negocios" className="gap-1.5 text-xs sm:text-sm">
              <Store className="w-3.5 h-3.5" />
              Negocios
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {filteredBusinesses.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="pendientes" className="gap-1.5 text-xs sm:text-sm">
              <AlertCircle className="w-3.5 h-3.5" />
              Pendientes
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {pendingVerification.length + pendingCofre.length}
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
              Actividad
              <Badge variant="secondary" className="ml-1 text-[10px] px-1.5 py-0">
                {demoChanges.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          {/* ── Tab: Negocios ── */}
          <TabsContent value="negocios" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Filtros
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="text-xs">{activeFiltersCount} activo{activeFiltersCount > 1 ? 's' : ''}</Badge>
                    )}
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={handleResetFilters} className="text-xs">
                    Limpiar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="col-span-2 sm:col-span-3 lg:col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar nombre, dueño, ciudad..."
                        className="pl-10 h-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <Select value={filterCity} onValueChange={setFilterCity}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Ciudad" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las ciudades</SelectItem>
                      {CITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Categoría" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas las categorías</SelectItem>
                      {CATEGORIES.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Select value={filterPlan} onValueChange={setFilterPlan}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="Plan" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los planes</SelectItem>
                      <SelectItem value="gratis">Gratis</SelectItem>
                      <SelectItem value="pro">Pro</SelectItem>
                      <SelectItem value="empresarial">Empresarial</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterCofre} onValueChange={setFilterCofre}>
                    <SelectTrigger className="h-9 text-xs"><SelectValue placeholder="COFRE" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todo COFRE</SelectItem>
                      <SelectItem value="active">Activo</SelectItem>
                      <SelectItem value="requested">Solicitado</SelectItem>
                      <SelectItem value="none">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Business table */}
            <Card>
              <CardHeader>
                <CardTitle>Negocios registrados</CardTitle>
                <CardDescription>
                  Mostrando {filteredBusinesses.length} de {businesses.length} negocios
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[180px]">Negocio</TableHead>
                        <TableHead className="min-w-[100px]">Ciudad</TableHead>
                        <TableHead className="min-w-[120px]">Categoría</TableHead>
                        <TableHead className="min-w-[80px]">Trust</TableHead>
                        <TableHead className="min-w-[70px]">Rating</TableHead>
                        <TableHead className="min-w-[80px]">Plan</TableHead>
                        <TableHead className="min-w-[80px]">COFRE</TableHead>
                        <TableHead className="min-w-[80px]">Verificado</TableHead>
                        <TableHead className="min-w-[200px]">Acciones demo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBusinesses.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs font-bold shrink-0">
                                {b.logo}
                              </div>
                              <div className="min-w-0">
                                <p className="font-medium text-sm truncate">{b.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{b.owner}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">{b.city}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs capitalize">
                              {b.category.replace('-', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell><TrustScoreBadge score={b.trustScore} /></TableCell>
                          <TableCell><RatingDisplay rating={b.rating} /></TableCell>
                          <TableCell><PlanBadge plan={b.plan} /></TableCell>
                          <TableCell><CofreStatusBadge status={b.cofreStatus} /></TableCell>
                          <TableCell>
                            {b.verified ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-400" />
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 flex-wrap">
                              <Button
                                variant={b.verified ? "outline" : "default"}
                                size="sm"
                                className="h-7 text-xs px-2 gap-1"
                                onClick={() => handleVerify(b)}
                              >
                                {b.verified ? (
                                  <><XCircle className="w-3 h-3" /> Desverificar</>
                                ) : (
                                  <><BadgeCheck className="w-3 h-3" /> Verificar</>
                                )}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs px-2 gap-1"
                                onClick={() => handleFeature(b)}
                                title={b.badges.includes('Excelencia') ? 'Quitar destacado' : 'Destacar negocio'}
                              >
                                <Award className={`w-3 h-3 ${b.badges.includes('Excelencia') ? 'text-amber-500 fill-amber-500' : ''}`} />
                                {b.badges.includes('Excelencia') ? 'Destacado' : 'Destacar'}
                              </Button>
                              <Link href={`/negocio/${b.slug}`} target="_blank">
                                <Button variant="ghost" size="sm" className="h-7 text-xs px-2">
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              </Link>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredBusinesses.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                            <Search className="w-8 h-8 mx-auto mb-2 opacity-30" />
                            <p>No se encontraron negocios con estos filtros</p>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Tab: Pendientes ── */}
          <TabsContent value="pendientes" className="space-y-6">
            {/* Pending verifications */}
            <Card className="border-red-200 dark:border-red-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <BadgeCheck className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <CardTitle>Solicitudes de verificación</CardTitle>
                    <CardDescription>Negocios que esperan verificación de identidad</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {pendingVerification.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-emerald-400" />
                    <p className="font-medium">Todo al día</p>
                    <p className="text-sm">No hay negocios pendientes de verificación</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingVerification.map(b => (
                      <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-sm font-bold">
                            {b.logo}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{b.name}</p>
                            <p className="text-xs text-muted-foreground">{b.owner} · {b.city} · {b.category.replace('-', ' ')}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <TrustScoreBadge score={b.trustScore} />
                              <PlanBadge plan={b.plan} />
                              <span className="text-xs text-muted-foreground">Desde {new Date(b.joinedDate).toLocaleDateString('es-CO')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            size="sm"
                            className="h-8 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700"
                            onClick={() => handleVerify(b)}
                          >
                            <ThumbsUp className="w-3 h-3" /> Aprobar
                          </Button>
                          <Link href={`/negocio/${b.slug}`} target="_blank">
                            <Button variant="outline" size="sm" className="h-8 text-xs gap-1">
                              <Eye className="w-3 h-3" /> Ver perfil
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Pending COFRE */}
            <Card className="border-amber-200 dark:border-amber-800">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle>Solicitudes COFRE</CardTitle>
                    <CardDescription>Negocios que solicitan protección COFRE</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {pendingCofre.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-emerald-400" />
                    <p className="font-medium">Sin solicitudes pendientes</p>
                    <p className="text-sm">No hay solicitudes COFRE por revisar</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingCofre.map(b => (
                      <div key={b.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-sm font-bold">
                            {b.logo}
                          </div>
                          <div>
                            <p className="font-medium text-sm">{b.name}</p>
                            <p className="text-xs text-muted-foreground">{b.owner} · {b.city} · Plan {b.plan}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <TrustScoreBadge score={b.trustScore} />
                              {b.verified && (
                                <Badge className="bg-emerald-500 text-xs">Verificado ✓</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Button
                            size="sm"
                            className="h-8 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700"
                            onClick={() => handleApproveCofre(b)}
                          >
                            <ThumbsUp className="w-3 h-3" /> Aprobar COFRE
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-xs gap-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                            onClick={() => handleRejectCofre(b)}
                          >
                            <ThumbsDown className="w-3 h-3" /> Rechazar
                          </Button>
                          <Link href={`/negocio/${b.slug}`} target="_blank">
                            <Button variant="ghost" size="sm" className="h-8 text-xs">
                              <Eye className="w-3 h-3" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ── Tab: Reviews ── */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
                <CardDescription>
                  Todas las reseñas de negocios. Puedes eliminar reviews inapropiadas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay reviews</p>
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
                          <TableHead className="min-w-[80px]">Acción</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {reviews.slice(0, 50).map((r) => {
                          const business = businesses.find(b => b.id === r.businessId);
                          return (
                            <TableRow key={r.id}>
                              <TableCell className="font-medium text-sm">
                                {business?.name || r.businessId}
                              </TableCell>
                              <TableCell className="text-sm">{r.author}</TableCell>
                              <TableCell><RatingDisplay rating={r.rating} /></TableCell>
                              <TableCell className="max-w-[300px] truncate text-sm">{r.comment}</TableCell>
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
                              <TableCell>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-7 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                                  onClick={() => handleDeleteReview(r.id, r.author)}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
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

          {/* ── Tab: Leads COFRE ── */}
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
                    <p className="text-sm mt-1">Los leads aparecerán cuando alguien complete el formulario de interés en COFRE</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nombre</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Teléfono</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Mensaje</TableHead>
                          <TableHead>Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cofreLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell className="text-sm">{lead.email}</TableCell>
                            <TableCell className="text-sm">{lead.phone || '—'}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs capitalize">
                                {lead.type.replace('_', ' ')}
                              </Badge>
                            </TableCell>
                            <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                              {lead.message || '—'}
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

          {/* ── Tab: Leads Inversión ── */}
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
                    <p className="text-sm mt-1">Los leads aparecerán cuando alguien complete el formulario en /invertir</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nombre</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Empresa</TableHead>
                          <TableHead>Teléfono</TableHead>
                          <TableHead>Mensaje</TableHead>
                          <TableHead>Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {investorLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell className="text-sm">{lead.email}</TableCell>
                            <TableCell className="text-sm">{lead.city || '—'}</TableCell>
                            <TableCell className="text-sm">{lead.phone || '—'}</TableCell>
                            <TableCell className="max-w-[250px] truncate text-sm text-muted-foreground">
                              {lead.message || '—'}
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

          {/* ── Tab: Registros ── */}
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
                    <p className="text-sm mt-1">Los registros aparecerán cuando alguien complete el formulario en /registro</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nombre</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Teléfono</TableHead>
                          <TableHead>Ciudad</TableHead>
                          <TableHead>Mensaje</TableHead>
                          <TableHead>Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {registrationLeads.map((lead) => (
                          <TableRow key={lead.id}>
                            <TableCell className="font-medium">{lead.name}</TableCell>
                            <TableCell className="text-sm">{lead.email}</TableCell>
                            <TableCell className="text-sm">{lead.phone || '—'}</TableCell>
                            <TableCell className="text-sm">{lead.city || '—'}</TableCell>
                            <TableCell className="max-w-[200px] truncate text-sm text-muted-foreground">
                              {lead.message || '—'}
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

          {/* ── Tab: Actividad (Cambios Demo) ── */}
          <TabsContent value="cambios">
            <Card>
              <CardHeader>
                <CardTitle>Registro de actividad</CardTitle>
                <CardDescription>
                  Todas las acciones realizadas en la sesión de demo
                </CardDescription>
              </CardHeader>
              <CardContent>
                {demoChanges.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No hay actividad registrada</p>
                    <p className="text-sm mt-1">Las acciones aparecerán cuando uses los botones de este panel</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {[...demoChanges].reverse().map((change, i) => {
                      const ch = change as Record<string, unknown>;
                      const type = ch.type as string || 'N/A';
                      const action = ch.action as string || '';
                      const businessName = ch.businessName as string || '';
                      const createdAt = ch.createdAt as string || '';

                      const typeConfig: Record<string, { icon: React.ElementType; color: string; label: string }> = {
                        verify_business: { icon: BadgeCheck, color: 'text-emerald-600', label: 'Verificación' },
                        approve_cofre: { icon: Shield, color: 'text-teal-600', label: 'COFRE aprobado' },
                        reject_cofre: { icon: XCircle, color: 'text-red-600', label: 'COFRE rechazado' },
                        feature_business: { icon: Award, color: 'text-amber-600', label: 'Destacar' },
                        delete_review: { icon: Trash2, color: 'text-red-600', label: 'Review eliminada' },
                        export_data: { icon: Download, color: 'text-blue-600', label: 'Exportar datos' },
                        edit_profile: { icon: Eye, color: 'text-violet-600', label: 'Editar perfil' },
                        activate_cofre: { icon: Shield, color: 'text-teal-600', label: 'Activar COFRE' },
                      };

                      const config = typeConfig[type] || { icon: Clock, color: 'text-muted-foreground', label: type };

                      return (
                        <div key={(ch.id as string) || i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 text-sm">
                          <config.icon className={`w-4 h-4 ${config.color} shrink-0`} />
                          <div className="flex-1 min-w-0">
                            <span className="font-medium">{config.label}</span>
                            {businessName && <span className="text-muted-foreground"> — {businessName}</span>}
                            {action && <span className="text-muted-foreground"> ({action})</span>}
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0">
                            {createdAt ? new Date(createdAt).toLocaleString('es-CO', { 
                              month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                            }) : ''}
                          </span>
                        </div>
                      );
                    })}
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
