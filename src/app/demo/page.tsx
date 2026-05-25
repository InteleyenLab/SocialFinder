'use client';

import { useState, useEffect, Suspense, useCallback, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ExternalLink,
  CheckCircle2,
  Shield,
  Search,
  Store,
  LayoutDashboard,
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
  ArrowRight,
  Home,
  LogIn,
  Award,
  GraduationCap,
  Trophy,
  Route,
  ChevronDown,
  Clock,
  MessageSquare,
  MousePointerClick,
  Sparkles,
  Ban,
  ArrowRightLeft,
  ListChecks,
  Users,
  Target,
  Megaphone,
  X,
  Play,
  Briefcase,
  Building2,
  Code2,
  Timer,
  Info,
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Progress } from '@/components/ui/progress';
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
  { path: '/explorar', purpose: 'Explorar negocios', icon: Search, status: 'ok' as const },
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
    route: '/explorar?ciudad=Cartagena',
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

// ── 15-min demo script data ──

interface ScriptStep {
  step: number;
  title: string;
  time: string;
  route: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
  say: string[];
  click: string[];
  highlight: string[];
  avoid: string[];
  transition: string;
}

const scriptSteps: ScriptStep[] = [
  {
    step: 1,
    title: 'Home — Planteamiento del problema',
    time: '0:00 - 1:30',
    route: '/',
    accent: 'blue',
    icon: Home,
    say: [
      '"Imaginen que necesitan comprar algo por redes sociales en Cartagena. ¿Cómo saben si el vendedor es confiable? Hoy no hay forma de saberlo."',
      '"Millones de negocios informales en LATAM venden por WhatsApp e Instagram, pero no existe un directorio confiable ni un sistema de confianza."',
      '"SOCIAL FINDER nació para resolver exactamente eso: organizar la economía social y darle confianza al comprador."',
    ],
    click: [
      'Abrir la página principal (/)',
      'Scroll lento por el hero para mostrar el mensaje principal',
      'Señalar el CTA "Explorar negocios"',
    ],
    highlight: [
      'El problema central: falta de confianza en compras por redes sociales',
      'La propuesta de valor: directorio + sistema de confianza',
      'El CTA invita a explorar, no a registrarse — primer contacto sin fricción',
    ],
    avoid: [
      'No mencionar números exactos de usuarios',
      'No hablar de la competencia todavía',
      'No entrar en detalles técnicos de cómo funciona el Trust Score',
    ],
    transition: '"Y esto no es solo teoría — veamos cómo funciona en la práctica."',
  },
  {
    step: 2,
    title: 'Buscar — Búsqueda y filtros',
    time: '1:30 - 3:30',
    route: '/explorar?ciudad=Cartagena',
    accent: 'violet',
    icon: Search,
    say: [
      '"Vamos a buscar negocios de moda en Cartagena."',
      '"Observen los filtros: por ciudad, por categoría, por nivel de confianza."',
      '"Cada negocio tiene un Trust Score — un indicador de confianza calculado automáticamente. No es manual, es algorítmico."',
      '"Verán que algunos negocios tienen COFRE activo — eso significa que sus transacciones están protegidas."',
    ],
    click: [
      'Abrir /explorar?ciudad=Cartagena',
      'En el filtro de categoría, seleccionar "Moda"',
      'Hacer hover sobre el Trust Score de un negocio',
      'Señalar el badge de COFRE activo en los resultados',
    ],
    highlight: [
      'La densidad de resultados — muestra que hay demanda real',
      'El Trust Score visible en cada tarjeta — transparencia inmediata',
      'El filtro de COFRE — el comprador puede elegir solo negocios protegidos',
    ],
    avoid: [
      'No mencionar que los datos son de demo (a menos que pregunten)',
      'No hacer clic en "Ver perfil" todavía — es el siguiente paso',
      'No mostrar el panel de admin',
    ],
    transition: '"Veamos el detalle de uno de estos negocios con mejor reputación."',
  },
  {
    step: 3,
    title: 'Perfil de negocio — Trust Score y badges',
    time: '3:30 - 5:00',
    route: '/negocio/sabor-cartagena',
    accent: 'green',
    icon: Store,
    say: [
      '"Este es Sabor Cartagena — un negocio del piloto con alta reputación."',
      '"El Trust Score de 85/100 no es arbitrario: se calcula según reseñas, tiempo activo, respuesta a mensajes y verificación de datos."',
      '"Los badges muestran logros: negocio verificado, más de 10 reseñas, COFRE activo. Son señales de confianza que el comprador ve de inmediato."',
      '"Y lo más importante: el sello de COFRE activo. Esto le dice al comprador que si algo sale mal, hay un mecanismo de protección."',
    ],
    click: [
      'Abrir /negocio/sabor-cartagena',
      'Scroll hasta la sección de Trust Score (barra lateral)',
      'Señalar los badges uno por uno',
      'Hacer hover sobre el badge de COFRE activo',
      'Mostrar las reseñas del negocio',
    ],
    highlight: [
      'El Trust Score como elemento central del perfil — no es solo decorativo',
      'Los badges son logros verificables, no autodeclarados',
      'COFRE activo = protección real para el comprador',
      'Las reseñas son visibles y contribuyen al Trust Score',
    ],
    avoid: [
      'No entrar en el algoritmo detallado del Trust Score',
      'No decir que las reseñas son "verificadas" — son datos demo',
      'No mostrar el formulario de contacto del negocio',
    ],
    transition: '"Ahora veamos cómo se ve esto desde el lado del vendedor. Vamos a entrar al dashboard."',
  },
  {
    step: 4,
    title: 'Login — Acceso rápido demo',
    time: '5:00 - 6:00',
    route: '/login',
    accent: 'amber',
    icon: LogIn,
    say: [
      '"Para entrar como vendedor usamos el acceso rápido de demo."',
      '"En producción, cada negocio tiene sus credenciales. Pero para esta demo, usamos el botón de acceso rápido."',
    ],
    click: [
      'Abrir /login',
      'Hacer clic en el botón "Negocio Demo" (acceso rápido)',
      'Esperar a que redirija al dashboard',
    ],
    highlight: [
      'El acceso rápido está diseñado solo para la demo — en producción sería login normal',
      'La redirección automática al dashboard muestra la fluidez del flujo',
    ],
    avoid: [
      'No mostrar las credenciales de admin ni de comprador',
      'No explicar cómo funciona el sistema de autenticación',
      'No detenerse mucho aquí — es un paso de transición',
    ],
    transition: '"Y así de fácil, el vendedor accede a su panel de control."',
  },
  {
    step: 5,
    title: 'Dashboard — Estadísticas y checklist',
    time: '6:00 - 8:00',
    route: '/dashboard',
    accent: 'blue',
    icon: LayoutDashboard,
    say: [
      '"Este es el dashboard del vendedor. Aquí ve sus estadísticas clave: consultas, reseñas, Trust Score actual."',
      '"Las recomendaciones le dicen al negocio qué puede mejorar para subir su Trust Score. Es como un asesor automatizado."',
      '"El checklist de piloto muestra los pasos que el negocio debe completar: verificar datos, activar COFRE, completar perfil. Cada paso sube su confianza."',
      '"Todo está diseñado para que el negocio tenga incentivos claros para mejorar su perfil."',
    ],
    click: [
      'Abrir /dashboard',
      'Scroll por las tarjetas de estadísticas',
      'Hacer hover en las recomendaciones',
      'Scroll hasta el checklist de piloto',
      'Señalar el progreso del checklist',
    ],
    highlight: [
      'Las estadísticas muestran el valor que el negocio recibe — visibilidad',
      'Las recomendaciones son accionables — no solo informativas',
      'El checklist gamifica la mejora del perfil — incentivo psicológico',
      'Los deltas con "(demo)" son transparentes sobre el origen de los datos',
    ],
    avoid: [
      'No mencionar que las estadísticas son simuladas (la etiqueta "demo" ya lo indica)',
      'No hacer clic en editar perfil o configuraciones',
      'No mostrar las notificaciones si las hay',
    ],
    transition: '"Ahora veamos la pieza clave que diferencia SOCIAL FINDER de cualquier directorio: COFRE."',
  },
  {
    step: 6,
    title: 'COFRE — Flujo de protección',
    time: '8:00 - 10:00',
    route: '/cofre',
    accent: 'teal',
    icon: Shield,
    say: [
      '"COFRE es el sistema de protección al comprador. Es lo que convierte una compra por redes sociales de un riesgo en una transacción segura."',
      '"El flujo es simple: el comprador activa COFRE, el vendedor confirma la entrega, y si algo sale mal, COFRE interviene."',
      '"Miren la línea de tiempo: pedido → confirmación → entrega → liberación del pago. Cada paso tiene protección."',
      '"Hoy COFRE está en simulación — es un prototipo funcional que demuestra el flujo completo. La versión real requiere integración con pasarelas de pago."',
    ],
    click: [
      'Abrir /cofre',
      'Scroll por la sección de problemas (estadísticas ilustrativas)',
      'Hacer scroll hasta el flujo de protección (timeline)',
      'Señalar cada paso del timeline',
      'Scroll hasta el formulario de interés COFRE',
    ],
    highlight: [
      'COFRE es el diferenciador principal — ningún directorio de redes sociales tiene esto',
      'El flujo de protección es claro y visual — fácil de entender para cualquier audiencia',
      'La simulación demuestra que el flujo está diseñado, no es solo una idea',
      'El formulario de interés valida demanda antes de construir la integración financiera',
    ],
    avoid: [
      'No decir que COFRE ya procesa pagos reales',
      'No entrar en detalles de la integración financiera',
      'No mostrar el admin panel para cambiar estados de COFRE',
    ],
    transition: '"Con esto claro, hablemos de la oportunidad de negocio."',
  },
  {
    step: 7,
    title: 'Invertir — Oportunidad de mercado',
    time: '10:00 - 12:00',
    route: '/invertir',
    accent: 'amber',
    icon: TrendingUp,
    say: [
      '"El mercado de comercio social en LATAM es enorme y creciendo. Más de 50 millones de negocios informales usan WhatsApp para vender."',
      '"Nuestro roadmap de 90 días es claro: validar el modelo, escalar el piloto y preparar la integración financiera de COFRE."',
      '"No pedimos que crean en promesas — pedimos que vean lo que ya funciona y conversen sobre cómo acelerarlo."',
    ],
    click: [
      'Abrir /invertir',
      'Scroll por la sección de tamaño de mercado',
      'Señalar las fuentes de los datos (SF propia, estudios de mercado)',
      'Scroll hasta el roadmap de 90 días',
      'Mostrar las métricas de tracción del piloto',
    ],
    highlight: [
      'El tamaño del mercado TAM/SAM/SOM — oportunidad real y medible',
      'El roadmap de 90 días — plan concreto, no visión vaga',
      'Las métricas de tracción: más de 50 negocios en piloto, interés validado',
      'Las fuentes están etiquetadas como "Estimación SF (propia)" — transparencia',
    ],
    avoid: [
      'No dar cifras de revenue o proyecciones financieras específicas',
      'No prometer retornos de inversión',
      'No mostrar esta sección como una oferta de valores',
    ],
    transition: '"Y todo esto encaja en una hoja de ruta más amplia. Veamos el roadmap completo."',
  },
  {
    step: 8,
    title: 'Roadmap — Visión de producto',
    time: '12:00 - 13:30',
    route: '/roadmap',
    accent: 'emerald',
    icon: Rocket,
    say: [
      '"Aquí está la hoja de ruta completa. Desde el MVP piloto hasta la escala regional."',
      '"Lo importante: COFRE es un producto independiente. Puede funcionar dentro de SOCIAL FINDER o integrarse con otras plataformas. Eso lo hace mucho más valioso."',
      '"Cada fase tiene entregables claros. No son wishes, son compromisos."',
    ],
    click: [
      'Abrir /roadmap',
      'Scroll por las fases del roadmap',
      'Señalar la fase actual (MVP LIVE piloto)',
      'Hacer hover en las tarjetas de cada trimestre',
      'Señalar la independencia de COFRE como producto',
    ],
    highlight: [
      'El MVP ya está en piloto — no es solo una presentación',
      'COFRE como producto independiente — opcion de salida (exit) estratégica',
      'Las fechas están etiquetadas como "(estimado)" — transparencia total',
      'La visión regional muestra ambición realista',
    ],
    avoid: [
      'No comprometer fechas específicas como garantía',
      'No dar detalles de la estrategia de pricing futuro',
      'No mencionar competidores por nombre',
    ],
    transition: '"Volvamos a la página de inversión. Quiero pedirles algo concreto."',
  },
  {
    step: 9,
    title: 'Cierre — Llamado a la acción',
    time: '13:30 - 15:00',
    route: '/invertir',
    accent: 'gold',
    icon: Award,
    say: [
      '"Les he mostrado el problema, la solución, la tracción y el plan. Ahora necesito su ayuda para acelerar esto."',
      '"No les pido un cheque ahora. Les pido una conversación. 15 minutos para entender cómo pueden participar."',
      '"El formulario de contacto está aquí. Déjenme su nombre y su interés. Yo los contacto esta semana."',
    ],
    click: [
      'Volver a /invertir',
      'Hacer scroll hasta el formulario de contacto',
      'Señalar los campos del formulario',
      'Hacer hover en el botón de envío',
    ],
    highlight: [
      'El CTA es una conversación, no una inversión — baja fricción',
      'El formulario es simple — nombre, email, interés',
      'El compromiso de seguimiento es personal ("yo los contacto")',
    ],
    avoid: [
      'No presionar para firmar o comprometerse en el momento',
      'No mostrar el formulario como vinculante',
      'No alargar más de 15 minutos — cerrar con energía',
    ],
    transition: '"Gracias por su atención. Estoy disponible para preguntas."',
  },
];

