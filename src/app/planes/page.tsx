'use client';

import { motion } from 'framer-motion';
import {
  Check, X, Shield, Star, Zap, Crown, ArrowRight, Lock
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import Link from 'next/link';
import { PLAN_PRICES, PLAN_FEATURES } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

const PLANS = [
  {
    id: 'gratis' as const,
    name: 'Gratis',
    price: '$0',
    period: '/mes',
    description: 'Empieza a mostrar tu negocio al mundo',
    icon: Star,
    color: 'bg-slate-100 dark:bg-slate-800',
    iconColor: 'text-slate-600 dark:text-slate-300',
    borderColor: 'border-slate-200 dark:border-slate-700',
    badge: null,
    features: [
      { name: 'Perfil básico', included: true },
      { name: '3 fotos', included: true },
      { name: 'Sin COFRE', included: false },
      { name: 'Soporte comunidad', included: true },
      { name: 'Badge verificado', included: false },
      { name: 'Estadísticas', included: false },
      { name: 'Fotos ilimitadas', included: false },
      { name: 'Asesor personalizado', included: false },
    ],
    cta: 'Plan Gratis',
    ctaHref: '/registro',
    ctaVariant: 'outline' as const,
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: formatCurrency(PLAN_PRICES.pro.monthly),
    period: '/mes',
    description: 'Destaca y vende con confianza usando COFRE',
    icon: Zap,
    color: 'bg-teal-50 dark:bg-teal-950/20',
    iconColor: 'text-sf-teal',
    borderColor: 'border-sf-teal/30',
    badge: 'COFRE',
    popular: true,
    features: [
      { name: 'Perfil destacado', included: true },
      { name: '15 fotos', included: true },
      { name: 'COFRE activo', included: true },
      { name: 'Soporte prioritario', included: true },
      { name: 'Badge verificado', included: true },
      { name: 'Estadísticas básicas', included: true },
      { name: 'Fotos ilimitadas', included: false },
      { name: 'Asesor personalizado', included: false },
    ],
    cta: 'Elegir Pro',
    ctaHref: null,
    ctaVariant: 'default' as const,
  },
  {
    id: 'empresarial' as const,
    name: 'Empresarial',
    price: formatCurrency(PLAN_PRICES.empresarial.monthly),
    period: '/mes',
    description: 'Todo incluido para maximizar tus ventas',
    icon: Crown,
    color: 'bg-amber-50 dark:bg-amber-950/20',
    iconColor: 'text-sf-gold',
    borderColor: 'border-amber-300 dark:border-amber-700',
    badge: 'COFRE +',
    features: [
      { name: 'Todo incluido', included: true },
      { name: 'Fotos ilimitadas', included: true },
      { name: 'COFRE + analytics', included: true },
      { name: 'Top ventas badge', included: true },
      { name: 'Asesor personalizado', included: true },
      { name: 'Estadísticas avanzadas', included: true },
      { name: 'Prioridad en búsquedas', included: true },
      { name: 'Soporte 24/7', included: true },
    ],
    cta: 'Elegir Empresarial',
    ctaHref: null,
    ctaVariant: 'default' as const,
  },
];

const COMPARISON_ROWS = [
  { feature: 'Perfil de negocio', gratis: 'Básico', pro: 'Destacado', empresarial: 'Premium + prioridad' },
  { feature: 'Fotos', gratis: '3', pro: '15', empresarial: 'Ilimitadas' },
  { feature: 'COFRE', gratis: '—', pro: 'Activo', empresarial: 'Activo + analytics' },
  { feature: 'Badge verificado', gratis: false, pro: true, empresarial: true },
  { feature: 'Top ventas badge', gratis: false, pro: false, empresarial: true },
  { feature: 'Estadísticas', gratis: false, pro: 'Básicas', empresarial: 'Avanzadas' },
  { feature: 'Soporte', gratis: 'Comunidad', pro: 'Prioritario', empresarial: '24/7 + asesor' },
  { feature: 'Prioridad en búsquedas', gratis: false, pro: false, empresarial: true },
];

export default function PlanesPage() {
  const handleCTA = (plan: typeof PLANS[number]) => {
    if (plan.ctaHref) return; // Link handles navigation
    toast.info('Próximamente - MVP en validación', {
      description: `El plan ${plan.name} estará disponible próximamente.`,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-16 md:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              <Zap className="h-3 w-3 mr-1" />
              Planes para cada etapa
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Elige el plan que{' '}
              <span className="text-sf-teal">impulsa</span> tu negocio
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Desde gratis hasta empresarial, cada plan está diseñado para acompañar tu crecimiento
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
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
                  className={`relative h-full flex flex-col ${
                    plan.popular
                      ? 'border-sf-teal shadow-lg shadow-teal-100 dark:shadow-teal-950/30'
                      : plan.borderColor
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="cofre-gradient text-white border-0">
                        Más popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-2">
                    <div
                      className={`w-12 h-12 rounded-xl ${plan.color} flex items-center justify-center mx-auto mb-3`}
                    >
                      <PlanIcon className={`h-6 w-6 ${plan.iconColor}`} />
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    {plan.badge && (
                      <Badge
                        variant="secondary"
                        className="mx-auto bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300"
                      >
                        <Lock className="h-3 w-3 mr-1" />
                        {plan.badge}
                      </Badge>
                    )}
                    <CardDescription className="mt-2">{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col">
                    {/* Price */}
                    <div className="text-center mb-6">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground text-sm">{plan.period}</span>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 flex-1 mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature.name} className="flex items-center gap-2 text-sm">
                          {feature.included ? (
                            <Check className="h-4 w-4 text-green-500 shrink-0" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground/40 shrink-0" />
                          )}
                          <span className={feature.included ? '' : 'text-muted-foreground/60'}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    {plan.ctaHref ? (
                      <Link href={plan.ctaHref} className="block">
                        <Button variant={plan.ctaVariant} className="w-full gap-2">
                          {plan.cta}
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    ) : (
                      <Button
                        variant={plan.ctaVariant}
                        className={`w-full gap-2 ${
                          plan.popular
                            ? 'cofre-gradient text-white hover:opacity-90'
                            : plan.id === 'empresarial'
                            ? 'bg-amber-500 hover:bg-amber-600 text-white'
                            : ''
                        }`}
                        onClick={() => handleCTA(plan)}
                      >
                        {plan.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold mb-3">Comparación de planes</h2>
            <p className="text-muted-foreground">Todos los detalles para que tomes la mejor decisión</p>
          </motion.div>

          <div className="max-w-3xl mx-auto overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Característica</th>
                  <th className="text-center py-3 px-4 font-semibold">Gratis</th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span className="text-sf-teal">Pro</span>
                  </th>
                  <th className="text-center py-3 px-4 font-semibold">
                    <span className="text-sf-gold">Empresarial</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="border-b last:border-0">
                    <td className="py-3 px-4 font-medium">{row.feature}</td>
                    {(['gratis', 'pro', 'empresarial'] as const).map((plan) => {
                      const value = row[plan];
                      return (
                        <td key={plan} className="text-center py-3 px-4">
                          {typeof value === 'boolean' ? (
                            value ? (
                              <Check className="h-4 w-4 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />
                            )
                          ) : value === '—' ? (
                            <span className="text-muted-foreground/40">—</span>
                          ) : (
                            <span>{value}</span>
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

      {/* FAQ / Bottom CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto text-center"
          >
            <Shield className="h-12 w-12 text-sf-teal mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">¿No estás seguro?</h2>
            <p className="text-muted-foreground mb-6">
              Empieza con el plan Gratis y mejora cuando estés listo. Todos los planes incluyen el respaldo de SOCIAL FINDER.
            </p>
            <Link href="/registro">
              <Button size="lg" className="cofre-gradient text-white hover:opacity-90 gap-2">
                Comenzar gratis
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
