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
   COFRE — Image paths (local generated, .jpg format)
   ═══════════════════════════════════════════════════════════ */
const IMG = {
  hero: '/cofre/hero-entrepreneur.jpg',
  buyerPhone: '/cofre/buyer-phone.jpg',
  delivery: '/cofre/delivery.jpg',
  packing: '/cofre/packing-orders.jpg',
  receiving: '/cofre/receiving-package.jpg',
  storefront: '/cofre/storefront-dusk.jpg',
  seal: '/cofre/cofre-seal.jpg',
  heroBgMarket: '/cofre/hero-bg-market.jpg',
  chatPhonePerson: '/cofre/chat-phone-person.jpg',
  empresaria: '/cofre/empresaria-emprendimiento.jpg',
  investmentNetwork: '/cofre/investment-network.jpg',
  vida: {
    comida: '/cofre/vida-comida.jpg',
    ropa: '/cofre/vida-ropa.jpg',
    salud: '/cofre/vida-salud.jpg',
    servicios: '/cofre/vida-servicios.jpg',
    tech: '/cofre/vida-tech.jpg',
    mascotas: '/cofre/vida-mascotas.jpg',
  },
};

/* ═══════════════════════════════════════════════════════════
   COFRE — SVG Pattern backgrounds
   ═══════════════════════════════════════════════════════════ */
