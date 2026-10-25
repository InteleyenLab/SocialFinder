'use client';

import { useState } from 'react';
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
  Unplug,
  Landmark,
  Users,
  Target,
  ChevronDown,
  ChevronUp,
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
import Link from 'next/link';

type PhaseStatus = 'completed' | 'current' | 'upcoming' | 'future';

interface RoadmapPhase {
  id: string;
  quarter: string;
  title: string;
  description: string;
  details: string[];
  status: PhaseStatus;
  icon: React.ElementType;
  accent: string;
  tag?: string;
}

const phases: RoadmapPhase[] = [
  {
    id: 'mvp',
    quarter: 'Mayo 2026 (estimado)',
    title: 'MVP SOCIAL FINDER',
    description: 'Producto funcional con búsqueda, perfiles y Trust Score',
    details: [
      'Directorio de negocios con perfiles verificados',
      'Búsqueda por ciudad, categoría y barrio',
      'Trust Score: sistema de confianza 0-100',
      'Reviews verificadas y badges de confianza',
      'Contacto directo por WhatsApp e Instagram',
      '+50 negocios en piloto inicial',
    ],
    status: 'completed',
    icon: Rocket,
    accent: 'emerald',
    tag: 'LIVE (piloto)',
  },
  {
    id: 'cartagena',
    quarter: 'Junio 2026 (estimado)',
    title: 'Piloto Cartagena',
    description: 'Validación con usuarios reales en la ciudad',
    details: [
      'Onboarding de 100+ negocios cartageneros',
      'Validación de modelo de confianza con datos reales',
      'Optimización de flujo de registro y perfil',
      'Programa de embajadores locales en Cartagena',
      'Cases de éxito documentados y publicados',
      'Primeras métricas de engagement y retención',
    ],
    status: 'current',
    icon: MapPin,
    accent: 'amber',
    tag: 'EN CURSO',
  },
  {
    id: 'expansion-co',
    quarter: 'Julio-Agosto 2026 (estimado)',
    title: 'Expansión a 5 ciudades',
    description: 'Bogotá, Medellín, Cali, Barranquilla, Santa Marta',
    details: [
      'Lanzamiento en las 5 principales ciudades',
      '200+ negocios registrados en la plataforma',
      'Embajadores locales en cada ciudad',
      'Optimización del onboarding basada en datos de Cartagena',
      'Partnerships con cámaras de comercio locales',
      'Sistema de promociones destacadas para planes Pro',
    ],
    status: 'upcoming',
    icon: Users,
    accent: 'blue',
  },
  {
    id: 'cofre-aliada',
    quarter: 'Q4 2026 (estimado)',
    title: 'COFRE como herramienta aliada',
    description: 'Simulador de pagos protegidos integrado a SOCIAL FINDER',
    details: [
      'Simulador COFRE funcional dentro de SOCIAL FINDER',
      'Flujo visual: pagar → retener → confirmar → liberar',
      'Dashboard de transacciones para vendedores',
      'Integración con 1 pasarela de pago colombiana',
      'Testing con grupo piloto de negocios confiables',
      'COFRE como diferenciador y driver de conversión a Pro',
    ],
    status: 'future',
    icon: Shield,
    accent: 'teal',
    tag: 'COFRE',
  },
  {
    id: 'cofre-independiente',
    quarter: 'Q1 2026 (estimado)',
    title: 'COFRE independiente',
    description: 'COFRE evoluciona a producto propio con identidad separada',
    details: [
      'COFRE como herramienta standalone (app propia)',
      'Marca, landing y onboarding independientes de SF',
      'API pública para que terceros integren COFRE',
      'Pagos protegidos activos en producción (no simulador)',
      'Sistema de disputas y resolución de conflictos',
      'COFRE genera revenue propio por comisión de transacción',
    ],
    status: 'future',
    icon: Unplug,
    accent: 'orange',
    tag: 'INDEPENDENCIA',
  },
  {
    id: 'integraciones-fin',
    quarter: 'Q2 2026 (estimado)',
    title: 'Integraciones financieras',
    description: 'Ecosistema de pagos y herramientas financieras para negocios',
    details: [
      'Integración con múltiples pasarelas de pago locales',
      'Soporte para Nequi, Daviplata, PSE y tarjetas',
      'Reportes financieros automatizados para vendedores',
      'Sistema de ahorro y metas dentro de COFRE',
      'Micro-créditos basados en historial de transacciones',
      'Programa de garantías para compradores frecuentes',
    ],
    status: 'future',
    icon: Landmark,
    accent: 'purple',
  },
  {
    id: 'latam',
    quarter: 'Q3-Q4 2026',
    title: 'Expansión LATAM',
    description: 'Llegar a mercados fuera de Colombia con modelo validado',
    details: [
      'México: mercado más grande de LATAM para comercio social',
      'Perú y Ecuador: baja barrera cultural y regulatoria',
      'Adaptación local de pasarelas de pago y regulaciones',
      'Partnerships con cámaras de comercio internacionales',
      '1.000+ negocios en plataforma',
      'Modelo de expansión replicable país por país',
    ],
    status: 'future',
    icon: Globe,
    accent: 'rose',
  },
  {
    id: 'serie-a',
    quarter: '2027 (estimado)',
    title: 'Serie A y escalamiento',
    description: 'Crecimiento acelerado con respaldo institucional',
    details: [
      'Ronda Serie A para escalamiento regional',
      '10.000+ negocios en 5+ países',
      'API abierta y marketplace de integraciones',
      'Modelo B2B para grandes vendedores y marcas',
      'White-label para partners corporativos',
      'Equipo de 50+ personas distribuido en LATAM',
    ],
    status: 'future',
    icon: TrendingUp,
    accent: 'rose',
  },
];