// ── Pre-demo checklist data ──

const preDemoChecklist = [
  { id: 'localStorage', label: 'Limpiar localStorage: abrir consola → localStorage.clear()', icon: Trash2 },
  { id: 'chrome', label: 'Abrir Chrome en modo escritorio (pantalla completa si es proyector)', icon: Monitor },
  { id: 'credentials', label: 'Tener credenciales listas: vendedor@socialfinder.co', icon: Mail },
  { id: 'tabs', label: 'Cerrar pestañas innecesarias — solo la demo debe estar abierta', icon: X },
  { id: 'internet', label: 'Verificar conexión a internet estable', icon: Monitor },
  { id: 'routes', label: 'Verificar que todas las rutas cargan correctamente (ver tabla arriba)', icon: Route },
];

// ── Audience-specific tips ──

const audienceTips = [
  {
    audience: 'Inversores',
    icon: TrendingUp,
    color: 'amber',
    tips: [
      'Enfatiza el tamaño del mercado (TAM/SAM/SOM) y la tracción del piloto',
      'Muestra COFRE como producto independiente — opción de salida estratégica',
      'Destaca la transparencia: datos etiquetados como "estimados" o "demo"',
      'Cierra pidiendo una conversación, no una inversión inmediata',
    ],
  },
  {
    audience: 'Entidades públicas',
    icon: Building2,
    color: 'blue',
    tips: [
      'Enfatiza la formalización de negocios informales — impacto social',
      'Muestra el Trust Score como herramienta de transparencia',
      'Destaca que el piloto genera datos reales sobre economía informal',
      'Conecta COFRE con protección al consumidor',
    ],
  },
  {
    audience: 'Emprendedores',
    icon: Briefcase,
    color: 'green',
    tips: [
      'Enfatiza cómo SOCIAL FINDER les da visibilidad sin costo inicial',
      'Muestra el checklist como guía para mejorar su perfil',
      'Destaca que los badges son logros alcanzables',
      'Muestra que COFRE protege tanto al vendedor como al comprador',
    ],
  },
  {
    audience: 'Jurado técnico',
    icon: Code2,
    color: 'violet',
    tips: [
      'Menciona la arquitectura modular — COFRE como microservicio',
      'Explica el algoritmo del Trust Score (pesos, señales)',
      'Destaca el estado de simulación de COFRE — no ocultar',
      'Menciona la escalabilidad técnica del roadmap',
    ],
  },
];

