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
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const metrics = [
  { value: '48+', label: 'Negocios registrados en piloto', icon: Building2 },
  { value: '17', label: 'Ciudades colombianas activas', icon: MapPinIcon },
  { value: '85%', label: 'Trust Score promedio', icon: Shield },
  { value: '+10M', label: 'Negocios informales en LATAM (TAM)', icon: Globe },
];

const advantages = [
  {
    icon: Target,
    title: 'Mercado desatendido',
    description: 'Millones de negocios informales en LATAM carecen de herramientas digitales de confianza y visibilidad.',
  },
  {
    icon: Shield,
    title: 'COFRE: Diferenciador único',
    description: 'Sistema de pagos protegidos que construye confianza en transacciones entre desconocidos por redes sociales.',
  },
  {
    icon: BarChart3,
    title: 'Modelo escalable',
    description: 'Freemium con conversión a premium/pro y comisiones por transacción COFRE. Unit economics probado en piloto.',
  },
  {
    icon: Zap,
    title: 'Crecimiento orgánico',
    description: 'Los negocios comparten su perfil SOCIAL FINDER, generando crecimiento viral sin inversión en marketing.',
  },
  {
    icon: Lock,
    title: 'Barrera de datos',
    description: 'Cada negocio verificado y cada review genera un activo de datos y confianza difícil de replicar.',
  },
  {
    icon: HandshakeIcon,
    title: 'Red de efectos de red',
    description: 'Más negocios atraen más compradores. Más compradores atraen más negocios. El flywheel se acelera.',
  },
];

