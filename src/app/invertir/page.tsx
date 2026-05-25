'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Shield,
  Users,
  Globe,
  CheckCircle2,
  ArrowRight,
  Target,
  BarChart3,
  Lock,
  Zap,
  Building2,
  HandshakeIcon,
  Send,
  Phone,
  Mail,
  User,
  MessageSquare,
  Briefcase,
  MapPin,
  DollarSign,
  Rocket,
  Clock,
  AlertTriangle,
  PieChart,
  Eye,
  Lightbulb,
  Wallet,
  CalendarClock,
  ChevronRight,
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
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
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

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ── BLOCK 1: Market problem ──
const marketProblems = [
  {
    icon: Eye,
    title: 'Invisibilidad',
    stat: '+10M',
    statLabel: 'negocios informales en LATAM',
    desc: 'Millones de emprendedores venden por Instagram y WhatsApp sin existir en ningún directorio. Nadie los encuentra a menos que los conozca.',
  },
  {
    icon: AlertTriangle,
    title: 'Desconfianza',
    stat: '73%',
    statLabel: 'de compradores temen estafas',
    desc: 'Sin verificación, sin reviews, sin protección. El comprador paga por adelantado a un desconocido y reza para que le respondan.',
  },
  {
    icon: Wallet,
    title: 'Cobro inseguro',
    stat: '$0',
    statLabel: 'herramientas de pago protegido',
    desc: 'No existe un escrow simple para comercio social. Transferir o pagar en efectivo son las únicas opciones. Si algo falla, el dinero se pierde.',
  },
];

// ── BLOCK 2: Colombia opportunity ──
const colombiaFacts = [
  { value: '5.2M', label: 'microempresas en Colombia', source: 'DANE' },
  { value: '70%', label: 'son informales', source: 'DANE' },
  { value: '82%', label: 'usan WhatsApp para vender', source: 'MinTIC' },
  { value: '3.6M', label: 'negocios sociales estimados', source: 'Estimación SF (propia)' },
];

const pilotDetails = [
  'Cartagena como ciudad piloto: alta densidad de negocios informales turísticos',
  '+50 negocios registrados en fase MVP',
  '17 ciudades colombianas con datos de categorías y barrios',
  'Trust Score funcional: puntuación de 0-100 basada en verificación, reviews y actividad',
  'Sistema de badges de confianza operativo',
  'Contacto directo por WhatsApp e Instagram integrado',
];

// ── BLOCK 3: What investor gains ──
const investorGains = [
  {
    icon: PieChart,
    title: 'Equity en startup con impacto',
    desc: 'Participación en una empresa que resuelve un problema real con modelo de negocio escalable. No es caridad, es infraestructura.',
  },
  {
    icon: TrendingUp,
    title: 'Modelo freemium + comisiones COFRE',
    desc: 'Ingresos recurrentes por suscripción (Pro y Empresarial) + comisión por cada transacción protegida. Dos motores de ingreso.',
  },
  {
    icon: BarChart3,
    title: 'Unit economics validable en piloto',
    desc: 'El piloto de Cartagena permite validar CAC, LTV y tasas de conversión reales antes de escalar. Datos, no proyecciones.',
  },
  {
    icon: Zap,
    title: 'Flywheel de crecimiento orgánico',
    desc: 'Cada negocio comparte su perfil SOCIAL FINDER. Cada perfil trae compradores. Cada transacción COFRE genera confianza. El ciclo se refuerza solo.',
  },
  {
    icon: Globe,
    title: 'TAM expandible a toda LATAM',
    desc: 'El problema no es colombiano. Es regional. +10M de negocios informales en la región con el mismo dolor. Misma solución, nuevo país.',
  },
  {
    icon: HandshakeIcon,
    title: 'Alianzas estratégicas habilitadas',
    desc: 'Fintechs que necesitan clientes, cámaras de comercio que buscan digitalización, marcas que quieren canales alternativos. Tu red multiplica.',
  },
];

const cofreRole = [
  { step: '1', label: 'Comprador paga a COFRE', desc: 'El dinero queda retenido en una cuenta protegida' },
  { step: '2', label: 'Vendedor envía el producto', desc: 'Confirma el envío con evidencia' },
  { step: '3', label: 'Comprador confirma recepción', desc: 'Verifica que recibió lo acordado' },
  { step: '4', label: 'COFRE libera el pago', desc: 'El vendedor recibe su dinero con seguridad' },
];

