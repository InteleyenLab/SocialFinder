'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, ShieldCheck, Lock, AlertTriangle, AlertCircle,
  Handshake, CreditCard, PackageCheck, CheckCircle2, Unlock,
  MessageSquareWarning, ChevronDown, ChevronRight, ArrowRight,
  User, ShoppingBag, Store, TrendingUp, Coins, Eye, Send,
  FileText, Clock, ShieldAlert, Heart, Scale, Users, Zap,
  BadgeCheck, Globe, Smartphone, Banknote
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
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════
   COFRE — Timeline Step Data
   ═══════════════════════════════════════════════════════════ */

const TIMELINE_STEPS = [
  {
    id: 1,
    label: 'Acuerdo',
    icon: Handshake,
    description: 'Comprador y vendedor acuerdan el producto, precio y condiciones de la transacción.',
    detail: 'Ambas partes definen qué se compra, a qué precio, y las condiciones de entrega. COFRE registra el acuerdo para proteger ambas partes.',
    color: 'from-teal-600 to-teal-500',
    status: 'acuerdo',
  },
  {
    id: 2,
    label: 'Simulación de pago protegido',
    icon: CreditCard,
    description: 'El comprador simula un pago que COFRE registraría como garantía en la versión real.',
    detail: 'En el piloto MVP, el pago es simulado para validar la experiencia. En la versión final con integración financiera, COFRE registraría fondos reales hasta confirmar la entrega satisfactoria.',
    color: 'from-teal-700 to-teal-500',
    status: 'pago',
  },
  {
    id: 3,
    label: 'Entrega',
    icon: PackageCheck,
    description: 'El vendedor entrega el producto o servicio según lo acordado.',
    detail: 'El vendedor marca la entrega como realizada. Se genera un registro con fecha, hora y evidencia para auditoría.',
    color: 'from-emerald-600 to-emerald-400',
    status: 'entrega',
  },
  {
    id: 4,
    label: 'Confirmación',
    icon: CheckCircle2,
    description: 'El comprador confirma que recibió lo acordado en condiciones satisfactorias.',
    detail: 'El comprador verifica la entrega y confirma conformidad. Tiene un plazo para reportar cualquier inconveniente antes de la liberación automática.',
    color: 'from-emerald-500 to-green-400',
    status: 'confirmacion',
  },
  {
    id: 5,
    label: 'Simulación de liberación',
    icon: Unlock,
    description: 'COFRE simula la liberación del pago al vendedor tras la confirmación del comprador.',
    detail: 'Al confirmar la entrega satisfactoria, COFRE simula la liberación del pago al vendedor. En la versión real, los fondos serían transferidos. La transacción se marca como completada y ambas partes reciben su registro.',
    color: 'from-green-500 to-green-400',
    status: 'liberacion',
  },
  {
    id: 6,
    label: 'Disputa',
    icon: MessageSquareWarning,
    description: 'Si hay inconformidad, se abre un proceso de mediación imparcial.',
    detail: 'En caso de desacuerdo, COFRE activa un proceso de mediación donde un tercero revisa las evidencias de ambas partes para resolver el conflicto de forma justa.',
    color: 'from-amber-500 to-orange-400',
    status: 'disputa',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Problem Data
   ═══════════════════════════════════════════════════════════ */

const PROBLEMS = [
  {
    icon: AlertTriangle,
    title: 'Fraude digital',
    description: 'Compradores que pagan y nunca reciben el producto. Vendedores que envían algo distinto a lo acordado.',
    stat: '67%',
    statLabel: 'de compradores han tenido una mala experiencia comprando por redes sociales (dato ilustrativo)',
  },
  {
    icon: ShieldAlert,
    title: 'Incumplimientos',
    description: 'Productos que no coinciden con lo publicado. Tiempos de entrega no respetados. Promesas sin cumplir.',
    stat: '4 de 10',
    statLabel: 'transacciones en redes sociales tienen algún tipo de inconveniente (dato ilustrativo)',
  },
  {
    icon: Eye,
    title: 'Desconfianza estructural',
    description: 'Sin mecanismos de protección, muchos compradores y vendedores prefieren no operar digitalmente.',
    stat: '3x',
    statLabel: 'más probabilidades de compra cuando existe un mecanismo de protección (basado en estudios de mercado)',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Benefits Data
   ═══════════════════════════════════════════════════════════ */

const BUYER_BENEFITS = [
  { icon: ShieldCheck, title: 'Flujo de pago protegido (piloto)', description: 'En el piloto, el flujo simula que tu pago queda protegido hasta que confirmes la entrega. En producción, COFRE retendrá fondos reales.' },
  { icon: PackageCheck, title: 'Recibes lo que pagas', description: 'Si el producto no coincide con lo acordado, puedes abrir una disputa antes de la liberación simulada del pago.' },
  { icon: BadgeCheck, title: 'Negocios verificados (piloto)', description: 'Solo operas con negocios que han verificado su identidad dentro de SOCIAL FINDER.' },
  { icon: FileText, title: 'Registro de transacción', description: 'Cada compra tiene un historial completo con fechas, montos y estados para tu seguridad.' },
  { icon: MessageSquareWarning, title: 'Mediación imparcial', description: 'Si algo sale mal, COFRE activa un proceso de mediación justo para resolver conflictos.' },
  { icon: TrendingUp, title: 'Mejores decisiones', description: 'Las reseñas y el trust score te ayudan a elegir negocios confiables antes de comprar.' },
];

const SELLER_BENEFITS = [
  { icon: Lock, title: 'Flujo de cobro garantizado (piloto)', description: 'En el piloto, el flujo simula que el pago queda protegido desde el inicio. En producción, el cobro estaría garantizado al completar la entrega.' },
  { icon: ShieldCheck, title: 'Reputación construida', description: 'Cada transacción exitosa mejora tu trust score y atrae más compradores a tu negocio.' },
  { icon: BadgeCheck, title: 'Sello COFRE Activo', description: 'Mostrar el badge COFRE Activo en tu perfil genera confianza y diferencia tu negocio de la competencia.' },
  { icon: Scale, title: 'Protección contra reclamos injustos', description: 'El proceso de mediación también protege al vendedor de reclamaciones sin fundamento.' },
  { icon: Users, title: 'Más compradores', description: 'Los compradores prefieren negocios con protección COFRE, lo que incrementa tus oportunidades de venta.' },
  { icon: Zap, title: 'Diferenciación competitiva', description: 'COFRE convierte tu negocio en una opción más segura frente a vendedores sin protección.' },
];

const INVESTOR_BENEFITS = [
  { icon: TrendingUp, title: 'Mercado en crecimiento', description: 'El comercio digital en Colombia crece más del 30% anual. La confianza es el eslabón faltante.' },
  { icon: Coins, title: 'Modelo escalable', description: 'COFRE puede funcionar dentro de SOCIAL FINDER y luego como herramienta independiente con modelo de comisión por transacción.' },
  { icon: Globe, title: 'Problema universal', description: 'La desconfianza en compras digitales no es solo colombiana. COFRE puede escalar a toda Latinoamérica.' },
  { icon: Banknote, title: 'Ingresos recurrentes', description: 'Comisión por transacción + suscripción premium + servicios premium de mediación generan ingresos recurrentes.' },
  { icon: Smartphone, title: 'Primero móvil', description: 'Diseñado desde el inicio para la economía móvil: WhatsApp, Instagram, pagos digitales, Nequi, Daviplata.' },
  { icon: Heart, title: 'Impacto social', description: 'Proteger a miles de microempresarios y compradores genera impacto social medible y reputación positiva.' },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — FAQ Data
   ═══════════════════════════════════════════════════════════ */

const FAQ_ITEMS = [
  {
    question: '¿COFRE ya procesa pagos reales?',
    answer: 'No. Esta versión MVP simula el flujo completo de una transacción protegida para validar el modelo, la experiencia de usuario y el interés del mercado. La activación de pagos reales requiere integración financiera, términos legales y operación de soporte.',
  },
  {
    question: '¿Qué pasa si algo sale mal en una transacción real?',
    answer: 'Cuando COFRE esté activo con pagos reales, habrá un proceso de mediación donde un tercero imparcial revisa las evidencias de ambas partes. Si el comprador tiene razón, se devuelve el dinero. Si el vendedor tiene razón, se liberan los fondos. El objetivo es ser justo para ambos lados.',
  },
  {
    question: '¿Cuánto costará COFRE cuando esté activo?',
    answer: 'El modelo de precios está en definición. Se evalúa una pequeña comisión por transacción protegida para compradores, y un plan de suscripción para vendedores que quieran ofrecer COFRE en su negocio. Los primeros en registrarse tendrán condiciones preferenciales.',
  },
  {
    question: '¿COFRE es solo para SOCIAL FINDER?',
    answer: 'COFRE nace dentro de SOCIAL FINDER como capa de confianza, pero está diseñado para poder operar como herramienta independiente en el futuro. La validación del piloto en SOCIAL FINDER es el primer paso.',
  },
  {
    question: '¿Por qué debería registrar mi interés ahora?',
    answer: 'Registrar tu interés nos ayuda a medir la demanda real y priorizar el desarrollo. Los primeros registrados tendrán acceso anticipado, condiciones preferenciales y la oportunidad de dar feedback que moldeará el producto final.',
  },
  {
    question: '¿Mis datos están seguros?',
    answer: 'Sí. Solo pedimos la información necesaria para contactarte cuando COFRE esté listo. No compartimos tus datos con terceros. Puedes solicitar la eliminación de tu información en cualquier momento.',
  },
  {
    question: '¿Cuándo estará listo COFRE con pagos reales?',
    answer: 'No tenemos una fecha exacta. Depende de la validación del piloto, integraciones financieras, marco legal y volumen de interés. Nuestro compromiso es ser transparentes: lo activaremos cuando esté listo, no antes.',
  },
  {
    question: '¿Cómo funciona la simulación?',
    answer: 'La simulación te permite recorrer paso a paso cómo funcionará una transacción protegida con COFRE: acuerdo, pago retenido, entrega, confirmación, liberación y disputa. Es funcional e interactiva, pero no mueve dinero real.',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — How It Works Flow Data
   ═══════════════════════════════════════════════════════════ */

const FLOW_STEPS = [
  {
    step: 1,
    title: 'Acuerdo entre partes',
    description: 'Comprador y vendedor definen producto, precio y condiciones a través de SOCIAL FINDER.',
    icon: Handshake,
  },
  {
    step: 2,
    title: 'COFRE simula la retención del pago',
    description: 'El comprador simula el pago, que se representa como protegido en COFRE hasta confirmar la entrega.',
    icon: Lock,
  },
  {
    step: 3,
    title: 'Vendedor entrega',
    description: 'El vendedor envía o entrega el producto/servicio según lo acordado y registra la entrega.',
    icon: PackageCheck,
  },
  {
    step: 4,
    title: 'Comprador confirma',
    description: 'El comprador verifica que todo está correcto y confirma la recepción satisfactoria.',
    icon: CheckCircle2,
  },
  {
    step: 5,
    title: 'Simulación de liberación',
    description: 'COFRE simula la liberación de fondos al vendedor. En producción, los fondos serían transferidos realmente. Ambos reciben su registro de transacción.',
    icon: Unlock,
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — FAQ Accordion Item
   ═══════════════════════════════════════════════════════════ */

function FAQItem({ item, index }: { item: typeof FAQ_ITEMS[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Card className="overflow-hidden transition-smooth hover:shadow-md">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3"
          aria-expanded={isOpen}
        >
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0 mt-0.5">
              <HelpNumber number={index + 1} />
            </div>
            <span className="font-medium text-sm sm:text-base leading-snug">{item.question}</span>
          </div>
          <ChevronDown
            className={cn(
              'h-5 w-5 text-muted-foreground shrink-0 transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
          />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pl-13 sm:pl-14">
                <Separator className="mb-3" />
                <p className="text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

function HelpNumber({ number }: { number: number }) {
  return (
    <span className="text-xs font-bold text-teal-700 dark:text-teal-300">{number}</span>
  );
}

/* ═══════════════════════════════════════════════════════════
   COFRE — Benefits Section Component
   ═══════════════════════════════════════════════════════════ */

function BenefitsGrid({
  benefits,
  accentColor,
}: {
  benefits: typeof BUYER_BENEFITS;
  accentColor: 'teal' | 'blue' | 'gold';
}) {
  const colorMap = {
    teal: {
      iconBg: 'bg-teal-100 dark:bg-teal-900/30',
      iconText: 'text-teal-700 dark:text-teal-300',
      border: 'hover:border-teal-200 dark:hover:border-teal-800',
    },
    blue: {
      iconBg: 'bg-blue-100 dark:bg-blue-900/30',
      iconText: 'text-blue-700 dark:text-blue-300',
      border: 'hover:border-blue-200 dark:hover:border-blue-800',
    },
    gold: {
      iconBg: 'bg-amber-100 dark:bg-amber-900/30',
      iconText: 'text-amber-700 dark:text-amber-300',
      border: 'hover:border-amber-200 dark:hover:border-amber-800',
    },
  };

  const colors = colorMap[accentColor];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {benefits.map((benefit, index) => {
        const Icon = benefit.icon;
        return (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <Card className={cn('h-full transition-smooth', colors.border)}>
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', colors.iconBg)}>
                    <Icon className={cn('h-5 w-5', colors.iconText)} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm mb-1">{benefit.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   COFRE — Timeline Visual Component
   ═══════════════════════════════════════════════════════════ */

function MobileTimelineItem({ step, index, isLast }: { step: typeof TIMELINE_STEPS[0]; index: number; isLast: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = step.icon;
  const isDispute = step.status === 'disputa';

  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
    >
      <Card
        className={cn(
          'cursor-pointer transition-smooth overflow-hidden',
          isDispute && isOpen
            ? 'border-amber-300 dark:border-amber-700'
            : 'hover:border-teal-200 dark:hover:border-teal-800'
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="p-4 flex items-center gap-3">
          <div className="relative">
            {!isLast && (
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-teal-200 dark:bg-teal-800" />
            )}
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                isDispute
                  ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                  : 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase">
                {isDispute ? 'Opcional' : `Paso ${step.id}`}
              </span>
            </div>
            <span className="text-sm font-semibold">{step.label}</span>
          </div>
          <ChevronDown
            className={cn(
              'h-4 w-4 text-muted-foreground transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
          />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="px-4 pb-4">
                <Separator className="mb-3" />
                <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

function TimelineVisual() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Desktop Timeline */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Connection line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-teal-200 dark:bg-teal-800 z-0" />
          <div className="flex justify-between relative z-10">
            {TIMELINE_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              const isDispute = step.status === 'disputa';

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="flex flex-col items-center text-center cursor-pointer"
                  style={{ width: `${100 / 6}%` }}
                  onClick={() => setActiveStep(isActive ? null : step.id)}
                >
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-smooth shadow-teal',
                      isActive
                        ? `bg-gradient-to-br ${step.color} text-white scale-110 shadow-lg`
                        : isDispute
                        ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border-2 border-amber-300 dark:border-amber-700'
                        : 'bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300 border-2 border-teal-200 dark:border-teal-800 hover:border-teal-400'
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 mb-0.5">
                    {isDispute ? 'OPCIONAL' : `PASO ${step.id}`}
                  </span>
                  <span className="text-sm font-semibold leading-tight">{step.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence mode="wait">
          {activeStep && (
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <Card className="border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/20">
                <CardContent className="p-5">
                  {(() => {
                    const step = TIMELINE_STEPS.find(s => s.id === activeStep);
                    if (!step) return null;
                    const Icon = step.icon;
                    return (
                      <div className="flex items-start gap-4">
                        <div className={cn('w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-gradient-to-br text-white', step.color)}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg mb-1">{step.label}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{step.description}</p>
                          <p className="text-sm leading-relaxed">{step.detail}</p>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Timeline */}
      <div className="md:hidden space-y-3">
        {TIMELINE_STEPS.map((step, index) => (
          <MobileTimelineItem key={step.id} step={step} index={index} isLast={index === TIMELINE_STEPS.length - 1} />
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   COFRE — Main Page Component
   ═══════════════════════════════════════════════════════════ */

export default function COFREPage() {
  const { addCOFRELead, addInvestorLead, hydrated } = useAppStore();

  // Lead form state
  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadRole, setLeadRole] = useState<'cofre_buyer' | 'cofre_seller' | 'investor'>('cofre_seller');
  const [leadMessage, setLeadMessage] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // CTA state
  const [ctaType, setCtaType] = useState<'activate' | 'support' | null>(null);

  useEffect(() => {
    if (!hydrated) {
      useAppStore.getState().hydrate();
    }
  }, [hydrated]);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !leadEmail) {
      toast.error('Por favor completa nombre y email');
      return;
    }

    if (leadRole === 'investor') {
      addInvestorLead({
        type: 'investor',
        name: leadName,
        email: leadEmail,
        phone: leadPhone || undefined,
        message: leadMessage || 'Me interesa apoyar el piloto COFRE como inversionista',
      });
    } else {
      addCOFRELead({
        type: leadRole,
        name: leadName,
        email: leadEmail,
        phone: leadPhone || undefined,
        message: leadMessage || undefined,
      });
    }

    setLeadSubmitted(true);
    toast.success('¡Gracias por tu interés! Tu lead se guardó en el panel admin demo (/admin-demo).');
  };

  const handleCTA = (type: 'activate' | 'support') => {
    setCtaType(type);
    setLeadRole(type === 'activate' ? 'cofre_seller' : 'investor');
    setLeadSubmitted(false);

    // Scroll to form
    const formEl = document.getElementById('formulario-interes');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const roleLabels = {
    cofre_buyer: 'Comprador',
    cofre_seller: 'Vendedor / Negocio',
    investor: 'Inversionista',
  };

  const roleDescriptions = {
    cofre_buyer: 'Quiero usar COFRE para proteger mis compras',
    cofre_seller: 'Quiero ofrecer COFRE en mi negocio',
    investor: 'Quiero apoyar el desarrollo de COFRE',
  };

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 cofre-gradient opacity-[0.03]" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-teal-500/5 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-teal-600/5 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            {/* Badge */}
            <Badge
              variant="secondary"
              className="mb-6 bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800"
            >
              <Shield className="h-3 w-3 mr-1" />
              COFRE by SOCIAL FINDER
            </Badge>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              COFRE:{' '}
              <span className="gradient-text-cofre">confianza</span> para compras y ventas digitales.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
              Una herramienta piloto vinculada a SOCIAL FINDER para validar flujos de protección, reputación y seguridad antes de activar pagos reales.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="cofre-gradient text-white hover:opacity-90 gap-2 shadow-teal"
                onClick={() => handleCTA('activate')}
              >
                <Store className="h-4 w-4" />
                Quiero activar COFRE en mi negocio
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/30"
                onClick={() => handleCTA('support')}
              >
                <Heart className="h-4 w-4" />
                Apoyar piloto COFRE
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-600" />
                <span>Flujo simulado</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-teal-600" />
                <span>Datos seguros</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-teal-600" />
                <span>Validación piloto</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MVP NOTICE — Mandatory
          ═══════════════════════════════════════════════════════ */}
      <section className="container mx-auto px-4 -mt-2 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Alert className="border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertTitle className="text-amber-800 dark:text-amber-300 font-semibold">Versión MVP</AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400">
              El flujo COFRE mostrado es una simulación funcional para validación. La activación de pagos protegidos requiere integración financiera, términos legales y operación de soporte.
            </AlertDescription>
          </Alert>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 1: PROBLEMA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800">
              <AlertTriangle className="h-3 w-3 mr-1" />
              El problema
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Fraude, incumplimientos y desconfianza
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Miles de compradores y vendedores en Colombia pierden dinero y oportunidades por la falta de mecanismos de protección en el comercio digital.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PROBLEMS.map((problem, index) => {
              const Icon = problem.icon;
              return (
                <motion.div
                  key={problem.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.4 }}
                >
                  <Card className="h-full border-red-100 dark:border-red-900/30 hover:shadow-md transition-smooth">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-red-600 dark:text-red-400" />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{problem.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{problem.description}</p>
                      <div className="bg-red-50 dark:bg-red-950/20 rounded-lg p-3 border border-red-100 dark:border-red-900/30">
                        <div className="text-2xl font-bold text-red-600 dark:text-red-400">{problem.stat}</div>
                        <div className="text-xs text-red-700/70 dark:text-red-300/70 leading-snug">{problem.statLabel}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 2: CÓMO FUNCIONA EL FLUJO
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <Shield className="h-3 w-3 mr-1" />
              Cómo funciona
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              El flujo de protección COFRE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Un proceso claro y seguro que protege tanto al comprador como al vendedor en cada paso de la transacción.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid sm:grid-cols-5 gap-4">
              {FLOW_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.4 }}
                    className="relative"
                  >
                    <Card className="h-full text-center hover:shadow-md transition-smooth">
                      <CardContent className="p-4 sm:p-5">
                        <div className="w-12 h-12 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-3">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="text-[10px] font-bold text-teal-600 dark:text-teal-400 mb-1">
                          PASO {step.step}
                        </div>
                        <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                      </CardContent>
                    </Card>
                    {/* Arrow between cards */}
                    {index < FLOW_STEPS.length - 1 && (
                      <div className="hidden sm:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                        <ChevronRight className="h-5 w-5 text-teal-400" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 3: TIMELINE VISUAL
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <Clock className="h-3 w-3 mr-1" />
              Timeline detallado
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Cada paso del proceso COFRE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Toca cada paso para ver los detalles de cómo COFRE protege la transacción de principio a fin.
            </p>
          </motion.div>

          <TimelineVisual />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 4: BENEFICIOS COMPRADOR
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <ShoppingBag className="h-3 w-3 mr-1" />
              Para compradores
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Compra con confianza
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              COFRE te protege en cada compra digital para que nunca más pierdas dinero por fraude o incumplimiento.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <BenefitsGrid benefits={BUYER_BENEFITS} accentColor="teal" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 5: BENEFICIOS VENDEDOR
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <Badge variant="secondary" className="mb-3 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800">
              <Store className="h-3 w-3 mr-1" />
              Para vendedores
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Vende con garantía
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              COFRE asegura tus cobros, construye tu reputación y te diferencia de la competencia.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <BenefitsGrid benefits={SELLER_BENEFITS} accentColor="blue" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 6: BENEFICIOS INVERSIONISTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <Badge variant="secondary" className="mb-3 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800">
              <TrendingUp className="h-3 w-3 mr-1" />
              Para inversionistas
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Invierte en confianza
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              COFRE resuelve un problema real con un modelo de negocio escalable en un mercado que crece sin parar.
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <BenefitsGrid benefits={INVESTOR_BENEFITS} accentColor="gold" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 7: FORMULARIO DE INTERÉS
          ═══════════════════════════════════════════════════════ */}
      <section id="formulario-interes" className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto"
          >
            <Card className="border-teal-200 dark:border-teal-800 shadow-premium">
              <CardHeader className="text-center">
                <div className="w-14 h-14 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-2 shadow-teal">
                  <Shield className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">
                  {leadSubmitted ? '¡Gracias por tu interés!' : 'Regístrate en COFRE'}
                </CardTitle>
                <CardDescription>
                  {leadSubmitted
                    ? 'Te contactaremos cuando COFRE esté listo para activarse.'
                    : 'Serás de los primeros en usar COFRE cuando se lance oficialmente.'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                {leadSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Registro exitoso</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Hemos registrado tu interés como <strong>{roleLabels[leadRole]}</strong>.
                      Te contactaremos en <strong>{leadEmail}</strong> cuando COFRE esté listo.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setLeadSubmitted(false);
                        setLeadName('');
                        setLeadEmail('');
                        setLeadPhone('');
                        setLeadMessage('');
                      }}
                      className="gap-2"
                    >
                      Registrar otro interés
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    {/* Role Toggle */}
                    <div>
                      <Label className="mb-2 block text-sm font-medium">Tu rol</Label>
                      <div className="grid grid-cols-3 rounded-lg border overflow-hidden">
                        {([
                          { value: 'cofre_seller' as const, label: 'Negocio', icon: Store },
                          { value: 'cofre_buyer' as const, label: 'Comprador', icon: ShoppingBag },
                          { value: 'investor' as const, label: 'Inversionista', icon: TrendingUp },
                        ]).map((role) => {
                          const Icon = role.icon;
                          return (
                            <button
                              key={role.value}
                              type="button"
                              onClick={() => setLeadRole(role.value)}
                              className={cn(
                                'flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-smooth',
                                leadRole === role.value
                                  ? 'cofre-gradient text-white'
                                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
                              )}
                            >
                              <Icon className="h-4 w-4" />
                              {role.label}
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1.5">{roleDescriptions[leadRole]}</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="leadName">Nombre completo *</Label>
                      <Input
                        id="leadName"
                        placeholder="Tu nombre"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="leadEmail">Email *</Label>
                      <Input
                        id="leadEmail"
                        type="email"
                        placeholder="tu@email.com"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="leadPhone">Teléfono (opcional)</Label>
                      <Input
                        id="leadPhone"
                        placeholder="3001234567"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="leadMessage">Mensaje (opcional)</Label>
                      <Textarea
                        id="leadMessage"
                        placeholder="Cuéntanos por qué te interesa COFRE..."
                        value={leadMessage}
                        onChange={(e) => setLeadMessage(e.target.value)}
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full cofre-gradient text-white hover:opacity-90 gap-2">
                      <Send className="h-4 w-4" />
                      {ctaType === 'activate'
                        ? 'Quiero activar COFRE en mi negocio'
                        : ctaType === 'support'
                        ? 'Apoyar piloto COFRE'
                        : `Registrarme como ${roleLabels[leadRole]}`
                      }
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 8: FAQ HONESTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <AlertCircle className="h-3 w-3 mr-1" />
              Preguntas honestas
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              FAQ honesta
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Preferimos ser transparentes desde ahora. Estas son las respuestas reales, no promesas vacías.
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="w-16 h-16 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-6 shadow-teal">
              <Shield className="h-8 w-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              ¿Listo para construir confianza?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Únete al piloto de COFRE y sé parte de la solución al problema de desconfianza en el comercio digital colombiano.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="cofre-gradient text-white hover:opacity-90 gap-2 shadow-teal"
                onClick={() => handleCTA('activate')}
              >
                <Store className="h-4 w-4" />
                Quiero activar COFRE en mi negocio
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-teal-300 dark:border-teal-700 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/30"
                onClick={() => handleCTA('support')}
              >
                <Heart className="h-4 w-4" />
                Apoyar piloto COFRE
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          BOTTOM MVP NOTICE
          ═══════════════════════════════════════════════════════ */}
      <section className="pb-10">
        <div className="container mx-auto px-4">
          <Alert className="border-amber-300 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <AlertTitle className="text-amber-800 dark:text-amber-300 font-semibold">Versión MVP</AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400">
              El flujo COFRE mostrado es una simulación funcional para validación. La activación de pagos protegidos requiere integración financiera, términos legales y operación de soporte.
            </AlertDescription>
          </Alert>
        </div>
      </section>
    </div>
  );
}