// ── Key messages ──

const keyMessages = [
  {
    number: 1,
    title: 'Problema real',
    message: 'Millones de negocios informales en LATAM venden por redes sociales sin confianza ni directorio.',
    icon: Target,
    color: 'red',
  },
  {
    number: 2,
    title: 'Solución concreta',
    message: 'SOCIAL FINDER organiza la economía social + COFRE la hace segura. No es solo un directorio.',
    icon: Sparkles,
    color: 'blue',
  },
  {
    number: 3,
    title: 'Tracción validada',
    message: 'Más de 50 negocios en piloto, Trust Score funcional, flujo COFRE diseñado y simulado.',
    icon: CheckCircle2,
    color: 'green',
  },
  {
    number: 4,
    title: 'COFRE es independiente',
    message: 'COFRE puede funcionar dentro o fuera de SOCIAL FINDER. Es un producto con valor propio.',
    icon: Shield,
    color: 'teal',
  },
  {
    number: 5,
    title: 'Transparencia total',
    message: 'Datos estimados se marcan como tales. No hay promesas infladas. Lo que ven es lo que hay.',
    icon: Eye,
    color: 'amber',
  },
];

// ── Color helpers for script sections ──

const scriptSectionColors: Record<string, { bg: string; border: string; text: string; badgeBg: string; badgeText: string }> = {
  say: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-700 dark:text-blue-300',
    badgeBg: 'bg-blue-100 dark:bg-blue-900/40',
    badgeText: 'text-blue-600 dark:text-blue-400',
  },
  click: {
    bg: 'bg-violet-50 dark:bg-violet-950/20',
    border: 'border-violet-200 dark:border-violet-800',
    text: 'text-violet-700 dark:text-violet-300',
    badgeBg: 'bg-violet-100 dark:bg-violet-900/40',
    badgeText: 'text-violet-600 dark:text-violet-400',
  },
  highlight: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-700 dark:text-emerald-300',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-900/40',
    badgeText: 'text-emerald-600 dark:text-emerald-400',
  },
  avoid: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-700 dark:text-amber-300',
    badgeBg: 'bg-amber-100 dark:bg-amber-900/40',
    badgeText: 'text-amber-600 dark:text-amber-400',
  },
};