const statusConfig: Record<
  PhaseStatus,
  {
    label: string;
    color: string;
    bgColor: string;
    borderColor: string;
    dotColor: string;
  }
> = {
  completed: {
    label: 'Completado',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100 dark:bg-emerald-900/30',
    borderColor: 'border-emerald-300 dark:border-emerald-700',
    dotColor: 'bg-emerald-500',
  },
  current: {
    label: 'En progreso',
    color: 'text-amber-600',
    bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    borderColor: 'border-amber-300 dark:border-amber-700',
    dotColor: 'bg-amber-500',
  },
  upcoming: {
    label: 'Próximo',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    borderColor: 'border-blue-300 dark:border-blue-700',
    dotColor: 'bg-blue-500',
  },
  future: {
    label: 'Futuro',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
    borderColor: 'border-border',
    dotColor: 'bg-muted-foreground/40',
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ── Mobile expandable card ── */
function MobilePhaseCard({ phase }: { phase: RoadmapPhase }) {
  const [open, setOpen] = useState(false);
  const config = statusConfig[phase.status];
  const isActionable = phase.status === 'completed' || phase.status === 'current';

  return (
    <Card
      className={`${config.borderColor} ${
        phase.status === 'current'
          ? 'ring-2 ring-amber-200 dark:ring-amber-800 shadow-lg'
          : phase.status === 'completed'
          ? 'ring-1 ring-emerald-200 dark:ring-emerald-800'
          : ''
      }`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg ${config.bgColor} flex items-center justify-center`}>
              <phase.icon className={`w-4 h-4 ${config.color}`} />
            </div>
            <span className="font-mono text-xs font-bold text-muted-foreground">
              {phase.quarter}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {phase.tag && (
              <Badge
                variant={phase.status === 'current' ? 'default' : 'outline'}
                className={`text-[10px] px-1.5 py-0 ${
                  phase.status === 'current'
                    ? 'bg-amber-500 hover:bg-amber-600'
                    : phase.status === 'completed'
                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
                    : phase.id === 'cofre-aliada' || phase.id === 'cofre-independiente'
                    ? 'border-teal-400 text-teal-600'
                    : ''
                }`}
              >
                {phase.tag}
              </Badge>
            )}
            <Badge
              variant={phase.status === 'current' ? 'default' : 'outline'}
              className={`text-[10px] px-1.5 py-0 ${
                phase.status === 'current'
                  ? 'bg-amber-500 hover:bg-amber-600'
                  : phase.status === 'completed'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
                  : ''
              }`}
            >
              {config.label}
            </Badge>
          </div>
        </div>
        <CardTitle className="text-base mt-2">{phase.title}</CardTitle>
        <CardDescription className="text-xs">{phase.description}</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <button
          type="button"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <>
              Ver menos <ChevronUp className="w-3 h-3" />
            </>
          ) : (
            <>
              Ver detalles <ChevronDown className="w-3 h-3" />
            </>
          )}
        </button>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-3 space-y-2 overflow-hidden"
          >
            {phase.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2 text-sm">
                {phase.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                ) : phase.status === 'current' || phase.status === 'upcoming' ? (
                  <ArrowRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                )}
                <span className={phase.status === 'future' ? 'text-muted-foreground' : ''}>
                  {detail}
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </CardContent>
    </Card>
  );
}

export default function RoadmapPage() {
  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════ */}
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
            <motion.div variants={fadeInUp}>
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30 mb-6 text-sm px-4 py-1.5">
                <Rocket className="w-4 h-4 mr-1.5" />
                Hoja de ruta
              </Badge>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            >
              Del MVP a la{' '}
              <span className="underline decoration-white/40 decoration-4 underline-offset-4">
                transformación del comercio social
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
            >
              Desde el piloto en Cartagena hasta LATAM. Cada fase construye sobre los
              aprendizajes de la anterior. COFRE nace dentro de SOCIAL FINDER y evoluciona
              hacia herramienta independiente.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ═══════════════════════════════════════════════════
          LEGEND
          ═══════════════════════════════════════════════════ */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {(Object.entries(statusConfig) as [PhaseStatus, typeof statusConfig[PhaseStatus]][]).map(
              ([key, config]) => (
                <div key={key} className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${config.bgColor} ${config.borderColor} border`}
                  />
                  <span className="text-sm text-muted-foreground">{config.label}</span>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TIMELINE — Desktop
          ═══════════════════════════════════════════════════ */}
      <section className="py-8 sm:py-12 hidden lg:block">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8">
              {phases.map((phase) => {
                const config = statusConfig[phase.status];

                return (
                  <motion.div
                    key={phase.id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    variants={fadeInUp}
                    className="relative pl-20"
                  >
                    {/* Timeline marker */}
                    <div
                      className={`absolute left-5 top-6 w-6 h-6 rounded-full border-2 ${config.bgColor} ${config.borderColor} flex items-center justify-center z-10`}
                    >
                      {phase.status === 'current' ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                      ) : phase.status === 'completed' ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      ) : phase.status === 'upcoming' ? (
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>

                    {/* Card */}
                    <Card
                      className={`${config.borderColor} ${
                        phase.status === 'current'
                          ? 'ring-2 ring-amber-200 dark:ring-amber-800 shadow-lg'
                          : phase.status === 'completed'
                          ? 'ring-1 ring-emerald-200 dark:ring-emerald-800'
                          : ''
                      }`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-4 mb-1">
                          <div
                            className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}
                          >
                            <phase.icon className={`w-5 h-5 ${config.color}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-sm font-bold text-muted-foreground">
                                {phase.quarter}
                              </span>
                              {phase.tag && (
                                <Badge
                                  variant={
                                    phase.status === 'current' || phase.status === 'completed'
                                      ? 'default'
                                      : 'outline'
                                  }
                                  className={`text-xs ${
                                    phase.status === 'current'
                                      ? 'bg-amber-500 hover:bg-amber-600'
                                      : phase.status === 'completed'
                                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
                                      : phase.id === 'cofre-aliada' || phase.id === 'cofre-independiente'
                                      ? 'border-teal-400 text-teal-600 dark:border-teal-700 dark:text-teal-400'
                                      : ''
                                  }`}
                                >
                                  {phase.tag}
                                </Badge>
                              )}
                              <Badge
                                variant={
                                  phase.status === 'current' || phase.status === 'completed'
                                    ? 'default'
                                    : 'outline'
                                }
                                className={`text-xs ${
                                  phase.status === 'current'
                                    ? 'bg-amber-500 hover:bg-amber-600'
                                    : phase.status === 'completed'
                                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
                                    : ''
                                }`}
                              >
                                {config.label}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <CardTitle className="text-xl">{phase.title}</CardTitle>
                        <CardDescription>{phase.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {phase.details.map((detail) => (
                            <li key={detail} className="flex items-start gap-2 text-sm">
                              {phase.status === 'completed' ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                              ) : phase.status === 'current' || phase.status === 'upcoming' ? (
                                <ArrowRight className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-muted-foreground/40 mt-0.5 shrink-0" />
                              )}
                              <span
                                className={phase.status === 'future' ? 'text-muted-foreground' : ''}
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

      {/* ═══════════════════════════════════════════════════
          TIMELINE — Mobile/Tablet
          ═══════════════════════════════════════════════════ */}
      <section className="py-8 sm:py-12 lg:hidden">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="space-y-4">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-30px' }}
                variants={fadeInUp}
                className="relative"
              >
                {/* Connecting line */}
                {index < phases.length - 1 && (
                  <div className="absolute left-5 top-14 bottom-0 w-0.5 bg-border -z-10" />
                )}
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-2">
                    <div
                      className={`w-6 h-6 rounded-full border-2 ${
                        statusConfig[phase.status].bgColor
                      } ${statusConfig[phase.status].borderColor} flex items-center justify-center`}
                    >
                      {phase.status === 'current' ? (
                        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                      ) : phase.status === 'completed' ? (
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <MobilePhaseCard phase={phase} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          COFRE INDEPENDENCE HIGHLIGHT
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-4 border-teal-400 text-teal-600 dark:border-teal-700 dark:text-teal-400">
                <Unplug className="w-3 h-3 mr-1" />
                Hito clave
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                COFRE: de herramienta aliada a producto independiente
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                COFRE nace como funcionalidad de SOCIAL FINDER para validar el modelo.
                Cuando la demanda lo justifique, se convierte en herramienta independiente
                con su propia marca, API y modelo de negocio. Este es el momento de mayor
                valor para un inversionista.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <div className="grid sm:grid-cols-2 gap-6">
                <Card className="border-teal-200 bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-950/20 dark:to-emerald-950/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-teal-500 flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-teal-700 dark:text-teal-400 text-base">
                        COFRE dentro de SF
                      </CardTitle>
                    </div>
                    <CardDescription>Fase actual y próxima</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {[
                        'Simulador de pagos protegidos',
                        'Integrado en perfiles de SOCIAL FINDER',
                        'Driver de conversión a planes Pro',
                        'Validación de demanda y UX',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                        <Unplug className="w-5 h-5 text-white" />
                      </div>
                      <CardTitle className="text-orange-700 dark:text-orange-400 text-base">
                        COFRE independiente
                      </CardTitle>
                    </div>
                    <CardDescription>Próximo hito evolutivo</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {[
                        'App y marca propias',
                        'API pública para terceros',
                        'Pagos protegidos en producción real',
                        'Revenue propio por comisión',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20">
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
              Cada fase de este roadmap representa una oportunidad. Invierte en el
              momento en que el producto demuestra traction, no cuando ya es costoso.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/invertir">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 h-12 w-full sm:w-auto"
                >
                  Conocer oportunidad de inversión
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/cofre">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-300 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-400 dark:hover:bg-emerald-950/30 font-semibold px-8 h-12 w-full sm:w-auto"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Conocer COFRE
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
