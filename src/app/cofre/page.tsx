'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Shield, ShieldCheck, Lock, AlertTriangle, AlertCircle,
  Handshake, CreditCard, PackageCheck, CheckCircle2, Unlock,
  MessageSquareWarning, ChevronDown, ChevronRight, ArrowRight,
  User, ShoppingBag, Store, TrendingUp, Coins, Eye, Send,
  FileText, Clock, Heart, Scale, Users, Zap,
  BadgeCheck, Globe, Smartphone, Banknote, Info,
  MapPin, MessageCircle, Truck, Utensils, Shirt, Stethoscope,
  Briefcase, Laptop, PawPrint, Sparkles, CheckCheck, Timer,
  Fingerprint, ArrowDownRight, CircleDot
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

/* ═══════════════════════════════════════════════════════════
   COFRE — Image paths (local generated)
   ═══════════════════════════════════════════════════════════ */
const IMG = {
  hero: '/cofre/hero-entrepreneur.png',
  heroBg: '/cofre/hero-bg-market.png',
  buyerPhone: '/cofre/buyer-phone.png',
  delivery: '/cofre/delivery.png',
  packing: '/cofre/packing-orders.png',
  receiving: '/cofre/receiving-package.png',
  storefront: '/cofre/storefront-dusk.png',
  seal: '/cofre/cofre-seal.png',
  vida: {
    comida: '/cofre/vida-comida.png',
    ropa: '/cofre/vida-ropa.png',
    salud: '/cofre/vida-salud.png',
    servicios: '/cofre/vida-servicios.png',
    tech: '/cofre/vida-tech.png',
    mascotas: '/cofre/vida-mascotas.png',
  },
};

/* ═══════════════════════════════════════════════════════════
   COFRE — Flow 5 Steps Data
   ═══════════════════════════════════════════════════════════ */