const audienceColors: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-600 dark:text-amber-400',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40',
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-100 dark:bg-blue-900/40',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-600 dark:text-emerald-400',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
  },
  violet: {
    bg: 'bg-violet-50 dark:bg-violet-950/20',
    border: 'border-violet-200 dark:border-violet-800',
    text: 'text-violet-600 dark:text-violet-400',
    iconBg: 'bg-violet-100 dark:bg-violet-900/40',
  },
};

const keyMessageColors: Record<string, { bg: string; border: string; text: string; iconBg: string; numberBg: string }> = {
  red: {
    bg: 'bg-red-50 dark:bg-red-950/20',
    border: 'border-red-200 dark:border-red-800',
    text: 'text-red-600 dark:text-red-400',
    iconBg: 'bg-red-100 dark:bg-red-900/40',
    numberBg: 'bg-red-500',
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/20',
    border: 'border-blue-200 dark:border-blue-800',
    text: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-100 dark:bg-blue-900/40',
    numberBg: 'bg-blue-500',
  },
  green: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    text: 'text-emerald-600 dark:text-emerald-400',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/40',
    numberBg: 'bg-emerald-500',
  },
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-950/20',
    border: 'border-teal-200 dark:border-teal-800',
    text: 'text-teal-600 dark:text-teal-400',
    iconBg: 'bg-teal-100 dark:bg-teal-900/40',
    numberBg: 'bg-teal-500',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/20',
    border: 'border-amber-200 dark:border-amber-800',
    text: 'text-amber-600 dark:text-amber-400',
    iconBg: 'bg-amber-100 dark:bg-amber-900/40',
    numberBg: 'bg-amber-500',
  },
};

