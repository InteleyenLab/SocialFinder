'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check, X, Shield, Star, Zap, Crown, ArrowRight, Lock,
  MessageSquare, Store, Users, AlertTriangle, Sparkles,
  BadgeCheck, TrendingUp, BarChart3, Headphones, Eye
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';
import Link from 'next/link';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════
   PLANES — Data
   ═══════════════════════════════════════════════════════════ */

const PLANS = [
  {
    id: 'gratis' as const,
    name: 'Gratis',
    price: '$0',
    period: 'para siempre',
    description: 'Presencia digital básica para empezar a mostrar tu negocio',
    icon: Star,
    iconBg: 'bg-slate-100 dark:bg-slate-800',
    iconColor: 'text-slate-600 dark:text-slate-300',
    borderColor: 'border-border',
    badge: null,
    popular: false,
    features: [
      { name: 'Perfil de negocio público', included: true },
      { name: 'Hasta 3 fotos', included: true },
      { name: 'WhatsApp e Instagram directo', included: true },
      { name: 'Aparecer en búsquedas', included: 'Básico' },
      { name: 'COFRE protección', included: false },
      { name: 'Badge verificado', included: false },
      { name: 'Estadísticas', included: false },
      { name: 'Soporte prioritario', included: false },
      { name: 'Asesor personalizado', included: false },
    ],
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: '$49,900',
    period: '/mes · Sin cobro en MVP',
    description: 'Destaca, vende con confianza y activa COFRE en tu negocio',
    icon: Zap,
    iconBg: 'bg-teal-50 dark:bg-teal-950/20',
    iconColor: 'text-teal-700 dark:text-teal-300',
    borderColor: 'border-teal-300 dark:border-teal-700',
    badge: 'Recomendado',
    popular: true,
    features: [
      { name: 'Perfil destacado', included: true },
      { name: 'Hasta 15 fotos', included: true },
      { name: 'WhatsApp e Instagram directo', included: true },
      { name: 'Aparecer en búsquedas', included: 'Destacado' },
      { name: 'COFRE protección', included: '5/mes' },
      { name: 'Badge verificado', included: true },
      { name: 'Estadísticas básicas', included: true },
      { name: 'Soporte prioritario', included: true },
      { name: 'Asesor personalizado', included: false },
    ],
  },
  {
    id: 'empresarial' as const,
    name: 'Empresarial',
    price: '$89,900',
    period: '/mes · Sin cobro en MVP',
    description: 'Todo incluido para maximizar ventas con soporte dedicado',
    icon: Crown,
    iconBg: 'bg-amber-50 dark:bg-amber-950/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-300 dark:border-amber-700',
    badge: 'Premium',
    popular: false,
    features: [
      { name: 'Perfil prioritario', included: true },
      { name: 'Fotos ilimitadas', included: true },
      { name: 'WhatsApp e Instagram directo', included: true },
      { name: 'Aparecer en búsquedas', included: 'Prioritario' },
      { name: 'COFRE protección', included: 'Ilimitado' },
      { name: 'Badge verificado + empresarial', included: true },
      { name: 'Estadísticas avanzadas', included: true },
      { name: 'Soporte prioritario', included: true },
      { name: 'Asesor personalizado', included: true },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════
   PLANES — Comparison Data
   ═══════════════════════════════════════════════════════════ */

const COMPARISON = [
  { feature: 'Perfil de negocio', gratis: 'Básico', pro: 'Destacado', empresarial: 'Prioritario' },
  { feature: 'Fotos', gratis: '3', pro: '15', empresarial: 'Ilimitadas' },
  { feature: 'COFRE protección', gratis: false, pro: '5/mes', empresarial: 'Ilimitado' },
  { feature: 'Badge verificado', gratis: false, pro: true, empresarial: true },
  { feature: 'Badge empresarial', gratis: false, pro: false, empresarial: true },
  { feature: 'Estadísticas', gratis: false, pro: 'Básicas', empresarial: 'Avanzadas' },
  { feature: 'Posición en búsquedas', gratis: 'Normal', pro: 'Destacada', empresarial: 'Prioritaria' },
  { feature: 'Respuestas a reseñas', gratis: false, pro: true, empresarial: true },
  { feature: 'Soporte', gratis: 'Comunidad', pro: 'Prioritario', empresarial: 'Prioritario + asesor' },
  { feature: 'Promociones destacadas', gratis: false, pro: '1/mes', empresarial: '5/mes' },
  { feature: 'Informe mensual', gratis: false, pro: true, empresarial: true },
  { feature: 'Acceso Academy', gratis: 'Básico', pro: 'Avanzado', empresarial: 'Completo + 1:1' },
];

/* ═══════════════════════════════════════════════════════════
   PLANES — Page Component
   ═══════════════════════════════════════════════════════════ */

export default function PlanesPage() {
  const { addRegistrationLead } = useAppStore();

  // Contact form
  const [showContact, setShowContact] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleSolicitarAcceso = (planName: string) => {
    addRegistrationLead({
      type: 'business_registration',
      name: `Interesado en plan ${planName}`,
      email: '',
      message: `Solicita acceso al plan ${planName} durante el MVP`,
    });
    toast.success(`Solicitud registrada para plan ${planName}`, {
      description: 'Te contactaremos cuando el plan esté disponible.',
    });
  };

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) {
      toast.error('Por favor completa nombre y email');
      return;
    }
    addRegistrationLead({
      type: 'business_registration',
      name: contactName,
      email: contactEmail,
      message: contactMessage || 'Quiero hablar con el equipo sobre los planes',
    });
    setContactSent(true);
    toast.success('¡Mensaje enviado!', {
      description: 'Alguien del equipo te contactará pronto.',
    });
  };

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-[0.03]" />
        <div className="container mx-auto px-4 py-16 md:py-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <Zap className="h-3 w-3 mr-1" />
              Planes para cada etapa
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              El plan que <span className="gradient-text-cofre">impulsa</span> tu negocio
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-6">
              Desde gratis hasta empresarial. Todos los planes están en modo piloto: sin cobros durante el MVP.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/registro">
                <Button size="lg" className="cofre-gradient text-white hover:opacity-90 gap-2">
                  <Store className="h-4 w-4" />
                  Registrar negocio
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="gap-2"
                onClick={() => {
                  setShowContact(true);
                  setTimeout(() => document.getElementById('contacto-equipo')?.scrollIntoView({ behavior: 'smooth' }), 100);
                }}
              >
                <MessageSquare className="h-4 w-4" />
                Hablar con el equipo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MVP NO-COBRO NOTICE
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 -mt-2 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <Alert className="border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertTitle className="text-amber-800 dark:text-amber-300 font-semibold">MVP sin cobros</AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400">
              Los precios mostrados son referenciales para el modelo futuro. Durante el piloto MVP, todos los planes son gratuitos. No se realizará ningún cobro.
            </AlertDescription>
          </Alert>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PRICING CARDS
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, index) => {
            const PlanIcon = plan.icon;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <Card
                  className={cn(
                    'relative h-full flex flex-col transition-smooth hover:shadow-premium',
                    plan.popular
                      ? 'border-teal-300 dark:border-teal-700 shadow-teal'
                      : plan.borderColor
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="cofre-gradient text-white border-0 shadow-teal">
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  {!plan.popular && plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-amber-500 text-white border-0 shadow-oro">
                        {plan.badge}
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-2">
                    <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3', plan.iconBg)}>
                      <PlanIcon className={cn('h-6 w-6', plan.iconColor)} />
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription className="mt-1">{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col">
                    {/* Price */}
                    <div className="text-center mb-6">
                      <div className="text-3xl sm:text-4xl font-bold">{plan.price}</div>
                      <div className="text-xs text-muted-foreground mt-1">{plan.period}</div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-2.5 flex-1 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature.name} className="flex items-center gap-2 text-sm">
                          {feature.included === true ? (
                            <Check className="h-4 w-4 text-green-500 shrink-0" />
                          ) : feature.included === false ? (
                            <X className="h-4 w-4 text-muted-foreground/30 shrink-0" />
                          ) : (
                            <Check className="h-4 w-4 text-teal-500 shrink-0" />
                          )}
                          <span className={feature.included === false ? 'text-muted-foreground/50' : ''}>
                            {feature.name}
                            {typeof feature.included === 'string' && (
                              <span className="text-teal-600 dark:text-teal-400 font-medium ml-1">({feature.included})</span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Button
                      variant={plan.popular ? 'default' : plan.id === 'empresarial' ? 'default' : 'outline'}
                      className={cn(
                        'w-full gap-2',
                        plan.popular
                          ? 'cofre-gradient text-white hover:opacity-90'
                          : plan.id === 'empresarial'
                          ? 'bg-amber-500 hover:bg-amber-600 text-white'
                          : ''
                      )}
                      onClick={() => handleSolicitarAcceso(plan.name)}
                    >
                      Solicitar acceso
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          COMPARISON TABLE
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Comparación detallada</h2>
            <p className="text-muted-foreground">Todos los detalles para que tomes la mejor decisión</p>
          </motion.div>

          <div className="max-w-3xl mx-auto overflow-x-auto custom-scrollbar rounded-lg border bg-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left py-3 px-4 font-semibold">Característica</th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span>Gratis</span>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span className="text-teal-600 dark:text-teal-400">Pro</span>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span className="text-amber-600 dark:text-amber-400">Empresarial</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature} className="border-b last:border-0 hover:bg-muted/30 transition-smooth">
                    <td className="py-3 px-4 font-medium">{row.feature}</td>
                    {(['gratis', 'pro', 'empresarial'] as const).map((plan) => {
                      const value = row[plan];
                      return (
                        <td key={plan} className="text-center py-3 px-4">
                          {typeof value === 'boolean' ? (
                            value ? (
                              <Check className="h-4 w-4 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/30 mx-auto" />
                            )
                          ) : (
                            <span className="text-sm">{value}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHAT YOU GET WITH EACH PLAN
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">¿Qué ganas al subir de plan?</h2>
            <p className="text-muted-foreground">Cada nivel desbloquea herramientas que ayudan a vender más</p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Eye,
                title: 'Más visibilidad',
                description: 'Desde aparecer en búsquedas básicas hasta posición prioritaria con badge empresarial.',
                color: 'text-blue-600 dark:text-blue-400',
                bg: 'bg-blue-100 dark:bg-blue-900/30',
              },
              {
                icon: Shield,
                title: 'Más confianza',
                description: 'Badge verificado y COFRE activo convierten visitantes en compradores seguros.',
                color: 'text-teal-600 dark:text-teal-400',
                bg: 'bg-teal-100 dark:bg-teal-900/30',
              },
              {
                icon: BarChart3,
                title: 'Más información',
                description: 'Estadísticas, informes mensuales y asesoría para tomar mejores decisiones.',
                color: 'text-amber-600 dark:text-amber-400',
                bg: 'bg-amber-100 dark:bg-amber-900/30',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.4 }}
                >
                  <Card className="h-full text-center hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className={cn('w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4', item.bg)}>
                        <Icon className={cn('h-6 w-6', item.color)} />
                      </div>
                      <h3 className="font-bold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CONTACT / HABLAR CON EL EQUIPO
          ═══════════════════════════════════════════════════════ */}
      <section id="contacto-equipo" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto"
          >
            <Card className="shadow-premium">
              <CardHeader className="text-center">
                <div className="w-14 h-14 rounded-full hero-gradient flex items-center justify-center mx-auto mb-2 shadow-azul">
                  <Headphones className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-xl">Hablar con el equipo</CardTitle>
                <CardDescription>
                  ¿Tienes dudas sobre los planes? Cuéntanos qué necesitas y te ayudamos a elegir.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {contactSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                      <Check className="h-7 w-7 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">¡Mensaje enviado!</h3>
                    <p className="text-sm text-muted-foreground">
                      Alguien del equipo te contactará en <strong>{contactEmail}</strong>.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Nombre</Label>
                      <Input
                        id="contactName"
                        placeholder="Tu nombre"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Email</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        placeholder="tu@email.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactMessage">Mensaje (opcional)</Label>
                      <Textarea
                        id="contactMessage"
                        placeholder="Cuéntanos sobre tu negocio y qué plan te interesa..."
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full hero-gradient text-white hover:opacity-90 gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Enviar mensaje
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <Shield className="h-12 w-12 text-teal-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">Empieza sin riesgo</h2>
            <p className="text-muted-foreground mb-6">
              Todos los planes son gratuitos durante el MVP. Registra tu negocio y comienza a vender con confianza.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link href="/registro">
                <Button size="lg" className="cofre-gradient text-white hover:opacity-90 gap-2">
                  <Store className="h-4 w-4" />
                  Registrar negocio
                </Button>
              </Link>
              <Link href="/cofre">
                <Button variant="outline" size="lg" className="gap-2">
                  Conocer COFRE
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
