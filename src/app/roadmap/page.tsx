'use client';

import { motion } from 'framer-motion';
import {
  Rocket,
  MapPin,
  Shield,
  CreditCard,
  Globe,
  Code2,
  TrendingUp,
  CheckCircle2,
  Clock,
  Circle,
  ArrowRight,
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

type PhaseStatus = 'current' | 'upcoming' | 'future';

interface RoadmapPhase {
  quarter: string;
  title: string;
  description: string;
  details: string[];
  status: PhaseStatus;
  icon: React.ElementType;
}

const phases: RoadmapPhase[] = [
  {
    quarter: 'Q2 2025',
    title: 'Piloto Cartagena',
    description: 'MVP en producción, validación con usuarios reales',
    details: [
      'Lanzamiento MVP SOCIAL FINDER',
      '50 negocios registrados en piloto',
      'Validación de modelo de confianza',
      'Sistema de reviews y Trust Score',
    ],
    status: 'current',
    icon: Rocket,
  },
  {
    quarter: 'Q3 2025',
    title: 'Expansión 5 ciudades',
    description: 'Llegar a las principales ciudades colombianas',
    details: [
      'Bogotá, Medellín, Cali, Barranquilla, Santa Marta',
      '200+ negocios registrados',
      'Optimización de onboarding',
      'Programa de embajadores locales',
    ],
    status: 'upcoming',
    icon: MapPin,
  },
  {
    quarter: 'Q4 2025',
    title: 'COFRE Beta',
    description: 'Simulador funcional de pagos protegidos',
    details: [
      'Simulador de pagos COFRE funcional',
      'Integración con 1 pasarela de pago',
      'Testing con usuarios piloto',
      'Dashboard de transacciones',
    ],
    status: 'future',
    icon: Shield,
  },
  {
    quarter: 'Q1 2026',
    title: 'COFRE Live',
    description: 'Pagos protegidos activos con integración financiera',
    details: [
      'Pagos protegidos activos en producción',
      'Integración financiera completa',
      'Sistema de disputas y resolución',
      'Reportes financieros para vendedores',
    ],
    status: 'future',
    icon: CreditCard,
  },
  {
    quarter: 'Q2 2026',
    title: 'Expansión LATAM',
    description: 'Llegar a mercados fuera de Colombia',
    details: [
      'México, Perú, Ecuador',
      'Adaptación local de pagos y regulaciones',
      'Partnerships con cámaras de comercio',
      '1.000+ negocios en plataforma',
    ],
    status: 'future',
    icon: Globe,
  },
  {
    quarter: 'Q3 2026',
    title: 'API y Partnerships',
    description: 'Integración con plataformas y modelo B2B',
    details: [
      'API pública para integraciones',
      'Integración con plataformas de e-commerce',
      'Modelo B2B para grandes vendedores',
      'White-label para partners',
    ],
    status: 'future',
    icon: Code2,
  },
  {
    quarter: 'Q4 2026',
    title: 'Serie A',
    description: 'Escalamiento con respaldo institucional',
    details: [
      'Ronda Serie A',
      '10.000+ negocios en plataforma',
      '5+ países en LATAM',
      'Equipo de 30+ personas',
    ],
    status: 'future',
    icon: TrendingUp,
  },
];

const statusConfig: Record<
  PhaseStatus,
  { label: string; color: string; bgColor: string; borderColor: string; icon: React.ElementType }
> = {
  current: {
    label: 'En progreso',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
    borderColor: 'border-emerald-300 dark:border-emerald-700',
    icon: CheckCircle2,
  },
  upcoming: {
    label: 'Próximo',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    borderColor: 'border-amber-300 dark:border-amber-700',
    icon: Clock,
  },
  future: {
    label: 'Futuro',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-border',
    icon: Circle,
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function RoadmapPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(255,255,255,0.15),_transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="text-center"
          >
            <motion.div
              variants={fadeInUp}
            >
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-6 text-sm px-4 py-1.5">
                <Rocket className="w-4 h-4 mr-1.5" />
                Hoja de ruta
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            >
              Nuestro camino hacia transformar el{' '}
              <span className="underline decoration-white/40 decoration-4 underline-offset-4">
                comercio social en LATAM
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
            >
              Desde el piloto en Cartagena hasta la expansión continental. Cada fase
              construye sobre los aprendizajes de la anterior.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Legend */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {(Object.entries(statusConfig) as [PhaseStatus, typeof statusConfig[PhaseStatus]][]).map(
              ([key, config]) => (
                <div key={key} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${config.bgColor} ${config.borderColor} border`} />
                  <span className="text-sm text-muted-foreground">{config.label}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8 sm:space-y-10">
              {phases.map((phase, index) => {
                const config = statusConfig[phase.status];
                const StatusIcon = config.icon;

                return (
                  <motion.div
                    key={phase.quarter}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    variants={fadeInUp}
                    className="relative pl-16 sm:pl-20"
                  >
                    {/* Timeline marker */}
                    <div
                      className={`absolute left-3 sm:left-5 top-6 w-6 sm:w-6 h-6 sm:h-6 rounded-full border-2 ${config.bgColor} ${config.borderColor} flex items-center justify-center z-10`}
                    >
                      {phase.status === 'current' ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      ) : phase.status === 'upcoming' ? (
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>

                    {/* Card */}
                    <Card
                      className={`${config.borderColor} ${
                        phase.status === 'current'
                          ? 'ring-2 ring-emerald-200 dark:ring-emerald-800 shadow-lg'
                          : ''
                      }`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-1">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-8 h-8 rounded-lg ${config.bgColor} flex items-center justify-center`}
                            >
                              <phase.icon className={`w-4 h-4 ${config.color}`} />
                            </div>
                            <span className="font-mono text-sm font-bold text-muted-foreground">
                              {phase.quarter}
                            </span>
                          </div>
                          <Badge
                            variant={phase.status === 'current' ? 'default' : 'outline'}
                            className={`w-fit text-xs ${
                              phase.status === 'current'
                                ? 'bg-emerald-500 hover:bg-emerald-600'
                                : phase.status === 'upcoming'
                                ? 'border-amber-300 text-amber-600 dark:border-amber-700'
                                : ''
                            }`}
                          >
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {config.label}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{phase.title}</CardTitle>
                        <CardDescription>{phase.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {phase.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm">
                              {phase.status === 'current' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                              ) : phase.status === 'upcoming' ? (
                                <ArrowRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                              )}
                              <span
                                className={
                                  phase.status === 'future'
                                    ? 'text-muted-foreground'
                                    : ''
                                }
                              >
                                {detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            <motion.h2
              variants={fadeInUp}
              className="text-2xl sm:text-3xl font-bold mb-4"
            >
              ¿Quieres ser parte del camino?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-8">
              Invierte en el futuro del comercio social en LATAM. Conoce nuestra
              oportunidad de inversión.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 h-12"
                onClick={() => (window.location.href = '/invertir')}
              >
                Conocer oportunidad de inversión
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