// ── Client-only wrapper to prevent hydration issues with framer-motion ──

function ClientOnly({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount detection for SSR hydration safety
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <span className="h-8 w-8 animate-spin rounded-full border-4 border-sf-blue border-t-transparent" />
          <p className="text-muted-foreground text-sm">Cargando guía...</p>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}

// ── Error boundary wrapper (class component required by React) ──

import { Component } from 'react';

interface EBState { hasError: boolean; error: Error | null }
class DemoErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error): EBState {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
          <div className="flex flex-col items-center gap-4 text-center max-w-md">
            <AlertTriangle className="h-12 w-12 text-amber-500" />
            <h2 className="text-xl font-bold">Error en la guía de demo</h2>
            <p className="text-muted-foreground text-sm">
              Ocurrió un error al cargar esta sección. Intenta recargar la página.
            </p>
            <p className="text-xs text-muted-foreground/70 font-mono bg-muted px-3 py-1.5 rounded max-w-full overflow-hidden">
              {this.state.error?.message || 'Error desconocido'}
            </p>
            <Button onClick={() => window.location.reload()}>Recargar página</Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── Main page ──

export default function DemoGuidePage() {
  return (
    <DemoErrorBoundary>
      <ClientOnly>
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <span className="h-8 w-8 animate-spin rounded-full border-4 border-sf-blue border-t-transparent" />
              <p className="text-muted-foreground text-sm">Cargando guía...</p>
            </div>
          </div>
        }>
          <DemoGuideContent />
        </Suspense>
      </ClientOnly>
    </DemoErrorBoundary>
  );
}

