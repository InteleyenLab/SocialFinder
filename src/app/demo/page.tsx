'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  ExternalLink,
  CheckCircle2,
  MapPin,
  Shield,
  Search,
  Store,
  LayoutDashboard,
  Wallet,
  TrendingUp,
  Rocket,
  Eye,
  ClipboardCheck,
  AlertTriangle,
  Monitor,
  Trash2,
  Mail,
  EyeOff,
  CircleDollarSign,
  Lightbulb,
  Info,
  ArrowRight,
  Home,
  LogIn,
  Award,
  GraduationCap,
  Trophy,
  Route,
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Link from 'next/link';

// ── Animation variants ──

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// ── Route checklist data ──

const routes = [
  { path: '/', purpose: 'Home', icon: Home, status: 'ok' as const },
  { path: '/buscar', purpose: 'Buscar negocios', icon: Search, status: 'ok' as const },
  { path: '/negocio/[slug]', purpose: 'Perfil de negocio', icon: Store, status: 'ok' as const },
  { path: '/registro', purpose: 'Registro negocio', icon: ClipboardCheck, status: 'ok' as const },
  { path: '/login', purpose: 'Login demo', icon: LogIn, status: 'ok' as const },
  { path: '/dashboard', purpose: 'Dashboard vendedor', icon: LayoutDashboard, status: 'ok' as const },
  { path: '/cofre', purpose: 'COFRE módulo', icon: Shield, status: 'ok' as const },
  { path: '/planes', purpose: 'Planes', icon: CircleDollarSign, status: 'ok' as const },
  { path: '/academia', purpose: 'Academia', icon: GraduationCap, status: 'ok' as const },
  { path: '/premios', purpose: 'Premios e insignias', icon: Trophy, status: 'ok' as const },
  { path: '/invertir', purpose: 'Inversión', icon: TrendingUp, status: 'ok' as const },
  { path: '/roadmap', purpose: 'Hoja de ruta', icon: Route, status: 'ok' as const },
  { path: '/admin-demo', purpose: 'Panel admin', icon: Eye, status: 'ok' as const },
  { path: '/demo', purpose: 'Esta guía', icon: BookOpen, status: 'ok' as const },
];

// ── Demo navigation flow ──

const demoSteps = [
  {
    step: 1,
    title: 'Home',
    route: '/',
    description:
      'Abre la home. Señala el problema: millones de negocios informales en LATAM sin directorio ni confianza.',
    icon: Home,
    accent: 'blue',
  },
  {
    step: 2,
    title: 'Buscar',
    route: '/buscar?ciudad=Cartagena',
    description:
      'Filtra por Cartagena. Muestra la densidad de negocios y el Trust Score.',
    icon: Search,
    accent: 'violet',
  },
  {
    step: 3,
    title: 'Perfil demo',
    route: '/negocio/sabor-cartagena',
    description:
      'Abre el perfil de Sabor Cartagena. Destaca el Trust Score, badges y COFRE activo.',
    icon: Store,
    accent: 'green',
  },
  {
    step: 4,
    title: 'Login',
    route: '/login',
    description:
      "Usa el acceso rápido 'Negocio Demo' para entrar como vendedor.",
    icon: LogIn,
    accent: 'amber',
  },
  {
    step: 5,
    title: 'Dashboard',
    route: '/dashboard',
    description:
      'Muestra las estadísticas, recomendaciones y el checklist de piloto.',
    icon: LayoutDashboard,
    accent: 'blue',
  },
  {
    step: 6,
    title: 'COFRE',
    route: '/cofre',
    description:
      'Explica el flujo de protección. Señala la simulación y el formulario de interés.',
    icon: Shield,
    accent: 'teal',
  },
  {
    step: 7,
    title: 'Invertir',
    route: '/invertir',
    description:
      'Muestra la oportunidad de mercado, el roadmap de 90 días y el formulario de contacto.',
    icon: TrendingUp,
    accent: 'amber',
  },
  {
    step: 8,
    title: 'Roadmap',
    route: '/roadmap',
    description:
      'Muestra la hoja de ruta completa, enfatizando la independencia de COFRE.',
    icon: Rocket,
    accent: 'emerald',
  },
  {
    step: 9,
    title: 'Cierre',
    route: '/invertir',
    description:
      'Vuelve a /invertir. Haz scroll al formulario. Pide la conversación.',
    icon: Award,
    accent: 'gold',
  },
];

// ── Accent color helpers ──

const accentConfig: Record<
  string,
  { bg: string; border: string; text: string; dot: string; iconBg: string }