// ── BLOCK 4: Use of resources ──
const resourceCategories = [
  {
    icon: Code2Icon,
    title: 'Producto y tecnología',
    pct: '40%',
    items: ['Desarrollo COFRE live', 'Integraciones con pasarelas de pago', 'App móvil nativa', 'Infraestructura y seguridad'],
  },
  {
    icon: Users,
    title: 'Equipo y operaciones',
    pct: '25%',
    items: ['Hiring clave (tech, ops, growth)', 'Oficina Cartagena → remoto', 'Legal y cumplimiento', 'Soporte a negocios piloto'],
  },
  {
    icon: Target,
    title: 'Crecimiento y marketing',
    pct: '20%',
    items: ['Embajadores locales en 5 ciudades', 'Contenido y cases de éxito', 'Partnerships con cámaras', 'Programa de referidos'],
  },
  {
    icon: Shield,
    title: 'Reserva y compliance',
    pct: '15%',
    items: ['Fondo de reserva COFRE', 'Auditoría y regulación', 'Seguros y garantías', 'Runway de contingencia'],
  },
];

function Code2Icon(props: React.ComponentProps<'svg'>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" />
    </svg>
  );
}

// ── BLOCK 5: Roadmap 90 días ──
const roadmap90 = [
  {
    week: 'Semanas 1-2',
    title: 'Cierre de ronda y setup',
    items: ['Cierre legal de inversión', 'Onboarding de primeros negocios pagos', 'Setup de infraestructura COFRE beta'],
  },
  {
    week: 'Semanas 3-4',
    title: 'COFRE beta funcional',
    items: ['Simulador de pagos protegidos activo', 'Testing con 10 negocios piloto', 'Dashboard de transacciones live'],
  },
  {
    week: 'Semanas 5-6',
    title: 'Crecimiento Cartagena',
    items: ['Meta: 100 negocios registrados', 'Primeras transacciones COFRE reales', 'Cases de éxito documentados'],
  },
  {
    week: 'Semanas 7-8',
    title: 'Preparación expansión',
    items: ['Embajadores en Bogotá y Medellín', 'Optimización de onboarding', 'Partnerships con cámaras de comercio'],
  },
  {
    week: 'Semanas 9-10',
    title: 'Expansión inicial',
    items: ['Lanzamiento en 3 ciudades adicionales', 'Programa de referidos activo', 'Primer informe de traction a inversores'],
  },
  {
    week: 'Semanas 11-12',
    title: 'Iteración y métricas',
    items: ['Análisis de unit economics real', 'Optimización de conversión', 'Preparación para siguiente fase de crecimiento'],
  },
];

const possiblePilots = [
  {
    city: 'Cartagena',
    status: 'En curso',
    focus: 'Negocios turísticos y gastronómicos',
    potential: 'Alta densidad de comercio social + turismo',
  },
  {
    city: 'Bogotá',
    status: 'Preparando',
    focus: 'Moda, belleza y servicios profesionales',
    potential: 'Mercado más grande del país, +1M microempresas',
  },
  {
    city: 'Medellín',
    status: 'Preparando',
    focus: 'Tecnología, moda y gastronomía',
    potential: 'Ecosistema emprendedor más activo de Colombia',
  },
];