function DemoGuideContent() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [expandedStep, setExpandedStep] = useState<string | null>(null);
  const [showTimerBar, setShowTimerBar] = useState(false);
  const [timerStep, setTimerStep] = useState(0);

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const startDemoTimer = () => {
    setShowTimerBar(true);
    setTimerStep(0);
  };

  const progressPercent = timerStep > 0 ? Math.round((timerStep / 9) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* ═══════════════════════════════════════════════════
          FLOATING PROGRESS BAR
          ═══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showTimerBar && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-sm"
          >
            <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-3">
              <Timer className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 shrink-0">
                Paso {timerStep}/9
              </span>
              <Progress value={progressPercent} className="flex-1 h-2" />
              <span className="text-xs text-muted-foreground shrink-0">
                {progressPercent}%
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 shrink-0"
                onClick={() => setShowTimerBar(false)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
          GUIÓN DE DEMO — 15 MINUTOS
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16 bg-muted/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={staggerContainer}
          >
            {/* Section header */}
            <motion.div variants={fadeInUp} className="text-center mb-8">
              <Badge variant="outline" className="mb-3 text-amber-600 border-amber-300 dark:border-amber-700">
                <Megaphone className="w-3 h-3 mr-1" />
                Guión completo
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Guión de Demo — 15 minutos
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Cada paso con tiempos exactos, qué decir, qué hacer clic, qué destacar y qué evitar.
                Despliega cada paso para ver el guión detallado.
              </p>
              <div className="mt-4">
                <Button
                  onClick={startDemoTimer}
                  className="gap-2 bg-amber-500 hover:bg-amber-600 text-white"
                >
                  <Play className="w-4 h-4" />
                  Iniciar barra de progreso
                </Button>
              </div>
            </motion.div>

            {/* Pre-demo checklist */}
            <motion.div variants={fadeInUp} className="mb-8">
              <Card className="shadow-premium border-2 border-dashed border-amber-300 dark:border-amber-700">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
                      <ListChecks className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Pre-demo: Checklist obligatorio</CardTitle>
                      <CardDescription>
                        Completa todos antes de empezar la presentación.{' '}
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                          {checkedItems.size}/{preDemoChecklist.length} listos
                        </span>
                      </CardDescription>
                    </div>
                    {checkedItems.size === preDemoChecklist.length && (
                      <Badge className="ml-auto bg-emerald-500 hover:bg-emerald-600 text-white">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Todo listo
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    {preDemoChecklist.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleCheck(item.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left ${
                          checkedItems.has(item.id)
                            ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                            : 'bg-background border-border hover:border-amber-300 dark:hover:border-amber-700'
                        }`}
                      >
                        <div
                          className={`w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                            checkedItems.has(item.id)
                              ? 'bg-emerald-500 border-emerald-500'
                              : 'border-muted-foreground/30'
                          }`}
                        >
                          {checkedItems.has(item.id) && (
                            <CheckCircle2 className="w-4 h-4 text-white" />
                          )}
                        </div>
                        <item.icon
                          className={`w-4 h-4 shrink-0 ${
                            checkedItems.has(item.id)
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                        <span
                          className={`text-sm ${
                            checkedItems.has(item.id)
                              ? 'line-through text-muted-foreground'
                              : 'text-foreground'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Key messages summary */}
            <motion.div variants={fadeInUp} className="mb-8">
              <Card className="shadow-premium">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center">
                      <Target className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">5 mensajes clave</CardTitle>
                      <CardDescription>
                        Los 5 puntos más importantes que tu audiencia debe recordar.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {keyMessages.map((msg) => {
                      const colors = keyMessageColors[msg.color] || keyMessageColors.blue;
                      return (
                        <div
                          key={msg.number}
                          className={`p-3 rounded-lg border ${colors.border} ${colors.bg}`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div
                              className={`w-6 h-6 rounded-full ${colors.numberBg} text-white text-xs font-bold flex items-center justify-center`}
                            >
                              {msg.number}
                            </div>
                            <span className={`text-xs font-bold ${colors.text}`}>
                              {msg.title}
                            </span>
                          </div>
                          <p className="text-xs text-foreground/70 leading-relaxed">
                            {msg.message}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Audience-specific tips */}
            <motion.div variants={fadeInUp} className="mb-10">
              <Card className="shadow-premium">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center">
                      <Users className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Tips por audiencia</CardTitle>
                      <CardDescription>
                        Adapta tu discurso según quién te escucha.
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <Accordion type="single" collapsible className="w-full">
                    {audienceTips.map((audience) => {
                      const colors = audienceColors[audience.color] || audienceColors.blue;
                      return (
                        <AccordionItem key={audience.audience} value={audience.audience}>
                          <AccordionTrigger className="hover:no-underline py-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-8 h-8 rounded-lg ${colors.iconBg} flex items-center justify-center`}
                              >
                                <audience.icon className={`w-4 h-4 ${colors.text}`} />
                              </div>
                              <span className="text-sm font-semibold">{audience.audience}</span>
                              <Badge
                                variant="outline"
                                className={`text-[10px] ${colors.border} ${colors.text}`}
                              >
                                {audience.tips.length} tips
                              </Badge>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="space-y-2 pl-11">
                              {audience.tips.map((tip, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <div
                                    className={`w-5 h-5 rounded ${colors.iconBg} flex items-center justify-center shrink-0 mt-0.5`}
                                  >
                                    <span className={`text-[10px] font-bold ${colors.text}`}>
                                      {i + 1}
                                    </span>
                                  </div>
                                  <span className="text-sm text-foreground/80">{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>

            {/* Script steps — Accordion timeline */}
            <div className="relative">
              {/* Timeline vertical line */}
              <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-border" />

              <div className="space-y-4">
                {scriptSteps.map((scriptStep) => {
                  const accent = accentConfig[scriptStep.accent] || accentConfig.blue;
                  const isOpen = expandedStep === `step-${scriptStep.step}`;

                  return (
                    <motion.div
                      key={scriptStep.step}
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
                          {scriptStep.step}
                        </span>
                      </div>

                      <Card className={`${accent.border} shadow-premium overflow-hidden`}>
                        {/* Step header — always visible */}
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() =>
                            setExpandedStep(
                              isOpen ? null : `step-${scriptStep.step}`
                            )
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setExpandedStep(
                                isOpen ? null : `step-${scriptStep.step}`
                              );
                            }
                          }}
                          className="w-full text-left cursor-pointer"
                        >
                          <CardHeader className="pb-3">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-10 h-10 rounded-lg ${accent.iconBg} flex items-center justify-center`}
                                >
                                  <scriptStep.icon className={`w-5 h-5 ${accent.text}`} />
                                </div>
                                <div>
                                  <CardTitle className="text-base">
                                    Paso {scriptStep.step}: {scriptStep.title}
                                  </CardTitle>
                                  <div className="flex items-center gap-2 mt-0.5">
                                    <code className="text-xs font-mono text-muted-foreground">
                                      {scriptStep.route}
                                    </code>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2 sm:ml-auto">
                                <Badge
                                  className={`${accent.iconBg} ${accent.text} border-0 gap-1 text-xs`}
                                >
                                  <Clock className="w-3 h-3" />
                                  {scriptStep.time}
                                </Badge>
                                {showTimerBar && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className={`gap-1.5 text-xs ${accent.border} ${accent.text}`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setTimerStep(scriptStep.step);
                                    }}
                                  >
                                    <Timer className="w-3 h-3" />
                                    Activo
                                  </Button>
                                )}
                                <Link
                                  href={scriptStep.route}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className={`gap-1.5 text-xs ${accent.border} ${accent.text}`}
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    Abrir
                                  </Button>
                                </Link>
                                <motion.div
                                  animate={{ rotate: isOpen ? 180 : 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                                </motion.div>
                              </div>
                            </div>
                          </CardHeader>
                        </div>

                        {/* Expandable content */}
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <CardContent className="pt-0 pb-4 space-y-4">
                                {/* SAY section */}
                                <div
                                  className={`rounded-lg border p-3 ${scriptSectionColors.say.bg} ${scriptSectionColors.say.border}`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <div
                                      className={`w-6 h-6 rounded ${scriptSectionColors.say.badgeBg} flex items-center justify-center`}
                                    >
                                      <MessageSquare
                                        className={`w-3.5 h-3.5 ${scriptSectionColors.say.badgeText}`}
                                      />
                                    </div>
                                    <span
                                      className={`text-xs font-bold ${scriptSectionColors.say.badgeText}`}
                                    >
                                      QUÉ DECIR
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5 pl-2">
                                    {scriptStep.say.map((phrase, i) => (
                                      <li
                                        key={i}
                                        className={`text-sm ${scriptSectionColors.say.text} leading-relaxed`}
                                      >
                                        <span className="font-medium">{i + 1}.</span> {phrase}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* CLICK section */}
                                <div
                                  className={`rounded-lg border p-3 ${scriptSectionColors.click.bg} ${scriptSectionColors.click.border}`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <div
                                      className={`w-6 h-6 rounded ${scriptSectionColors.click.badgeBg} flex items-center justify-center`}
                                    >
                                      <MousePointerClick
                                        className={`w-3.5 h-3.5 ${scriptSectionColors.click.badgeText}`}
                                      />
                                    </div>
                                    <span
                                      className={`text-xs font-bold ${scriptSectionColors.click.badgeText}`}
                                    >
                                      QUÉ HACER CLIC
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5 pl-2">
                                    {scriptStep.click.map((action, i) => (
                                      <li
                                        key={i}
                                        className={`text-sm ${scriptSectionColors.click.text} leading-relaxed`}
                                      >
                                        <span className="font-medium">{i + 1}.</span> {action}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* HIGHLIGHT section */}
                                <div
                                  className={`rounded-lg border p-3 ${scriptSectionColors.highlight.bg} ${scriptSectionColors.highlight.border}`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <div
                                      className={`w-6 h-6 rounded ${scriptSectionColors.highlight.badgeBg} flex items-center justify-center`}
                                    >
                                      <Sparkles
                                        className={`w-3.5 h-3.5 ${scriptSectionColors.highlight.badgeText}`}
                                      />
                                    </div>
                                    <span
                                      className={`text-xs font-bold ${scriptSectionColors.highlight.badgeText}`}
                                    >
                                      QUÉ DESTACAR
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5 pl-2">
                                    {scriptStep.highlight.map((item, i) => (
                                      <li
                                        key={i}
                                        className={`text-sm ${scriptSectionColors.highlight.text} leading-relaxed`}
                                      >
                                        <span className="font-medium">★</span> {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* AVOID section */}
                                <div
                                  className={`rounded-lg border p-3 ${scriptSectionColors.avoid.bg} ${scriptSectionColors.avoid.border}`}
                                >
                                  <div className="flex items-center gap-2 mb-2">
                                    <div
                                      className={`w-6 h-6 rounded ${scriptSectionColors.avoid.badgeBg} flex items-center justify-center`}
                                    >
                                      <Ban
                                        className={`w-3.5 h-3.5 ${scriptSectionColors.avoid.badgeText}`}
                                      />
                                    </div>
                                    <span
                                      className={`text-xs font-bold ${scriptSectionColors.avoid.badgeText}`}
                                    >
                                      QUÉ EVITAR
                                    </span>
                                  </div>
                                  <ul className="space-y-1.5 pl-2">
                                    {scriptStep.avoid.map((item, i) => (
                                      <li
                                        key={i}
                                        className={`text-sm ${scriptSectionColors.avoid.text} leading-relaxed`}
                                      >
                                        <span className="font-medium">✕</span> {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Transition phrase */}
                                <div className="rounded-lg border border-dashed border-foreground/20 bg-muted/30 p-3">
                                  <div className="flex items-center gap-2 mb-1">
                                    <ArrowRightLeft className="w-3.5 h-3.5 text-muted-foreground" />
                                    <span className="text-xs font-bold text-muted-foreground">
                                      TRANSICIÓN
                                    </span>
                                  </div>
                                  <p className="text-sm italic text-foreground/70 leading-relaxed">
                                    {scriptStep.transition}
                                  </p>
                                </div>
                              </CardContent>
                            </motion.div>
                          )}
                        </AnimatePresence>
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
          DEMO NAVIGATION FLOW
          ═══════════════════════════════════════════════════ */}
      <section className="py-12 sm:py-16">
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
      <section className="py-12 sm:py-16 bg-muted/50">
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
      <section className="py-12 sm:py-16">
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
      <section className="py-12 sm:py-16 bg-muted/50">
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
      <section className="py-10 border-t">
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