function MapPinIcon(props: React.ComponentProps<'svg'>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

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
    toast.success('¡Gracias por tu interés! Te contactaremos pronto.');
    setForm({ name: '', email: '', phone: '', company: '', type: '', message: '' });
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500" />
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
              Invierte en el futuro del{' '}
              <span className="underline decoration-white/40 decoration-4 underline-offset-4">
                comercio social en LATAM
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10"
            >
              SOCIAL FINDER + COFRE están transformando cómo millones de negocios
              informales en América Latina venden, cobran y construyen confianza.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button
                size="lg"
                className="bg-white text-amber-700 hover:bg-white/90 font-semibold text-base px-8 h-12"
                onClick={() =>
                  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Quiero conocer la oportunidad de inversión
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Problem Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              El problema que estamos resolviendo
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-3xl mx-auto"
            >
              Millones de negocios en LATAM venden por redes sociales sin visibilidad ni
              confianza. Compradores no saben en quién confiar. Vendedores no tienen
              herramientas para cobrar de forma segura.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Users,
                title: 'Sin visibilidad',
                desc: 'Los negocios solo existen en Instagram o WhatsApp. No hay directorio, no hay búsqueda, no hay comparación.',
              },
              {
                icon: Shield,
                title: 'Sin confianza',
                desc: 'Compradores temen estafas al pagar por adelantado a desconocidos. No hay sistema de reputación ni verificación.',
              },
              {
                icon: Lock,
                title: 'Sin cobro seguro',
                desc: 'No hay forma de proteger el pago. Transferencias directas sin garantía. El efectivo es inseguro y limitante.',
              },
            ].map((item) => (
              <motion.div key={item.title} variants={fadeInUp}>
                <Card className="h-full border-destructive/20 bg-destructive/5">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-3">
                      <item.icon className="w-6 h-6 text-destructive" />
                    </div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              La solución: <span className="text-amber-600">SOCIAL FINDER</span> +{' '}
              <span className="text-emerald-600">COFRE</span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Un ecosistema completo que conecta compradores con vendedores verificados y
              protege cada transacción.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-amber-700 dark:text-amber-400">
                      SOCIAL FINDER
                    </CardTitle>
                  </div>
                  <CardDescription>Directorio verificado de negocios sociales</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Perfiles verificados con Trust Score',
                      'Búsqueda por ciudad, categoría y barrio',
                      'Reviews verificadas y sistema de confianza',
                      'Planes free, pro y premium',
                      'Contacto directo por WhatsApp/Instagram',
                    ].map((item) => (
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
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-emerald-700 dark:text-emerald-400">
                      COFRE
                    </CardTitle>
                  </div>
                  <CardDescription>Pagos protegidos para comercio social</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Simulador de pagos protegidos (live)',
                      'El dinero se retiene hasta confirmar recepción',
                      'Integración con pasarelas de pago locales',
                      'Resolución de disputas integrada',
                      'Historial de transacciones y comprobantes',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Traction en números
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground">
              Resultados reales de nuestro piloto en Colombia
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {metrics.map((metric) => (
              <motion.div key={metric.label} variants={fadeInUp}>
                <Card className="text-center h-full">
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-3">
                      <metric.icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-amber-600 mb-1">
                      {metric.value}
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">{metric.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business Model */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Modelo de negocio
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6"
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Freemium</CardTitle>
                      <CardDescription>Adquisición y conversión</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div>
                        <p className="font-medium text-sm">Plan Free</p>
                        <p className="text-xs text-muted-foreground">Perfil básico</p>
                      </div>
                      <Badge variant="outline">$0</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div>
                        <p className="font-medium text-sm">Plan Pro</p>
                        <p className="text-xs text-muted-foreground">Verificación + COFRE</p>
                      </div>
                      <Badge variant="secondary">$29K COP/mes</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                      <div>
                        <p className="font-medium text-sm">Plan Premium</p>
                        <p className="text-xs text-muted-foreground">Todo incluido + destacado</p>
                      </div>
                      <Badge className="bg-amber-500">$59K COP/mes</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">COFRE Transaction Fees</CardTitle>
                      <CardDescription>Ingresos por transacción (futuro)</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
                      <p className="font-semibold text-emerald-700 dark:text-emerald-400 mb-2">
                        Comisión por transacción protegida
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Cada pago a través de COFRE genera una comisión. A mayor volumen de
                        transacciones, mayor ingreso recurrente.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted text-center">
                        <p className="text-2xl font-bold text-emerald-600">2.5%</p>
                        <p className="text-xs text-muted-foreground">Fee transacción</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted text-center">
                        <p className="text-2xl font-bold text-emerald-600">80%</p>
                        <p className="text-xs text-muted-foreground">Margen neto estimado</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Competitive Advantages */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Ventajas competitivas
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {advantages.map((adv) => (
              <motion.div key={adv.title} variants={fadeInUp}>
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mb-3">
                      <adv.icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <CardTitle className="text-base">{adv.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{adv.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              Equipo
            </motion.h2>
            <motion.div variants={fadeInUp}>
              <Card className="max-w-md mx-auto">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-amber-600" />
                  </div>
                  <p className="font-semibold text-lg mb-1">Equipo en formación</p>
                  <p className="text-sm text-muted-foreground">
                    Estamos construyendo un equipo apasionado por transformar el comercio
                    social en LATAM. Buscamos perfiles clave en tecnología, operaciones y
                    crecimiento.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Lead Form */}
      <section id="lead-form" className="py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-10"
          >
            <motion.h2 variants={fadeInUp} className="text-2xl sm:text-3xl font-bold mb-4">
              ¿Te interesa invertir?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground">
              Déjanos tus datos y te contactaremos con más información sobre la
              oportunidad de inversión en SOCIAL FINDER + COFRE.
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
                      <Label htmlFor="name">
                        Nombre <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="name"
                          placeholder="Tu nombre completo"
                          className="pl-10"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="email"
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
                      <Label htmlFor="phone">Teléfono</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          placeholder="+57 300 123 4567"
                          className="pl-10"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Empresa / Organización</Label>
                      <div className="relative">
                        <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="company"
                          placeholder="Nombre de tu empresa"
                          className="pl-10"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type">
                      Tipo de inversor <span className="text-destructive">*</span>
                    </Label>
                    <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona tu perfil" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Ángel inversionista">Ángel inversionista</SelectItem>
                        <SelectItem value="Fintech">Fintech</SelectItem>
                        <SelectItem value="Entidad">Entidad</SelectItem>
                        <SelectItem value="Aliado estratégico">Aliado estratégico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensaje</Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Textarea
                        id="message"
                        placeholder="Cuéntanos sobre tu interés en invertir..."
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
                        Quiero conocer la oportunidad de inversión
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