export default function InvertirPage() {
  const addInvestorLead = useAppStore((s) => s.addInvestorLead);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    type: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.type) {
      toast.error('Por favor completa los campos obligatorios');
      return;
    }
    setSubmitting(true);
    addInvestorLead({
      type: 'investor',
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      city: form.company || undefined,
      message: `[${form.type}] ${form.message}` || undefined,
    });
    toast.success('¡Gracias por tu interés! Tu lead se guardó en el panel admin demo (/admin-demo).');
    setForm({ name: '', email: '', phone: '', company: '', type: '', message: '' });
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-orange-500 to-red-500" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.2),_transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-6 text-sm px-4 py-1.5">
                <TrendingUp className="w-4 h-4 mr-1.5" />
                Oportunidad de inversión
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            >
              Invertir en infraestructura{' '}
              <span className="underline decoration-white/40 decoration-4 underline-offset-4">
                comercial social
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10"
            >
              SOCIAL FINDER + COFRE están construyendo la infraestructura que millones de
              negocios informales en LATAM necesitan para vender, cobrar y crecer con
              confianza. No es caridad. Es un mercado desatendido con modelo escalable.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="bg-white text-amber-700 hover:bg-white/90 font-semibold text-base px-8 h-12"
                onClick={() =>
                  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Agenda una conversación
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-semibold text-base px-8 h-12"
                onClick={() =>
                  document.getElementById('roadmap-90')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <CalendarClock className="w-5 h-5 mr-2" />
                Ver roadmap 90 días
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 1: El problema de mercado
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 1
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Invertir en infraestructura comercial social
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-3xl mx-auto"
            >
              El comercio social en LATAM mueve miles de millones sin infraestructura.
              Ni directorio, ni verificación, ni pagos protegidos. Ese vacío es la
              oportunidad.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {marketProblems.map((item) => (
              <motion.div key={item.title} variants={fadeInUp}>
                <Card className="h-full border-destructive/20 bg-destructive/5">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-3">
                      <item.icon className="w-6 h-6 text-destructive" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive mb-1">{item.stat}</div>
                    <p className="text-xs text-muted-foreground mb-3">{item.statLabel}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* COFRE role mini-section */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mt-12"
          >
            <motion.h3 variants={fadeInUp} className="text-xl font-semibold text-center mb-6">
              El rol de <span className="text-emerald-600">COFRE</span>: cerrar el ciclo de confianza
            </motion.h3>
            <motion.div variants={fadeInUp}>
              <Card className="border-emerald-200 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20">
                <CardContent className="pt-6">
                  <div className="grid sm:grid-cols-4 gap-4">
                    {cofreRole.map((step, i) => (
                      <div key={step.step} className="relative text-center">
                        <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                          {step.step}
                        </div>
                        <p className="font-medium text-sm mb-1">{step.label}</p>
                        <p className="text-xs text-muted-foreground">{step.desc}</p>
                        {i < 3 && (
                          <ChevronRight className="hidden sm:block absolute -right-3 top-3 w-5 h-5 text-emerald-300" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 2: Primer piloto Colombia
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 2
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Primer piloto: Colombia
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Colombia tiene la combinación perfecta: alta informalidad, adopción masiva
              de WhatsApp y un ecosistema fintech en crecimiento. Cartagena es nuestro
              laboratorio.
            </motion.p>
          </motion.div>

          {/* Colombia stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10"
          >
            {colombiaFacts.map((fact) => (
              <motion.div key={fact.label} variants={fadeInUp}>
                <Card className="text-center h-full">
                  <CardContent className="pt-6">
                    <div className="text-3xl sm:text-4xl font-bold text-amber-600 mb-1">
                      {fact.value}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">{fact.label}</p>
                    <p className="text-xs text-muted-foreground/70">Fuente: {fact.source}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* What we already have */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-amber-700 dark:text-amber-400">
                      SOCIAL FINDER — Lo que ya existe
                    </CardTitle>
                  </div>
                  <CardDescription>Producto funcional con usuarios reales</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {pilotDetails.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-emerald-700 dark:text-emerald-400">
                      COFRE — Lo que falta para live
                    </CardTitle>
                  </div>
                  <CardDescription>La pieza que convierte traction en revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Integración con pasarela de pago colombiana',
                      'Flujo de retención y liberación de fondos',
                      'Sistema de disputas y resolución',
                      'Dashboard de transacciones para vendedores',
                      'Comprobantes y reportes financieros',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <Clock className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* Possible pilots */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mt-10"
          >
            <motion.h3 variants={fadeInUp} className="text-xl font-semibold text-center mb-6">
              Pilotos posibles
            </motion.h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {possiblePilots.map((pilot) => (
                <motion.div key={pilot.city} variants={fadeInUp}>
                  <Card className="h-full">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-amber-500" />
                        <span className="font-bold text-lg">{pilot.city}</span>
                        <Badge
                          variant={pilot.status === 'En curso' ? 'default' : 'outline'}
                          className={
                            pilot.status === 'En curso'
                              ? 'bg-emerald-500 hover:bg-emerald-600 text-xs'
                              : 'text-xs'
                          }
                        >
                          {pilot.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{pilot.focus}</p>
                      <p className="text-xs text-muted-foreground/70">{pilot.potential}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 3: Dónde entra un inversionista
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 3
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Dónde entra un inversionista
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              No buscamos donantes. Buscamos socios que entiendan que el comercio informal
              es un mercado de miles de millones sin infraestructura digital. Y que esa
              infraestructura es rentable.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {investorGains.map((item) => (
              <motion.div key={item.title} variants={fadeInUp}>
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Why now */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="mt-12"
          >
            <motion.div variants={fadeInUp}>
              <Card className="border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
                      <Lightbulb className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">¿Por qué ahora?</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-1">
                            Adopción digital acelerada
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Post-pandemia, el comercio social explotó. WhatsApp Business creció significativamente en LATAM según reportes de Meta. El comportamiento ya cambió, la
                            infraestructura no.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-1">
                            Ventana regulatoria
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Colombia avanza en regulación fintech (Ley 2277). Las
                            pasarelas de pago están maduras. Es el momento de construir
                            antes de que lleguen los grandes.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-1">
                            Piloto validado
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Ya tenemos más de 50 negocios en piloto, Trust Score operativo e interés
                            validado en piloto. No es una idea, es un producto en validación.
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-amber-700 dark:text-amber-400 mb-1">
                            Barrera de entrada por datos
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Cada negocio verificado y cada review construyen un activo de
                            confianza que un competidor tardaría años en replicar.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 4: Uso de recursos
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 4
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Uso de recursos
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Cada peso tiene un destino claro. No quemamos cash en oficinas ni
              marketing prematuro. Invertimos en lo que genera traction y revenue.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 gap-6"
          >
            {resourceCategories.map((cat) => (
              <motion.div key={cat.title} variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                          <cat.icon className="w-5 h-5 text-amber-600" />
                        </div>
                        <CardTitle className="text-base">{cat.title}</CardTitle>
                      </div>
                      <span className="text-2xl font-bold text-amber-600">{cat.pct}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
            className="mt-8"
          >
            <Alert className="border-amber-200 bg-amber-50 dark:bg-amber-950/20">
              <DollarSign className="w-4 h-4 text-amber-600" />
              <AlertTitle className="text-amber-700 dark:text-amber-400">
                Sobre la cifra de inversión
              </AlertTitle>
              <AlertDescription className="text-amber-600/80 dark:text-amber-400/70">
                No definimos una cifra cerrada en esta etapa porque el monto depende del
                perfil del inversor, la velocidad de ejecución deseada y las condiciones
                del mercado. Lo que sí definimos es el uso de cada peso. Hablemos.
              </AlertDescription>
            </Alert>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 5: Roadmap 90 días
          ═══════════════════════════════════════════════════ */}
      <section id="roadmap-90" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 5
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Roadmap 90 días
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Si mañana cerramos, este es el plan de ejecución. Sin promesas vagas.
              Con entregables concretos cada dos semanas.
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-amber-200 dark:bg-amber-800" />

            <div className="space-y-6">
              {roadmap90.map((phase, index) => (
                <motion.div
                  key={phase.week}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={fadeInUp}
                  className="relative pl-16 sm:pl-20"
                >
                  {/* Timeline marker */}
                  <div className="absolute left-3 sm:left-5 top-6 w-6 h-6 rounded-full bg-amber-500 border-2 border-white dark:border-gray-900 flex items-center justify-center z-10">
                    <span className="text-[10px] font-bold text-white">{index + 1}</span>
                  </div>

                  <Card className="border-amber-200 dark:border-amber-800">
                    <CardHeader className="pb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                        <span className="font-mono text-sm font-bold text-amber-600">
                          {phase.week}
                        </span>
                        <CardTitle className="text-base">{phase.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          BLOCK 6: Agenda una conversación
          ═══════════════════════════════════════════════════ */}
      <section id="lead-form" className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-10"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-4 text-amber-600 border-amber-300">
                Bloque 6
              </Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Agenda una conversación
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground">
              No es un pitch genérico. Es una conversación sobre tu perfil como inversor,
              lo que buscas y cómo SOCIAL FINDER + COFRE puede encajar. Sin compromiso.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUp}
          >
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="inv-name">
                        Nombre <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="inv-name"
                          placeholder="Tu nombre completo"
                          className="pl-10"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inv-email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="inv-email"
                          type="email"
                          placeholder="tu@email.com"
                          className="pl-10"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="inv-phone">Teléfono</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="inv-phone"
                          placeholder="+57 300 123 4567"
                          className="pl-10"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inv-company">Empresa / Organización</Label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="inv-company"
                          placeholder="Nombre de tu empresa"
                          className="pl-10"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-type">
                      Perfil de inversor <span className="text-destructive">*</span>
                    </Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona tu perfil" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ángel inversionista">Ángel inversionista</SelectItem>
                        <SelectItem value="Fondo temprano">Fondo temprano</SelectItem>
                        <SelectItem value="Fintech / Aliado financiero">Fintech / Aliado financiero</SelectItem>
                        <SelectItem value="Entidad / Aceleradora">Entidad / Aceleradora</SelectItem>
                        <SelectItem value="Aliado estratégico">Aliado estratégico</SelectItem>
                        <SelectItem value="Otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv-message">¿Qué te interesa?</Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Textarea
                        id="inv-message"
                        placeholder="Cuéntanos qué buscas en una inversión o alianza..."
                        className="pl-10 min-h-[100px]"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white h-12 text-base font-semibold"
                    disabled={submitting}
                  >
                    {submitting ? (
                      'Enviando...'
                    ) : (
                      <>
                        Quiero agendar una conversación
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Tus datos se guardan de forma segura. No compartimos tu información
                    con terceros.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