> = {
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-600 dark:text-blue-400',
    dot: 'bg-blue-500',
    iconBg: 'bg-blue-100 dark:bg-blue-900/40',
  },
  violet: {
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    border: 'border-violet-200 dark:border-violet-800',
    text: 'text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
    iconBg: 'bg-violet-100 dark:bg-violet-900/40',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40',
  },
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-950/30',
    border: 'border-teal-200 dark:border-teal-800',
    text: 'text-teal-600 dark:text-teal-400',
    dot: 'bg-teal-500',
    iconBg: 'bg-teal-100 dark:bg-teal-900/40',
  },
  emerald: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
  },
  gold: {
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40',
  },
};

// ── Tips data ──

const demoTips = [
  {
    icon: Monitor,
    text: 'Usa Chrome en modo escritorio para mejor visibilidad',
  },
  {
    icon: Trash2,
    text: 'Limpia localStorage antes de la demo: abrir consola → localStorage.clear()',
  },
  {
    icon: Mail,
    text: 'Ten preparadas las credenciales demo: vendedor@socialfinder.co',
  },
  {
    icon: EyeOff,
    text: 'No muestres /admin-demo a menos que te pregunten específicamente',
  },
  {
    icon: Info,
    text: 'El flujo COFRE es simulado, acláralo si preguntan',
  },
  {
    icon: CircleDollarSign,
    text: 'Los precios de planes son referenciales, sin cobro en MVP',
  },
];

// ── Important notes ──

const importantNotes = [
  {
    emoji: '🟡',
    text: 'Esta versión es MVP piloto. No procesa pagos reales.',
    variant: 'amber' as const,
  },
  {
    emoji: '🟡',
    text: 'Los datos son demo. No representan usuarios reales.',
    variant: 'amber' as const,
  },
  {
    emoji: '🟢',
    text: 'El Trust Score y badges son funcionales pero basados en datos simulados.',
    variant: 'green' as const,
  },
  {
    emoji: '🔵',
    text: 'COFRE está en fase de simulación. La activación real requiere integración financiera.',
    variant: 'blue' as const,
  },
];

const noteVariantStyles: Record<
  string,
  { border: string; bg: string; iconColor: string; titleColor: string }
> = {
  amber: {
    border: 'border-amber-200 dark:border-amber-800',
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    iconColor: 'text-amber-600',
    titleColor: 'text-amber-700 dark:text-amber-400',
  },
  green: {
    border: 'border-emerald-200 dark:border-emerald-800',
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    iconColor: 'text-emerald-600',
    titleColor: 'text-emerald-700 dark:text-emerald-400',
  },
  blue: {
    border: 'border-blue-200 dark:border-blue-800',
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    iconColor: 'text-blue-600',
    titleColor: 'text-blue-700 dark:text-blue-400',
  },
};

// ── Main page ──