const PATTERNS = {
  cross: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A855F7' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
  dots: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='3' cy='3' r='1.5' fill='%23A855F7' fill-opacity='0.12'/%3E%3C/svg%3E")`,
  route: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A855F7' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
  chatBubbles: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='8' y='4' width='24' height='14' rx='7' fill='%23A855F7' fill-opacity='0.08'/%3E%3Crect x='4' y='22' width='20' height='12' rx='6' fill='%239333EA' fill-opacity='0.06'/%3E%3C/svg%3E")`,
  seal: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='12' fill='none' stroke='%23A855F7' stroke-opacity='0.06' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='8' fill='none' stroke='%23E051E9' stroke-opacity='0.04' stroke-width='0.5'/%3E%3C/svg%3E")`,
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
    color: 'from-violet-600 to-violet-400',
  },
  {
    step: 4,
    title: 'Confirmación',
    subtitle: 'El comprador verifica',
    description: '¿Llegó bien? El comprador confirma y se avanza al cierre. Si no, se abre mediación.',
    icon: CheckCircle2,
    color: 'from-violet-500 to-violet-400',
  },
  {
    step: 5,
    title: 'Cierre del caso',
    subtitle: 'Todo queda registrado',
    description: 'Se simula la liberación del pago al vendedor. Ambos reciben su recibo y la transacción queda en el historial.',
    icon: Unlock,
    color: 'from-violet-500 to-violet-400',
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
    label: 'Caso cotidiano',
  },
  {
    title: 'Ropa y accesorios',
    description: 'Ese vestido que viste en historias, con COFRE tienes un registro del acuerdo y seguimiento visible.',
    icon: Shirt,
    image: IMG.vida.ropa,
    label: 'Compra local',
  },
  {
    title: 'Salud y bienestar',
    description: 'Servicios de spa, consultas, productos naturales. COFRE deja claro qué acordaste y cómo va.',
    icon: Stethoscope,
    image: IMG.vida.salud,
    label: 'Servicio personal',
  },
  {
    title: 'Servicios profesionales',
    description: 'Diseño, consultoría, clases. COFRE registra el alcance del servicio y confirma la entrega.',
    icon: Briefcase,
    image: IMG.vida.servicios,
    label: 'Servicio profesional',
  },
  {
    title: 'Tecnología',
    description: 'Celulares, accesorios, gadgets. COFRE simula la protección del pago hasta que confirmes que llegó.',
    icon: Laptop,
    image: IMG.vida.tech,
    label: 'Compra digital',
  },
  {
    title: 'Mascotas',
    description: 'Alimentos, accesorios, veterinaria. Tu mascota merece compras con seguimiento claro.',
    icon: PawPrint,
    image: IMG.vida.mascotas,
    label: 'Compra cotidiana',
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
    featured: true,
  },
  {
    business: 'Salud Total Cartagena',
    quote: '"Mis clientes pueden ver el seguimiento de su servicio. Eso genera tranquilidad."',
    steps: ['Servicio acordado', 'Seguimiento visible', 'Cierre con confirmación'],
    image: IMG.vida.salud,
    tag: 'Servicios de salud',
    featured: false,
  },
  {
    business: 'Moda Playera',
    quote: '"El registro de la entrega me protege a mí y al comprador. Ambos ganamos."',
    steps: ['Pedido acordado', 'Entrega confirmada', 'Caso cerrado con recibo'],
    image: IMG.vida.ropa,
    tag: 'Moda y accesorios',
    featured: false,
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
    color: 'violet',
    image: IMG.empresaria,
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
    color: 'fuchsia',
    image: IMG.investmentNetwork,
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
      className="border-l-3 border-teal-400 dark:border-teal-600"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 rounded-xl bg-white/80 dark:bg-[#10082E]/80 hover:bg-teal-50/50 dark:hover:bg-teal-950/20 transition-smooth"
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
    <div className="relative rounded-2xl border border-teal-200/60 dark:border-teal-700/40 bg-white/90 dark:bg-[#1A1145]/90 backdrop-blur-md shadow-premium-lg overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-teal-100 dark:border-teal-800/40 bg-teal-50/50 dark:bg-teal-950/20">
        <div className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center">
          <Shield className="h-3.5 w-3.5 text-white" />
        </div>
        <span className="text-sm font-bold text-teal-800 dark:text-teal-200">COFRE</span>
        <Badge className="ml-auto text-[10px] px-2 py-0 bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800">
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
          <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-400 animate-pulse" />
          <span className="text-sm font-medium text-fuchsia-700 dark:text-fuchsia-300">Entrega pendiente de confirmación</span>
        </div>

        {/* Steps progress */}
        <div className="space-y-2">
          {SIMULATOR_STEPS.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2.5">
              {step.status === 'done' ? (
                <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0" />
              ) : step.status === 'current' ? (
                <CircleDot className="h-4 w-4 text-fuchsia-500 shrink-0" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2 border-muted shrink-0" />
              )}
              <span className={cn(
                'text-sm',
                step.status === 'done' && 'text-muted-foreground line-through',
                step.status === 'current' && 'font-semibold text-fuchsia-700 dark:text-fuchsia-300',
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
        {/* Background: gradient + texture + image */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0B3D] via-teal-900 to-teal-800" />
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: PATTERNS.cross }} />
        {/* Transparent human image */}
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 lg:w-2/5 opacity-20 md:opacity-25">
          <Image
            src={IMG.hero}
            alt="Emprendedora colombiana usando COFRE"
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        {/* Glow effects */}
        <div className="absolute top-20 left-1/4 w-64 h-64 rounded-full bg-teal-500/10 blur-[100px]" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 rounded-full bg-fuchsia-500/8 blur-[80px]" />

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
          MENTA CLEAR BACKGROUND with chat bubble pattern
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#FDF4FF] dark:bg-[#10082E]">
        {/* Chat bubble pattern overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.chatBubbles }} />
        {/* Transparent image on right */}
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-2/5 opacity-15 mix-blend-overlay">
          <Image
            src={IMG.chatPhonePerson}
            alt="Persona usando celular con chat de compra"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
        {/* Subtle glow */}
        <div className="absolute top-10 right-1/4 w-40 h-40 rounded-full bg-teal-400/5 blur-[80px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-900/20 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800">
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
                <Card className="h-full border-teal-200/60 dark:border-teal-800/40 bg-white/80 dark:bg-[#10082E]/80 backdrop-blur-sm hover:shadow-md hover:border-teal-300 dark:hover:border-teal-700 transition-smooth">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-3">{scene.emoji}</div>
                    <h3 className="font-bold text-base mb-2">{scene.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{scene.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Manifiesto band — full-width solution */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-teal-900 via-teal-800 to-violet-900 dark:from-teal-950 dark:via-teal-900 dark:to-violet-950 shadow-xl">
              <div className="relative px-6 sm:px-10 py-8 sm:py-10">
                {/* Seal pattern overlay */}
                <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.seal }} />
                {/* Decorative corner seal */}
                <div className="absolute top-3 right-3 sm:top-5 sm:right-5 w-12 h-12 rounded-full border-2 border-fuchsia-400/30 flex items-center justify-center opacity-50">
                  <Shield className="h-5 w-5 text-fuchsia-400" />
                </div>

                <div className="grid md:grid-cols-5 gap-6 items-center relative">
                  {/* Left: text + bullets (3 cols) */}
                  <div className="md:col-span-3">
                    <div className="mb-5">
                      <div className="w-12 h-12 rounded-full cofre-gradient text-white flex items-center justify-center mb-4 shadow-teal">
                        <Shield className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">COFRE organiza el acuerdo en pasos visibles</h3>
                      <p className="text-teal-100/70 text-sm sm:text-base">
                        Para que comprador y vendedor siempre sepan qué sigue. No es magia, es un flujo piloto que registra, acompaña y deja constancia de cada compra.
                      </p>
                    </div>

                    {/* Three bullet solution icons */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-teal-500/20">
                        <div className="w-9 h-9 rounded-full bg-teal-500/30 flex items-center justify-center shrink-0">
                          <Handshake className="h-4 w-4 text-teal-200" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Acuerdo claro</p>
                          <p className="text-xs text-teal-200/60">Todo queda registrado</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-teal-500/20">
                        <div className="w-9 h-9 rounded-full bg-fuchsia-500/30 flex items-center justify-center shrink-0">
                          <Eye className="h-4 w-4 text-fuchsia-200" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Estado visible</p>
                          <p className="text-xs text-teal-200/60">Sigues cada paso</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-teal-500/20">
                        <div className="w-9 h-9 rounded-full bg-violet-500/30 flex items-center justify-center shrink-0">
                          <BadgeCheck className="h-4 w-4 text-violet-200" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">Confirmación registrada</p>
                          <p className="text-xs text-teal-200/60">Ambos reciben recibo</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Chat/acuerdo mockup (2 cols) */}
                  <div className="md:col-span-2 hidden md:block">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-teal-500/20 overflow-hidden shadow-lg">
                      {/* Chat header */}
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border-b border-teal-500/10">
                        <div className="w-6 h-6 rounded-full cofre-gradient flex items-center justify-center">
                          <Shield className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-xs font-bold text-teal-200">Acuerdo COFRE</span>
                        <Badge className="ml-auto text-[9px] px-1.5 py-0 bg-violet-500/20 text-violet-300 border-violet-500/30">Activo</Badge>
                      </div>
                      {/* Chat messages mockup */}
                      <div className="p-3 space-y-2.5">
                        {/* Seller message */}
                        <div className="flex gap-2">
                          <div className="w-6 h-6 rounded-full bg-fuchsia-500/30 flex items-center justify-center shrink-0">
                            <Store className="h-3 w-3 text-fuchsia-200" />
                          </div>
                          <div className="bg-white/10 rounded-lg rounded-tl-none px-3 py-2 max-w-[80%]">
                            <p className="text-[11px] text-teal-100/80">Almuerzo ejecutivo x5 — $85.000. Entrega hoy 12pm 🍱</p>
                          </div>
                        </div>
                        {/* Buyer message */}
                        <div className="flex gap-2 justify-end">
                          <div className="bg-teal-600/30 rounded-lg rounded-tr-none px-3 py-2 max-w-[80%]">
                            <p className="text-[11px] text-teal-100/80">Listo, pago por Nequi ✅</p>
                          </div>
                          <div className="w-6 h-6 rounded-full bg-teal-500/30 flex items-center justify-center shrink-0">
                            <User className="h-3 w-3 text-teal-200" />
                          </div>
                        </div>
                        {/* COFRE confirmation */}
                        <div className="flex gap-2">
                          <div className="w-6 h-6 rounded-full cofre-gradient flex items-center justify-center shrink-0">
                            <Shield className="h-3 w-3 text-white" />
                          </div>
                          <div className="bg-teal-800/40 rounded-lg rounded-tl-none px-3 py-2 border border-teal-500/20 max-w-[85%]">
                            <p className="text-[10px] font-bold text-fuchsia-300 mb-0.5">COFRE confirma</p>
                            <p className="text-[11px] text-teal-100/70">Acuerdo registrado. Pago simulado. Esperando entrega.</p>
                            <p className="text-[9px] text-teal-300/40 mt-1 font-mono">COFRE-CTG-2026-001</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. SIMULADOR COFRE INTERACTIVO
          DEEP OPERATION TABLE BACKGROUND
          ═══════════════════════════════════════════════════════ */}
      <section id="simulador" className="relative py-16 md:py-20 overflow-hidden bg-[#160B40] dark:bg-[#160B40]">
        {/* Route/line pattern overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.route }} />
        {/* Subtle glow */}
        <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-teal-600/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/3 w-48 h-48 rounded-full bg-fuchsia-500/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-teal-900/60 text-teal-300 border-teal-700/50">
              <Sparkles className="h-3 w-3 mr-1" />
              Simulador interactivo
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white">
              Prueba cómo funciona COFRE
            </h2>
            <p className="text-teal-100/60 max-w-2xl mx-auto">
              Simula una transacción paso a paso. No mueve dinero real, pero te muestra cómo se vería el flujo de protección.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
            {/* Left: Form — panel de operación */}
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl border border-teal-500/30 bg-[#241450]/90 backdrop-blur-md shadow-[0_0_30px_rgba(161,73,207,0.12)] overflow-hidden">
                <div className="px-5 py-4 border-b border-teal-700/30 bg-teal-900/20 flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full cofre-gradient text-white flex items-center justify-center">
                    <CreditCard className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Panel de operación COFRE</p>
                    <p className="text-[10px] text-teal-300/50">Datos de la simulación</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-teal-400" />
                    <span className="text-[10px] text-teal-400/60">ACTIVO</span>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="simBuyer" className="text-teal-100/70 text-xs font-medium">Comprador</Label>
                    <Input id="simBuyer" value={simBuyer} onChange={(e) => setSimBuyer(e.target.value)} className="bg-[#1A0F38] border-teal-700/30 text-white placeholder:text-teal-600/40 focus:border-teal-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="simSeller" className="text-teal-100/70 text-xs font-medium">Vendedor / Negocio</Label>
                    <Input id="simSeller" value={simSeller} onChange={(e) => setSimSeller(e.target.value)} className="bg-[#1A0F38] border-teal-700/30 text-white placeholder:text-teal-600/40 focus:border-teal-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="simProduct" className="text-teal-100/70 text-xs font-medium">Producto</Label>
                      <Input id="simProduct" value={simProduct} onChange={(e) => setSimProduct(e.target.value)} className="bg-[#1A0F38] border-teal-700/30 text-white placeholder:text-teal-600/40 focus:border-teal-500" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="simValue" className="text-teal-100/70 text-xs font-medium">Valor demo</Label>
                      <Input id="simValue" value={simValue} onChange={(e) => setSimValue(e.target.value)} className="bg-[#1A0F38] border-teal-700/30 text-white placeholder:text-teal-600/40 focus:border-teal-500" />
                    </div>
                  </div>

                  <Separator className="bg-teal-700/20" />

                  {/* Step control */}
                  <div>
                    <Label className="mb-2 block text-teal-100/70 text-xs font-medium">Avanzar paso del flujo</Label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0}
                        max={4}
                        value={simStep}
                        onChange={(e) => setSimStep(Number(e.target.value))}
                        className="flex-1 accent-teal-500"
                      />
                      <span className="text-sm font-bold text-teal-300 w-6 text-center">{simStep + 1}/5</span>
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
                </div>
              </div>
            </motion.div>

            {/* Right: Visual result — recibo COFRE */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="space-y-4"
            >
              {/* Transaction card with seal effect */}
              <div className="relative rounded-2xl border border-teal-500/20 bg-[#241450]/90 backdrop-blur-md shadow-[0_0_25px_rgba(161,73,207,0.10)] overflow-hidden">
                {/* Stamp/seal corner decoration */}
                <div className="absolute -top-2 -right-2 w-20 h-20 opacity-[0.06]">
                  <Image src={IMG.seal} alt="Sello COFRE" fill className="object-contain" sizes="80px" />
                </div>
                <div className="flex items-center gap-2 px-4 py-3 border-b border-teal-700/20 bg-teal-900/15">
                  <div className="w-7 h-7 rounded-full cofre-gradient flex items-center justify-center">
                    <Shield className="h-3.5 w-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-teal-200">COFRE</span>
                  <Badge className="ml-auto text-[10px] px-2 py-0 bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700/50">
                    Simulación MVP
                  </Badge>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-teal-400/50 mb-0.5">Comprador</p>
                      <p className="font-semibold text-teal-100">{simBuyer}</p>
                    </div>
                    <div>
                      <p className="text-xs text-teal-400/50 mb-0.5">Negocio</p>
                      <p className="font-semibold text-teal-100">{simSeller}</p>
                    </div>
                    <div>
                      <p className="text-xs text-teal-400/50 mb-0.5">Producto</p>
                      <p className="font-medium text-teal-200">{simProduct}</p>
                    </div>
                    <div>
                      <p className="text-xs text-teal-400/50 mb-0.5">Valor</p>
                      <p className="font-bold text-lg text-teal-300">{simValue}</p>
                    </div>
                  </div>

                  <Separator className="bg-teal-700/20" />

                  {/* Status */}
                  <div className="flex items-center gap-2">
                    {simStep < 4 ? (
                      <>
                        <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-400 animate-pulse" />
                        <span className="text-sm font-medium text-fuchsia-300">
                          {FLOW_STEPS[simStep]?.title || 'En proceso'}
                        </span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-violet-400" />
                        <span className="text-sm font-medium text-violet-300">Caso cerrado</span>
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
                          status === 'current' && 'bg-teal-800/20 border border-teal-600/30',
                          status === 'done' && 'opacity-50',
                        )}>
                          {status === 'done' ? (
                            <CheckCircle2 className="h-4 w-4 text-violet-400 shrink-0" />
                          ) : status === 'current' ? (
                            <Icon className="h-4 w-4 text-fuchsia-400 shrink-0" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border-2 border-teal-700/40 shrink-0" />
                          )}
                          <span className={cn(
                            'text-sm',
                            status === 'done' && 'text-teal-400/50 line-through',
                            status === 'current' && 'font-semibold text-fuchsia-300',
                            status === 'pending' && 'text-teal-400/30',
                          )}>
                            {step.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Code — prominent receipt */}
                  <div className="bg-teal-800/30 rounded-xl px-4 py-3 border border-teal-600/30 text-center">
                    <p className="text-[9px] text-teal-400/50 mb-1 uppercase tracking-wider">Código de seguimiento</p>
                    <p className="text-base font-mono font-bold text-teal-200 tracking-wider">
                      COFRE-{simStep >= 4 ? 'CERRADO' : 'ACTIVO'}-{Date.now().toString(36).toUpperCase().slice(-6)}
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      <div className={cn(
                        'w-2 h-2 rounded-full',
                        simStep >= 4 ? 'bg-violet-400' : 'bg-fuchsia-400 animate-pulse'
                      )} />
                      <span className={cn(
                        'text-[10px] font-medium',
                        simStep >= 4 ? 'text-violet-400' : 'text-fuchsia-400'
                      )}>
                        {simStep >= 4 ? 'Completado' : `Paso ${simStep + 1} de 5`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo receipt */}
              {simStep >= 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-violet-600/30 bg-violet-950/30 p-4"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-violet-400" />
                    <span className="font-bold text-violet-300">Recibo de simulación</span>
                  </div>
                  <p className="text-sm text-violet-300/60">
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
          MENTA/TEAL LIGHT with route/map texture
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#FAF5FF] dark:bg-[#10082E]">
        {/* Route/map texture overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.dots }} />
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-teal-400/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

          {/* Desktop: horizontal stepper with prominent route line */}
          <div className="hidden md:block max-w-5xl mx-auto">
            <div className="relative">
              {/* Prominent connection line with gradient */}
              <div className="absolute top-10 left-[10%] right-[10%] h-1 rounded-full bg-gradient-to-r from-teal-300 via-teal-400 to-violet-400 dark:from-teal-700 dark:via-teal-600 dark:to-violet-600 z-0" />
              {/* Direction arrows on the line */}
              <div className="absolute top-[37px] left-[30%] z-0">
                <ArrowRight className="h-3.5 w-3.5 text-teal-400 dark:text-teal-600" />
              </div>
              <div className="absolute top-[37px] left-[50%] z-0 -translate-x-1/2">
                <ArrowRight className="h-3.5 w-3.5 text-teal-400 dark:text-teal-600" />
              </div>
              <div className="absolute top-[37px] right-[30%] z-0">
                <ArrowRight className="h-3.5 w-3.5 text-violet-400 dark:text-violet-600" />
              </div>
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
                      <div className="bg-white dark:bg-[#2A1A5C] rounded-2xl p-4 shadow-md border border-teal-100 dark:border-teal-800/40 mb-3 w-full">
                        <div className={cn(
                          'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-teal transition-smooth',
                          `bg-gradient-to-br ${step.color} text-white`
                        )}>
                          <Icon className="h-7 w-7" />
                        </div>
                        <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 mb-0.5 block">
                          PASO {step.step}
                        </span>
                        <span className="font-bold text-sm mb-1 block">{step.title}</span>
                        <span className="text-xs text-muted-foreground leading-relaxed">{step.subtitle}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile: vertical timeline with connected card design */}
          <div className="md:hidden max-w-md mx-auto">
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
                      'w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm',
                      `bg-gradient-to-br ${step.color} text-white`
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>
                    {index < FLOW_STEPS.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-teal-400 to-teal-200 dark:from-teal-600 dark:to-teal-800 mt-2" />
                    )}
                  </div>
                  <div className="pb-6 flex-1">
                    <div className="bg-white dark:bg-[#2A1A5C] rounded-xl p-4 shadow-sm border border-teal-100 dark:border-teal-800/40">
                      <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400">PASO {step.step}</span>
                      <h3 className="font-bold text-sm">{step.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. COFRE EN LA VIDA DIARIA
          SPLIT MENTA + WARM WHITE
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-r from-[#FDF4FF] to-[#FFF4FD] dark:from-[#10082E] dark:to-[#1A0F38]">
        {/* Subtle dot pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.dots }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              COFRE te acompaña en lo que compras todos los días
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
                  <Card className="h-full overflow-hidden hover:shadow-lg transition-smooth group bg-white/90 dark:bg-[#2A1A5C]/80 backdrop-blur-sm border-white/50 dark:border-teal-800/30">
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <div className="w-9 h-9 rounded-full bg-white/90 dark:bg-black/60 flex items-center justify-center backdrop-blur-sm">
                          <Icon className="h-4 w-4 text-teal-700 dark:text-teal-300" />
                        </div>
                        <Badge className="text-[10px] bg-white/90 text-teal-800 dark:bg-black/60 dark:text-teal-200 border-0 backdrop-blur-sm">
                          {cat.label}
                        </Badge>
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
          EDITORIAL WARM
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#F5EEFF] dark:bg-[#1A0F38]">
        {/* Subtle warm dot overlay */}
        <div className="absolute inset-0 opacity-50" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='%23E051E9' fill-opacity='0.04'/%3E%3C/svg%3E")`,
        }} />
        <div className="absolute top-20 right-1/4 w-48 h-48 rounded-full bg-fuchsia-400/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-900/20 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800">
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
                className={cn(
                  hist.featured && 'md:col-span-2'
                )}
              >
                <Card className={cn(
                  'h-full overflow-hidden hover:shadow-lg transition-smooth',
                  'bg-white/90 dark:bg-[#1A0F38]/80 backdrop-blur-sm',
                  'border-fuchsia-100/60 dark:border-fuchsia-900/20',
                  'shadow-md'
                )}>
                  {hist.featured ? (
                    /* Featured: horizontal layout */
                    <div className="grid md:grid-cols-2 h-full">
                      <div className="relative h-48 md:h-full overflow-hidden">
                        <Image
                          src={hist.image}
                          alt={hist.business}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 md:bg-gradient-to-l md:from-transparent md:to-black/10" />
                        <Badge className="absolute top-3 left-3 text-[10px] bg-white/90 text-teal-800 border-0 backdrop-blur-sm">
                          {hist.tag}
                        </Badge>
                      </div>
                      <CardContent className="p-5 sm:p-6 flex flex-col justify-center">
                        <h3 className="font-bold text-xl mb-2">{hist.business}</h3>
                        <p className="text-sm italic text-muted-foreground mb-4 leading-relaxed">{hist.quote}</p>
                        <div className="space-y-2 mb-4">
                          {hist.steps.map((step) => (
                            <div key={step} className="flex items-center gap-2 text-sm">
                              <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0" />
                              <span className="text-muted-foreground">{step}</span>
                            </div>
                          ))}
                        </div>
                        <Button variant="link" className="p-0 h-auto text-teal-700 dark:text-teal-300 text-sm gap-1 w-fit">
                          Ver perfil <ArrowRight className="h-3 w-3" />
                        </Button>
                      </CardContent>
                    </div>
                  ) : (
                    /* Secondary: vertical layout */
                    <>
                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={hist.image}
                          alt={hist.business}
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
                              <CheckCircle2 className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                              <span className="text-muted-foreground">{step}</span>
                            </div>
                          ))}
                        </div>
                        <Button variant="link" className="mt-3 p-0 h-auto text-teal-700 dark:text-teal-300 text-sm gap-1">
                          Ver perfil <ArrowRight className="h-3 w-3" />
                        </Button>
                      </CardContent>
                    </>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          7. COFRE ES PARA TI — VISUAL TABS
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#FDF4FF] dark:bg-[#10082E]">
        {/* Dot + seal pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.dots }} />
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.seal }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                        : seg.color === 'violet'
                        ? 'bg-violet-600 text-white shadow-verde'
                        : 'bg-fuchsia-600 text-white shadow-oro'
                      : 'bg-white dark:bg-card border text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {seg.title.replace('Para ', '')}
                </button>
              );
            })}
          </div>

          {/* Segment content with dynamic image */}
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
                    {/* Image area — changes per tab */}
                    <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={seg.id}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.3 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={seg.image}
                            alt={seg.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </motion.div>
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
                      <Badge className="absolute top-3 left-3 text-[10px] bg-white/90 text-teal-800 border-0 backdrop-blur-sm">
                        <Icon className="h-3 w-3 mr-1" />
                        {seg.subtitle}
                      </Badge>
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center',
                          seg.color === 'teal' ? 'cofre-gradient text-white' :
                          seg.color === 'violet' ? 'bg-violet-600 text-white' : 'bg-fuchsia-600 text-white'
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
                            <CheckCircle2 className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
                            <span className="text-sm leading-relaxed">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className={cn(
                          'gap-2',
                          seg.color === 'teal' ? 'cofre-gradient text-white hover:opacity-90' :
                          seg.color === 'violet' ? 'bg-violet-600 text-white hover:bg-violet-700' :
                          'bg-fuchsia-600 text-white hover:bg-fuchsia-700'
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
          8. TRANSPARENCIA MVP — SOBRIO DARK
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#2A1A5C] dark:bg-[#10082E]">
        {/* Route pattern overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.route }} />
        {/* Subtle glow */}
        <div className="absolute top-1/4 left-1/3 w-48 h-48 rounded-full bg-teal-600/5 blur-[100px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-3 bg-fuchsia-900/40 text-fuchsia-300 border-fuchsia-700/50">
              <Info className="h-3 w-3 mr-1" />
              Transparencia MVP
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white">
              Lo que COFRE es hoy, y lo que será
            </h2>
            <p className="text-teal-100/50 max-w-2xl mx-auto">
              Preferimos ser honestos desde ahora. COFRE está en fase piloto y eso es lo que mostramos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Today — teal/green tones */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="h-full rounded-2xl border border-teal-600/30 bg-[#241450]/80 backdrop-blur-sm overflow-hidden shadow-lg">
                <div className="px-5 py-4 border-b border-teal-700/20 bg-teal-900/20 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full cofre-gradient text-white flex items-center justify-center">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Lo que COFRE es hoy</p>
                    <p className="text-[10px] text-teal-300/50">Fase piloto MVP</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-teal-400" />
                    <span className="text-[10px] text-teal-400/60">ACTIVO</span>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  {MVP_TODAY.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-800/40 flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-teal-300" />
                        </div>
                        <span className="text-sm leading-relaxed pt-1 text-teal-100/70">{item.text}</span>
                      </div>
                    );
                  })}
                  <div className="mt-4 p-3 rounded-lg bg-fuchsia-900/20 border border-fuchsia-700/30">
                    <p className="text-xs text-fuchsia-300/70 leading-relaxed">
                      <strong className="text-fuchsia-300">Importante:</strong> Esta versión simula el proceso de protección y sirve para validar confianza antes de activar integraciones financieras reales. No procesa pagos reales.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Future — fuchsia/gold tones */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="h-full rounded-2xl border border-fuchsia-600/20 bg-[#181A4A]/60 backdrop-blur-sm overflow-hidden shadow-lg">
                <div className="px-5 py-4 border-b border-fuchsia-700/15 bg-fuchsia-900/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Lo que COFRE será</p>
                    <p className="text-[10px] text-fuchsia-300/40">Versión con integraciones reales</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-fuchsia-400" />
                    <span className="text-[10px] text-fuchsia-400/60">PRÓXIMO</span>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  {MVP_FUTURE.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.text} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-fuchsia-800/30 flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-fuchsia-300" />
                        </div>
                        <span className="text-sm leading-relaxed pt-1 text-teal-100/50">{item.text}</span>
                      </div>
                    );
                  })}
                  <div className="mt-4 p-3 rounded-lg bg-teal-900/20 border border-teal-700/30">
                    <p className="text-xs text-teal-300/70 leading-relaxed">
                      <strong className="text-teal-300">Próximo paso:</strong> Validar el interés del mercado. Mientras más personas se registren, más rápido avanzaremos hacia la versión real.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          FORMULARIO DE INTERÉS — DEEP OPERATION TABLE
          ═══════════════════════════════════════════════════════ */}
      <section id="formulario-interes" className="relative py-16 md:py-20 overflow-hidden bg-[#160B40] dark:bg-[#160B40]">
        {/* Route pattern overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.route }} />
        {/* Glow around card area */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full bg-teal-600/5 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg mx-auto"
          >
            <Card className="border-teal-500/20 shadow-[0_0_40px_rgba(161,73,207,0.12)] bg-white dark:bg-[#2A1A5C]/90">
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
                    <div className="w-16 h-16 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="h-8 w-8 text-violet-600 dark:text-violet-400" />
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
          9. FAQ HONESTA — SOFT MENTA
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-[#FDF4FF] dark:bg-[#10082E]">
        {/* Dot + seal pattern */}
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.dots }} />
        <div className="absolute inset-0" style={{ backgroundImage: PATTERNS.seal }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          10. CTA FINAL — DARK EMOTIONAL
          ═══════════════════════════════════════════════════════ */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A0B3D] via-teal-900 to-teal-800" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: PATTERNS.cross }} />
        <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-15">
          <Image
            src={IMG.storefront}
            alt="Negocio local colombiano al anochecer"
            fill
            className="object-cover object-right"
            sizes="50vw"
          />
        </div>
        {/* Warm glow */}
        <div className="absolute top-1/3 left-1/3 w-48 h-48 rounded-full bg-fuchsia-500/5 blur-[100px]" />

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
              Haz parte del piloto COFRE. Sé de los primeros en construir un comercio social más transparente para Colombia.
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