const FLOW_STEPS = [
  {
    step: 1,
    title: 'Acuerdo',
    subtitle: 'Comprador y vendedor definen todo',
    description: 'Producto, precio y condiciones quedan registrados. Nada se pierde en un chat.',
    icon: Handshake,
    color: 'from-teal-600 to-teal-500',
  },
  {
    step: 2,
    title: 'Simulación de pago',
    subtitle: 'El pago se representa como protegido',
    description: 'COFRE simula que el pago queda resguardado hasta confirmar la entrega. En la versión real, los fondos estarían retenidos.',
    icon: CreditCard,
    color: 'from-teal-700 to-teal-500',
  },
  {
    step: 3,
    title: 'Entrega',
    subtitle: 'El vendedor envía o entrega',
    description: 'El vendedor registra la entrega con fecha y evidencia. Ambos pueden hacer seguimiento.',
    icon: PackageCheck,
    color: 'from-emerald-600 to-emerald-400',
  },
  {
    step: 4,
    title: 'Confirmación',
    subtitle: 'El comprador verifica',
    description: '¿Llegó bien? El comprador confirma y se avanza al cierre. Si no, se abre mediación.',
    icon: CheckCircle2,
    color: 'from-emerald-500 to-green-400',
  },
  {
    step: 5,
    title: 'Cierre del caso',
    subtitle: 'Todo queda registrado',
    description: 'Se simula la liberación del pago al vendedor. Ambos reciben su recibo y la transacción queda en el historial.',
    icon: Unlock,
    color: 'from-green-500 to-green-400',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — "Comprar a ciegas" scenes
   ═══════════════════════════════════════════════════════════ */
const BLIND_SCENES = [
  {
    emoji: '😵',
    title: 'Pagué y no me respondieron',
    description: 'Transferiste por Nequi y el vendedor desapareció del chat.',
  },
  {
    emoji: '🤔',
    title: 'No sé si el negocio es real',
    description: 'Viste una publicación en Instagram pero no hay forma de verificar quién está al otro lado.',
  },
  {
    emoji: '📱',
    title: 'El acuerdo se perdió en WhatsApp',
    description: 'Los mensajes se borraron, no hay registro de lo acordado y nadie se hace responsable.',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Vida Diaria categories
   ═══════════════════════════════════════════════════════════ */
const VIDA_CATEGORIES = [
  {
    title: 'Comida a domicilio',
    description: 'Pediste almuerzo, ya pagaste, pero ¿llega? COFRE organiza el acuerdo para que sepas qué sigue.',
    icon: Utensils,
    image: IMG.vida.comida,
  },
  {
    title: 'Ropa y accesorios',
    description: 'Ese vestido que viste en historias, con COFRE tienes un registro del acuerdo y seguimiento visible.',
    icon: Shirt,
    image: IMG.vida.ropa,
  },
  {
    title: 'Salud y bienestar',
    description: 'Servicios de spa, consultas, productos naturales. COFRE deja claro qué acordaste y cómo va.',
    icon: Stethoscope,
    image: IMG.vida.salud,
  },
  {
    title: 'Servicios profesionales',
    description: 'Diseño, consultoría, clases. COFRE registra el alcance del servicio y confirma la entrega.',
    icon: Briefcase,
    image: IMG.vida.servicios,
  },
  {
    title: 'Tecnología',
    description: 'Celulares, accesorios, gadgets. COFRE simula la protección del pago hasta que confirmes que llegó.',
    icon: Laptop,
    image: IMG.vida.tech,
  },
  {
    title: 'Mascotas',
    description: 'Alimentos, accesorios, veterinaria. Tu mascota merece compras con seguimiento claro.',
    icon: PawPrint,
    image: IMG.vida.mascotas,
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Historias
   ═══════════════════════════════════════════════════════════ */
const HISTORIAS = [
  {
    business: 'Sabor Cartagena',
    quote: '"Antes los pedidos se perdían en WhatsApp. Ahora cada acuerdo tiene pasos claros."',
    steps: ['Acuerdo registrado', 'Entrega marcada', 'Confirmación del cliente'],
    image: IMG.vida.comida,
    tag: 'Comida a domicilio',
  },
  {
    business: 'Salud Total Cartagena',
    quote: '"Mis clientes pueden ver el seguimiento de su servicio. Eso genera tranquilidad."',
    steps: ['Servicio acordado', 'Seguimiento visible', 'Cierre con confirmación'],
    image: IMG.vida.salud,
    tag: 'Servicios de salud',
  },
  {
    business: 'Moda Playera',
    quote: '"El registro de la entrega me protege a mí y al comprador. Ambos ganamos."',
    steps: ['Pedido acordado', 'Entrega confirmada', 'Caso cerrado con recibo'],
    image: IMG.vida.ropa,
    tag: 'Moda y accesorios',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Segment benefits (compact)
   ═══════════════════════════════════════════════════════════ */
const SEGMENTS = [
  {
    id: 'comprador',
    icon: ShoppingBag,
    title: 'Para compradores',
    subtitle: 'Claridad y seguimiento',
    benefits: [
      'Ves cada paso de tu compra en un solo lugar',
      'El acuerdo queda registrado, no se pierde en un chat',
      'Si algo no coincide, puedes abrir una disputa en el flujo piloto',
    ],
    cta: 'Soy comprador',
    color: 'teal',
    image: IMG.buyerPhone,
  },
  {
    id: 'vendedor',
    icon: Store,
    title: 'Para vendedores',
    subtitle: 'Confianza y reputación',
    benefits: [
      'Cada transacción exitosa mejora tu Trust Score',
      'El sello COFRE Activo en tu perfil genera confianza',
      'El registro protege contra reclamos injustos',
    ],
    cta: 'Soy vendedor',
    color: 'emerald',
    image: IMG.packing,
  },
  {
    id: 'inversionista',
    icon: TrendingUp,
    title: 'Para inversionistas',
    subtitle: 'Infraestructura de confianza',
    benefits: [
      'El comercio digital en Colombia crece +30% anual',
      'Modelo escalable a toda Latinoamérica',
      'Comisión por transacción + suscripción premium',
    ],
    cta: 'Soy inversionista',
    color: 'amber',
    image: IMG.storefront,
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — MVP Transparency Data
   ═══════════════════════════════════════════════════════════ */
const MVP_TODAY = [
  { icon: Fingerprint, text: 'Simulación funcional del flujo de protección' },
  { icon: Users, text: 'Captura de interés de compradores y vendedores' },
  { icon: CheckCheck, text: 'Validación de la experiencia de usuario' },
  { icon: BadgeCheck, text: 'Reputación y Trust Score en perfiles' },
];

const MVP_FUTURE = [
  { icon: CreditCard, text: 'Integraciones financieras reales (Nequi, Daviplata, PSE)' },
  { icon: MessageCircle, text: 'Soporte y mediación con equipo dedicado' },
  { icon: FileText, text: 'Términos legales y condiciones de servicio' },
  { icon: Zap, text: 'Automatización de liberación y reembolso' },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — FAQ Data (compact, honest)
   ═══════════════════════════════════════════════════════════ */
const FAQ_ITEMS = [
  {
    question: '¿COFRE ya procesa pagos reales?',
    answer: 'No. Esta versión MVP simula el flujo completo de una transacción protegida para validar el modelo, la experiencia y el interés del mercado. La activación de pagos reales requiere integración financiera, términos legales y operación de soporte.',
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
    question: '¿COFRE es solo para SOCIAL FINDER?',
    answer: 'COFRE nace dentro de SOCIAL FINDER como capa de confianza, pero está diseñado para poder operar como herramienta independiente en el futuro.',
  },
  {
    question: '¿Cómo funciona la simulación?',
    answer: 'La simulación te permite recorrer paso a paso cómo funcionará una transacción protegida con COFRE. Es funcional e interactiva, pero no mueve dinero real.',
  },
  {
    question: '¿Por qué registrar mi interés ahora?',
    answer: 'Nos ayuda a medir la demanda real y priorizar el desarrollo. Los primeros registrados tendrán acceso anticipado, condiciones preferenciales y la oportunidad de dar feedback.',
  },
];

/* ═══════════════════════════════════════════════════════════
   COFRE — Simulator demo data
   ═══════════════════════════════════════════════════════════ */
const SIMULATOR_DEFAULTS = {
  buyer: 'Laura Martínez',
  seller: 'Sabor Cartagena',
  product: 'Almuerzo ejecutivo x5',
  value: '$85.000',
  method: 'Nequi',
};

const SIMULATOR_STEPS = [
  { label: 'Acuerdo', status: 'done' as const },
  { label: 'Pago simulado', status: 'done' as const },
  { label: 'Entrega', status: 'current' as const },
  { label: 'Confirmación', status: 'pending' as const },
  { label: 'Cierre', status: 'pending' as const },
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
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 rounded-xl border bg-card hover:bg-accent/5 transition-smooth"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0 mt-0.5">
            <span className="text-xs font-bold text-teal-700 dark:text-teal-300">{index + 1}</span>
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
            <div className="px-4 sm:px-5 pb-4 pl-13 sm:pl-14">
              <Separator className="mb-3" />
              <p className="text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   COFRE — Simulator Card Component
   ═══════════════════════════════════════════════════════════ */
function SimulatorCard() {
  return (
    <div className="relative rounded-2xl border border-teal-200/60 dark:border-teal-700/40 bg-white/90 dark:bg-[#0f1d2e]/90 backdrop-blur-md shadow-premium-lg overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-teal-100 dark:border-teal-800/40 bg-teal-50/50 dark:bg-teal-950/20">
        <div className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center">
          <Shield className="h-3.5 w-3.5 text-white" />
        </div>
        <span className="text-sm font-bold text-teal-800 dark:text-teal-200">COFRE</span>
        <Badge className="ml-auto text-[10px] px-2 py-0 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800">
          Simulación MVP
        </Badge>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Transaction info */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Compradora</p>
            <p className="font-semibold text-teal-800 dark:text-teal-200">{SIMULATOR_DEFAULTS.buyer}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Negocio</p>
            <p className="font-semibold text-teal-800 dark:text-teal-200">{SIMULATOR_DEFAULTS.seller}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Producto</p>
            <p className="font-medium">{SIMULATOR_DEFAULTS.product}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-0.5">Valor demo</p>
            <p className="font-bold text-lg text-teal-700 dark:text-teal-300">{SIMULATOR_DEFAULTS.value}</p>
          </div>
        </div>

        <Separator />

        {/* Status */}
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-sm font-medium text-amber-700 dark:text-amber-300">Entrega pendiente de confirmación</span>
        </div>

        {/* Steps progress */}
        <div className="space-y-2">
          {SIMULATOR_STEPS.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2.5">
              {step.status === 'done' ? (
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
              ) : step.status === 'current' ? (
                <CircleDot className="h-4 w-4 text-amber-500 shrink-0" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2 border-muted shrink-0" />
              )}
              <span className={cn(
                'text-sm',
                step.status === 'done' && 'text-muted-foreground line-through',
                step.status === 'current' && 'font-semibold text-amber-700 dark:text-amber-300',
                step.status === 'pending' && 'text-muted-foreground',
              )}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Code */}
        <div className="bg-teal-50/80 dark:bg-teal-950/30 rounded-lg px-3 py-2 text-xs font-mono text-teal-700 dark:text-teal-300 border border-teal-100 dark:border-teal-800/40">
          COFRE-CTG-2026-001
        </div>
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

  // Simulator state
  const [simBuyer, setSimBuyer] = useState(SIMULATOR_DEFAULTS.buyer);
  const [simSeller, setSimSeller] = useState(SIMULATOR_DEFAULTS.seller);
  const [simProduct, setSimProduct] = useState(SIMULATOR_DEFAULTS.product);
  const [simValue, setSimValue] = useState(SIMULATOR_DEFAULTS.value);
  const [simStep, setSimStep] = useState(2); // 0-indexed, starts at "Entrega"
  const [simSaved, setSimSaved] = useState(false);

  // Active segment tab
  const [activeSegment, setActiveSegment] = useState<string>('comprador');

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
    toast.success('¡Gracias por tu interés! Tu lead se guardó en el panel admin demo.');
  };

  const handleSimSave = () => {
    const simData = {
      buyer: simBuyer,
      seller: simSeller,
      product: simProduct,
      value: simValue,
      currentStep: simStep,
      code: `COFRE-${Date.now().toString(36).toUpperCase()}`,
      savedAt: new Date().toISOString(),
    };
    // Save to localStorage
    const saved = JSON.parse(localStorage.getItem('cofre_simulations') || '[]');
    saved.push(simData);
    localStorage.setItem('cofre_simulations', JSON.stringify(saved));
    setSimSaved(true);
    toast.success('¡Simulación guardada localmente!');
    setTimeout(() => setSimSaved(false), 3000);
  };

  const roleLabels = {
    cofre_buyer: 'Comprador',
    cofre_seller: 'Vendedor / Negocio',
    investor: 'Inversionista',
  };

  const roleDescriptions = {
    cofre_buyer: 'Quiero usar COFRE para mis compras',
    cofre_seller: 'Quiero ofrecer COFRE en mi negocio',
    investor: 'Quiero apoyar el desarrollo de COFRE',
  };

  const getSimStepStatus = (index: number): 'done' | 'current' | 'pending' => {
    if (index < simStep) return 'done';
    if (index === simStep) return 'current';
    return 'pending';
  };

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════
          1. HERO EMOCIONAL
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden">
        {/* Background: gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-teal-900 to-teal-800" />
        {/* Decorative transparent marketplace background image */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <Image
            src={IMG.heroBg}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
        {/* Subtle cross texture overlay */}
        <div className="absolute inset-0 opacity-[0.05]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        {/* Transparent entrepreneur image (right side) */}
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 lg:w-2/5 opacity-15 md:opacity-20">
          <Image
            src={IMG.hero}
            alt=""
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        {/* Glow effects */}
        <div className="absolute top-20 left-1/4 w-64 h-64 rounded-full bg-teal-500/10 blur-[100px]" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 rounded-full bg-amber-500/8 blur-[80px]" />
        {/* Gradient fade at bottom for seamless transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-[#0B1120] to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="mb-5 bg-teal-500/20 text-teal-200 border-teal-500/30 backdrop-blur-sm"
              >
                <Shield className="h-3 w-3 mr-1" />
                COFRE by SOCIAL FINDER
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight text-white">
                COFRE:{' '}
                <span className="gradient-text-cofre">confianza</span> para comprarle a negocios reales en redes.
              </h1>

              <p className="text-base sm:text-lg text-teal-100/80 mb-8 leading-relaxed max-w-xl">
                Un flujo piloto de SOCIAL FINDER para que compradores y vendedores tengan acuerdos claros, seguimiento visible y más confianza antes de cerrar una compra.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="cofre-gradient text-white hover:opacity-90 gap-2 shadow-teal"
                  onClick={() => {
                    document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Probar simulación COFRE
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 border-teal-400/40 text-teal-100 hover:bg-teal-800/30 hover:text-white bg-transparent"
                  onClick={() => {
                    document.getElementById('formulario-interes')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Heart className="h-4 w-4" />
                  Registrar interés
                </Button>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap gap-5 mt-8 text-sm text-teal-200/70">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal-400" />
                  <span>Flujo piloto</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-teal-400" />
                  <span>Datos seguros</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-teal-400" />
                  <span>Validación MVP</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Simulator visual card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <SimulatorCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. "COMPRAR POR REDES NO DEBERÍA SENTIRSE A CIEGAS"
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 border-amber-200 dark:border-amber-800">
              <AlertTriangle className="h-3 w-3 mr-1" />
              La realidad de comprar por redes
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Comprar por redes no debería sentirse a ciegas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Miles de colombianos viven estas situaciones todos los días. No es falta de cuidado, es falta de herramientas.
            </p>
          </motion.div>

          {/* Three scenes */}
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-12">
            {BLIND_SCENES.map((scene, index) => (
              <motion.div
                key={scene.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.4 }}
              >
                <Card className="h-full border-amber-100 dark:border-amber-900/30 hover:shadow-md transition-smooth">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-3">{scene.emoji}</div>
                    <h3 className="font-bold text-base mb-2">{scene.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{scene.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Solution */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-br from-teal-50/80 to-emerald-50/50 dark:from-teal-950/30 dark:to-emerald-950/20">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className="w-12 h-12 rounded-full cofre-gradient text-white flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">COFRE organiza el acuerdo en pasos visibles</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Para que comprador y vendedor siempre sepan qué sigue. No es magia, es un flujo piloto que registra, acompana y deja constancia de cada compra.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. SIMULADOR COFRE INTERACTIVO
          ═══════════════════════════════════════════════════════ */}
      <section id="simulador" className="py-16 md:py-20 bg-muted/30 dark:bg-[#0d1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Simulador interactivo
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Prueba cómo funciona COFRE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simula una transacción paso a paso. No mueve dinero real, pero te muestra cómo se vería el flujo de protección.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-teal-200 dark:border-teal-800 shadow-premium">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full cofre-gradient text-white flex items-center justify-center">
                      <CreditCard className="h-3.5 w-3.5" />
                    </div>
                    Datos de la simulación
                  </CardTitle>
                  <CardDescription>Modifica los campos y avanza los pasos para ver cómo cambia el flujo.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="simBuyer">Comprador</Label>
                    <Input id="simBuyer" value={simBuyer} onChange={(e) => setSimBuyer(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="simSeller">Vendedor / Negocio</Label>
                    <Input id="simSeller" value={simSeller} onChange={(e) => setSimSeller(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="simProduct">Producto</Label>
                      <Input id="simProduct" value={simProduct} onChange={(e) => setSimProduct(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="simValue">Valor demo</Label>
                      <Input id="simValue" value={simValue} onChange={(e) => setSimValue(e.target.value)} />
                    </div>
                  </div>

                  <Separator />

                  {/* Step control */}
                  <div>
                    <Label className="mb-2 block">Avanzar paso del flujo</Label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0}
                        max={4}
                        value={simStep}
                        onChange={(e) => setSimStep(Number(e.target.value))}
                        className="flex-1 accent-teal-600"
                      />
                      <span className="text-sm font-bold text-teal-700 dark:text-teal-300 w-6 text-center">{simStep + 1}/5</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      className="flex-1 cofre-gradient text-white hover:opacity-90 gap-2"
                      onClick={handleSimSave}
                    >
                      <FileText className="h-4 w-4" />
                      {simSaved ? '¡Guardado!' : 'Guardar simulación'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right: Visual result */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-4"
            >
              {/* Transaction card */}
              <div className="rounded-2xl border border-teal-200/60 dark:border-teal-700/40 bg-white dark:bg-[#0f1d2e] shadow-premium overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-teal-100 dark:border-teal-800/40 bg-teal-50/50 dark:bg-teal-950/20">
                  <div className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center">
                    <Shield className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-teal-800 dark:text-teal-200">COFRE</span>
                  <Badge className="ml-auto text-[10px] px-2 py-0 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border-amber-200 dark:border-amber-800">
                    Simulación MVP
                  </Badge>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Comprador</p>
                      <p className="font-semibold text-teal-800 dark:text-teal-200">{simBuyer}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Negocio</p>
                      <p className="font-semibold text-teal-800 dark:text-teal-200">{simSeller}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Producto</p>
                      <p className="font-medium">{simProduct}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Valor</p>
                      <p className="font-bold text-lg text-teal-700 dark:text-teal-300">{simValue}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Status */}
                  <div className="flex items-center gap-2">
                    {simStep < 4 ? (
                      <>
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
                          {FLOW_STEPS[simStep]?.title || 'En proceso'}
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span className="text-sm font-medium text-green-700 dark:text-green-300">Caso cerrado</span>
                      </>
                    )}
                  </div>

                  {/* Steps */}
                  <div className="space-y-2">
                    {FLOW_STEPS.map((step, i) => {
                      const status = getSimStepStatus(i);
                      const Icon = step.icon;
                      return (
                        <div key={step.step} className={cn(
                          'flex items-center gap-2.5 p-2 rounded-lg transition-smooth',
                          status === 'current' && 'bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800',
                          status === 'done' && 'opacity-70',
                        )}>
                          {status === 'done' ? (
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                          ) : status === 'current' ? (
                            <Icon className="h-4 w-4 text-amber-500 shrink-0" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border-2 border-muted shrink-0" />
                          )}
                          <span className={cn(
                            'text-sm',
                            status === 'done' && 'text-muted-foreground line-through',
                            status === 'current' && 'font-semibold text-amber-700 dark:text-amber-300',
                            status === 'pending' && 'text-muted-foreground',
                          )}>
                            {step.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Code */}
                  <div className="bg-teal-50/80 dark:bg-teal-950/30 rounded-lg px-3 py-2 text-xs font-mono text-teal-700 dark:text-teal-300 border border-teal-100 dark:border-teal-800/40">
                    COFRE-{simStep >= 4 ? 'CERRADO' : 'ACTIVO'}-{Date.now().toString(36).toUpperCase().slice(-6)}
                  </div>
                </div>
              </div>

              {/* Demo receipt */}
              {simStep >= 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/20 p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="font-bold text-green-700 dark:text-green-300">Recibo de simulación</span>
                  </div>
                  <p className="text-sm text-green-700/70 dark:text-green-300/70">
                    Esta transacción simulada se completó exitosamente. En la versión real, el pago sería liberado al vendedor y ambos recibirían un comprobante.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. FLUJO EN 5 PASOS
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <Timer className="h-3 w-3 mr-1" />
              Confianza en 5 pasos
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Así funciona el flujo COFRE
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Un proceso claro que registra cada paso. Sin sorpresas, sin acuerdos perdidos.
            </p>
          </motion.div>

          {/* Desktop: horizontal stepper */}
          <div className="hidden md:block max-w-5xl mx-auto">
            <div className="relative">
              {/* Connection line */}
              <div className="absolute top-10 left-[10%] right-[10%] h-0.5 bg-teal-200 dark:bg-teal-800 z-0" />
              <div className="flex justify-between relative z-10">
                {FLOW_STEPS.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      className="flex flex-col items-center text-center"
                      style={{ width: '20%' }}
                    >
                      <div className={cn(
                        'w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-teal transition-smooth',
                        `bg-gradient-to-br ${step.color} text-white`
                      )}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 mb-0.5">
                        PASO {step.step}
                      </span>
                      <span className="font-bold text-sm mb-1">{step.title}</span>
                      <span className="text-xs text-muted-foreground leading-relaxed px-1">{step.subtitle}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile: vertical timeline */}
          <div className="md:hidden space-y-4 max-w-md mx-auto">
            {FLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.3 }}
                  className="flex gap-3"
                >
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
                      `bg-gradient-to-br ${step.color} text-white`
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    {index < FLOW_STEPS.length - 1 && (
                      <div className="w-0.5 flex-1 bg-teal-200 dark:bg-teal-800 mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400">PASO {step.step}</span>
                    <h3 className="font-bold text-sm">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. COFRE EN LA VIDA DIARIA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30 dark:bg-[#0d1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300 border-teal-200 dark:border-teal-800">
              <MapPin className="h-3 w-3 mr-1" />
              En la vida diaria
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              COFRE te acompana en lo que compras todos los días
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Desde el almuerzo hasta la consulta del médico. Donde hay un acuerdo de compra, COFRE puede ayudarte a que sea más claro.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {VIDA_CATEGORIES.map((cat, index) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-md transition-smooth group">
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={cat.image}
                        alt=""
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <div className="w-9 h-9 rounded-full bg-white/90 dark:bg-black/60 flex items-center justify-center backdrop-blur-sm">
                          <Icon className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-sm mb-1.5">{cat.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{cat.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. HISTORIAS COFRE
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
              <MessageCircle className="h-3 w-3 mr-1" />
              Historias COFRE
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Negocios reales, confianza real
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Estos son casos de cómo COFRE ayudaría a negocios colombianos a tener acuerdos más claros.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {HISTORIAS.map((hist, index) => (
              <motion.div
                key={hist.business}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <Card className="h-full overflow-hidden hover:shadow-md transition-smooth">
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={hist.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-3 left-3 text-[10px] bg-white/90 text-teal-800 border-0 backdrop-blur-sm">
                      {hist.tag}
                    </Badge>
                    <h3 className="absolute bottom-3 left-3 text-white font-bold text-lg">{hist.business}</h3>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm italic text-muted-foreground mb-3 leading-relaxed">{hist.quote}</p>
                    <div className="space-y-1.5">
                      {hist.steps.map((step) => (
                        <div key={step} className="flex items-center gap-2 text-xs">
                          <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                          <span className="text-muted-foreground">{step}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="link" className="mt-3 p-0 h-auto text-teal-700 dark:text-teal-300 text-sm gap-1">
                      Ver perfil <ArrowRight className="h-3 w-3" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. PARA COMPRADOR / VENDEDOR / INVERSIONISTA
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-muted/30 dark:bg-[#0d1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              COFRE es para ti
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sea cual sea tu rol, COFRE ayuda a que el comercio social sea más claro y confiable.
            </p>
          </motion.div>

          {/* Segment tabs */}
          <div className="flex justify-center gap-2 mb-8">
            {SEGMENTS.map((seg) => {
              const Icon = seg.icon;
              return (
                <button
                  key={seg.id}
                  onClick={() => setActiveSegment(seg.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-smooth',
                    activeSegment === seg.id
                      ? seg.color === 'teal'
                        ? 'cofre-gradient text-white shadow-teal'
                        : seg.color === 'emerald'
                        ? 'bg-emerald-600 text-white shadow-verde'
                        : 'bg-amber-600 text-white shadow-oro'
                      : 'bg-white dark:bg-card border text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {seg.title.replace('Para ', '')}
                </button>
              );
            })}
          </div>

          {/* Segment content */}
          <AnimatePresence mode="wait">
            {SEGMENTS.filter(s => s.id === activeSegment).map((seg) => {
              const Icon = seg.icon;
              return (
                <motion.div
                  key={seg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-4xl mx-auto"
                >
                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    {/* Image */}
                    <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden">
                      <Image
                        src={seg.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center',
                          seg.color === 'teal' ? 'cofre-gradient text-white' :
                          seg.color === 'emerald' ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                        )}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{seg.title}</h3>
                          <p className="text-sm text-muted-foreground">{seg.subtitle}</p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        {seg.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-start gap-2.5">
                            <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                            <span className="text-sm leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className={cn(
                          'gap-2',
                          seg.color === 'teal' ? 'cofre-gradient text-white hover:opacity-90' :
                          seg.color === 'emerald' ? 'bg-emerald-600 text-white hover:bg-emerald-700' :
                          'bg-amber-600 text-white hover:bg-amber-700'
                        )}
                        onClick={() => {
                          setLeadRole(
                            seg.id === 'comprador' ? 'cofre_buyer' :
                            seg.id === 'vendedor' ? 'cofre_seller' : 'investor'
                          );
                          document.getElementById('formulario-interes')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {seg.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          8. TRANSPARENCIA MVP
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 border-amber-200 dark:border-amber-800">
              <Info className="h-3 w-3 mr-1" />
              Transparencia MVP
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Lo que COFRE es hoy, y lo que será
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Preferimos ser honestos desde ahora. COFRE está en fase piloto y eso es lo que mostramos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Today */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Card className="h-full border-teal-200 dark:border-teal-800">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full cofre-gradient text-white flex items-center justify-center">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Lo que COFRE es hoy</CardTitle>
                      <CardDescription>Fase piloto MVP</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {MVP_TODAY.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                        </div>
                        <span className="text-sm leading-relaxed pt-1">{item.text}</span>
                      </div>
                    );
                  })}
                  <div className="mt-4 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
                    <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                      <strong>Importante:</strong> Esta versión simula el proceso de protección y sirve para validar confianza antes de activar integraciones financieras reales. No procesa pagos reales.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Future */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <Card className="h-full border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50/50 to-orange-50/30 dark:from-amber-950/10 dark:to-orange-950/10">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full gold-gradient text-white flex items-center justify-center">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Lo que COFRE será</CardTitle>
                      <CardDescription>Versión con integraciones reales</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {MVP_FUTURE.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                        </div>
                        <span className="text-sm leading-relaxed pt-1 text-muted-foreground">{item.text}</span>
                      </div>
                    );
                  })}
                  <div className="mt-4 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-800">
                    <p className="text-xs text-teal-700 dark:text-teal-300 leading-relaxed">
                      <strong>Próximo paso:</strong> Validar el interés del mercado. Mientras más personas se registren, más rápido avanzaremos hacia la versión real.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FORMULARIO DE INTERÉS
          ═══════════════════════════════════════════════════════ */}
      <section id="formulario-interes" className="py-16 md:py-20 bg-muted/30 dark:bg-[#0d1525]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  {leadSubmitted ? '¡Gracias por tu interés!' : 'Registra tu interés en COFRE'}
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
                      Registrarme como {roleLabels[leadRole]}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          9. FAQ HONESTA (COMPACTA)
          ═══════════════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-white dark:bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          <div className="max-w-3xl mx-auto space-y-2">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FINAL CTA
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1120] via-teal-900 to-teal-800" />
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2314b8a6' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-15">
          <Image src={IMG.storefront} alt="" fill className="object-cover object-right" sizes="50vw" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white">
              ¿Listo para comprar con más claridad?
            </h2>
            <p className="text-teal-100/70 mb-8 max-w-xl mx-auto">
              Únete al piloto de COFRE y sé parte de la solución para que el comercio social colombiano sea más transparente.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Button
                size="lg"
                className="cofre-gradient text-white hover:opacity-90 gap-2 shadow-teal"
                onClick={() => {
                  document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Sparkles className="h-4 w-4" />
                Probar simulación COFRE
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 border-teal-400/40 text-teal-100 hover:bg-teal-800/30 hover:text-white bg-transparent"
                onClick={() => {
                  document.getElementById('formulario-interes')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Heart className="h-4 w-4" />
                Registrar interés
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