export default function DemoGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ═══════════════════════════════════════════════════
          HEADER
          ═══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sf-blue via-azul-600 to-violeta-600" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),_transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-6 text-sm px-4 py-1.5">
                <BookOpen className="w-4 h-4 mr-1.5" />
                SOLO PRESENTACIÓN
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4"
            >
              Guía de Demo
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
            >
              SOCIAL FINDER + COFRE — Guía completa para presentaciones en vivo.
              Ruta oculta, solo accesible vía URL directa.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ═══════════════════════════════════════════════════
          ROUTE CHECKLIST
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-3 text-sf-blue border-azul-300 dark:border-azul-700">
                <Route className="w-3 h-3 mr-1" />
                Checklist
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Rutas de la aplicación
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Todas las rutas del MVP. Verifica que cada una funciona antes de la demo.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="shadow-premium">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[200px] sm:w-[260px]">Ruta</TableHead>
                        <TableHead>Propósito</TableHead>
                        <TableHead className="w-[100px] text-center">Estado</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {routes.map((route) => (
                        <TableRow key={route.path}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded bg-muted flex items-center justify-center shrink-0">
                                <route.icon className="w-3.5 h-3.5 text-muted-foreground" />
                              </div>
                              <code className="text-xs sm:text-sm font-mono text-azul-600 dark:text-azul-400">
                                {route.path}
                              </code>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">{route.purpose}</TableCell>
                          <TableCell className="text-center">
                            <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              ✅
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          DEMO NAVIGATION FLOW
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-muted/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-10">
              <Badge variant="outline" className="mb-3 text-sf-gold border-oro-300 dark:border-oro-700">
                <Rocket className="w-3 h-3 mr-1" />
                15 minutos
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Flujo de demostración
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Sigue estos pasos en orden para una presentación fluida y convincente.
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline vertical line */}
              <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-6">
                {demoSteps.map((step) => {
                  const accent = accentConfig[step.accent] || accentConfig.blue;

                  return (
                    <motion.div
                      key={step.step}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-40px' }}
                      variants={fadeInUp}
                      className="relative pl-16 sm:pl-20"
                    >
                      {/* Timeline marker */}
                      <div
                        className={`absolute left-3 sm:left-5 top-6 w-6 h-6 rounded-full ${accent.dot} border-2 border-white dark:border-gray-900 flex items-center justify-center z-10`}
                      >
                        <span className="text-[10px] font-bold text-white">
                          {step.step}
                        </span>
                      </div>

                      <Card className={`${accent.border} ${accent.bg} shadow-premium`}>
                        <CardHeader className="pb-3">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-10 h-10 rounded-lg ${accent.iconBg} flex items-center justify-center`}
                              >
                                <step.icon className={`w-5 h-5 ${accent.text}`} />
                              </div>
                              <div>
                                <CardTitle className="text-base">
                                  Step {step.step}: {step.title}
                                </CardTitle>
                                <code className="text-xs font-mono text-muted-foreground">
                                  {step.route}
                                </code>
                              </div>
                            </div>
                            <div className="sm:ml-auto">
                              <Link href={step.route} target="_blank" rel="noopener noreferrer">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className={`gap-1.5 text-xs ${accent.border} ${accent.text} hover:${accent.bg}`}
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  Abrir ruta
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                          <p className="text-sm text-foreground/80 leading-relaxed">
                            {step.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          QUICK NAVIGATION BUTTONS
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-3 text-sf-teal border-teal-300 dark:border-teal-700">
                <ExternalLink className="w-3 h-3 mr-1" />
                Acceso rápido
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Navegación rápida
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Abre cada ruta en una pestaña nueva para navegar durante la demo.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="shadow-premium">
                <CardContent className="p-4 sm:p-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {demoSteps.map((step) => {
                      const accent = accentConfig[step.accent] || accentConfig.blue;
                      return (
                        <Link
                          key={step.step}
                          href={step.route}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            variant="outline"
                            className={`w-full h-auto py-3 flex flex-col items-center gap-2 ${accent.border} hover:${accent.bg} transition-smooth`}
                          >
                            <div
                              className={`w-8 h-8 rounded-lg ${accent.iconBg} flex items-center justify-center`}
                            >
                              <step.icon className={`w-4 h-4 ${accent.text}`} />
                            </div>
                            <div className="text-center">
                              <p className="text-xs font-semibold">{step.title}</p>
                              <p className="text-[10px] text-muted-foreground font-mono">
                                {step.route.length > 22
                                  ? step.route.substring(0, 22) + '...'
                                  : step.route}
                              </p>
                            </div>
                          </Button>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          DEMO TIPS
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-muted/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-3 text-sf-green border-verde-300 dark:border-verde-700">
                <Lightbulb className="w-3 h-3 mr-1" />
                Tips
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Consejos para la demo
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Preparación clave para que la presentación fluya sin problemas.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="shadow-premium">
                <CardContent className="p-4 sm:p-6">
                  <ul className="space-y-4">
                    {demoTips.map((tip) => (
                      <li
                        key={tip.text}
                        className="flex items-start gap-3"
                      >
                        <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 mt-0.5">
                          <tip.icon className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <p className="text-sm leading-relaxed pt-2">{tip.text}</p>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          IMPORTANT NOTES
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-3 text-sf-gold border-oro-300 dark:border-oro-700">
                <AlertTriangle className="w-3 h-3 mr-1" />
                Importante
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Notas importantes
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Aclara estos puntos si te preguntan durante la demo.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid sm:grid-cols-2 gap-4"
            >
              {importantNotes.map((note) => {
                const styles = noteVariantStyles[note.variant];
                return (
                  <motion.div key={note.text} variants={fadeInUp}>
                    <Alert className={`${styles.border} ${styles.bg}`}>
                      <AlertTriangle className={`w-4 h-4 ${styles.iconColor}`} />
                      <AlertTitle className={styles.titleColor}>
                        {note.emoji} {note.variant === 'amber' ? 'Precaución' : note.variant === 'green' ? 'Funcional' : 'Simulación'}
                      </AlertTitle>
                      <AlertDescription className="text-foreground/80">
                        {note.text}
                      </AlertDescription>
                    </Alert>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════ */}
      <section className="py-10 bg-muted/50 border-t">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="text-sm text-muted-foreground mb-3">
              Esta página es de acceso exclusivo para presentaciones. No hay enlace visible desde la app.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/" target="_blank">
                <Button variant="outline" className="gap-2">
                  <Home className="w-4 h-4" />
                  Ir al Home
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/invertir" target="_blank">
                <Button className="gap-2 bg-amber-500 hover:bg-amber-600 text-white">
                  <TrendingUp className="w-4 h-4" />
                  Ir a Inversión
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
