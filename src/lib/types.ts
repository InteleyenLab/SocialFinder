/* ═══════════════════════════════════════════════════════════
   SOCIAL FINDER + COFRE — Type Definitions
   ═══════════════════════════════════════════════════════════ */

// ── Core Domain Types ──

export interface Business {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  city: string;
  neighborhood: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  website?: string;
  owner: string;
  verified: boolean;
  hasCOFRE: boolean;
  trustScore: number;
  rating: number;
  reviewCount: number;
  photos: string[];
  badges: string[];
  joinedDate: string;
  plan: 'free' | 'pro' | 'premium';
  tags: string[];
  shortDescription: string;
}

export interface Review {
  id: string;
  businessId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  avatar?: string;
  phone?: string;
  city?: string;
}

export interface COFRETransaction {
  id: string;
  buyerName: string;
  buyerPhone: string;
  sellerBusinessId: string;
  amount: number;
  description: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Lead {
  id: string;
  type: 'cofre_buyer' | 'cofre_seller' | 'investor' | 'business_registration';
  name: string;
  email: string;
  phone?: string;
  city?: string;
  message?: string;
  createdAt: string;
}

export interface Favorite {
  businessId: string;
  addedAt: string;
}

// ── Category Type & Constants ──

export type Category =
  | 'moda' | 'belleza' | 'gastronomia' | 'tecnologia' | 'hogar'
  | 'salud' | 'servicios-profesionales' | 'mascotas' | 'vehiculos'
  | 'educacion' | 'turismo' | 'eventos' | 'artesanias' | 'deportes'
  | 'reparaciones' | 'productos-digitales';

export const CATEGORIES: { value: Category; label: string; icon: string }[] = [
  { value: 'moda', label: 'Moda', icon: 'Shirt' },
  { value: 'belleza', label: 'Belleza', icon: 'Sparkles' },
  { value: 'gastronomia', label: 'Gastronomía', icon: 'ChefHat' },
  { value: 'tecnologia', label: 'Tecnología', icon: 'Monitor' },
  { value: 'hogar', label: 'Hogar', icon: 'Home' },
  { value: 'salud', label: 'Salud', icon: 'Heart' },
  { value: 'servicios-profesionales', label: 'Servicios Profesionales', icon: 'Briefcase' },
  { value: 'mascotas', label: 'Mascotas', icon: 'PawPrint' },
  { value: 'vehiculos', label: 'Vehículos', icon: 'Car' },
  { value: 'educacion', label: 'Educación', icon: 'GraduationCap' },
  { value: 'turismo', label: 'Turismo', icon: 'Palmtree' },
  { value: 'eventos', label: 'Eventos', icon: 'PartyPopper' },
  { value: 'artesanias', label: 'Artesanías', icon: 'Palette' },
  { value: 'deportes', label: 'Deportes', icon: 'Dumbbell' },
  { value: 'reparaciones', label: 'Reparaciones', icon: 'Wrench' },
  { value: 'productos-digitales', label: 'Productos Digitales', icon: 'Download' },
];

// ── Cities & Neighborhoods ──

export const CITIES = [
  'Cartagena', 'Bogotá', 'Medellín', 'Cali', 'Barranquilla',
  'Bucaramanga', 'Pereira', 'Manizales', 'Armenia', 'Santa Marta',
  'Sincelejo', 'Montería', 'Cúcuta', 'Ibagué', 'Villavicencio',
  'Pasto', 'Neiva'
];

export const CARTAGENA_NEIGHBORHOODS = [
  'Centro Histórico', 'Getsemaní', 'Bocagrande', 'Castillogrande',
  'El Laguito', 'Manga', 'Crespo', 'La Matuna', 'Pie de la Popa',
  'San Lázaro', 'El Pozón', 'La Consolata', 'Chiquinquirá',
  'Nelson Mandela', 'Las Flores', 'San Francisco', 'Torices',
  'Los Alpes', 'El Prado', 'Bosque', 'La Castellana', 'Paseo de la Castellana'
];

// ── URL-friendly city slugs ──

export const CITY_SLUGS: Record<string, string> = {
  'Cartagena': 'cartagena',
  'Bogotá': 'bogota',
  'Medellín': 'medellin',
  'Cali': 'cali',
  'Barranquilla': 'barranquilla',
  'Bucaramanga': 'bucaramanga',
  'Pereira': 'pereira',
  'Manizales': 'manizales',
  'Armenia': 'armenia',
  'Santa Marta': 'santa-marta',
  'Sincelejo': 'sincelejo',
  'Montería': 'monteria',
  'Cúcuta': 'cucuta',
  'Ibagué': 'ibague',
  'Villavicencio': 'villavicencio',
  'Pasto': 'pasto',
  'Neiva': 'neiva',
};

// ── Badge System ──

export interface BadgeDefinition {
  id: string;
  label: string;
  icon: string; // lucide icon name
  color: string; // tailwind text color class
  bgColor: string; // tailwind bg color class
  borderColor: string; // tailwind border color class
  description: string;
  criteria: string;
}

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'verificado',
    label: 'Verificado',
    icon: 'BadgeCheck',
    color: 'text-azul-confianza',
    bgColor: 'bg-azul-50',
    borderColor: 'border-azul-200',
    description: 'Identidad verificada',
    criteria: 'Documento de identidad y datos de contacto confirmados',
  },
  {
    id: 'cofre-activo',
    label: 'COFRE Activo',
    icon: 'Shield',
    color: 'text-teal-seguridad',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-100',
    description: 'Protección COFRE activa',
    criteria: 'Al menos una transacción protegida con COFRE',
  },
  {
    id: 'top-ventas',
    label: 'Top Ventas',
    icon: 'TrendingUp',
    color: 'text-verde-crecimiento',
    bgColor: 'bg-verde-50',
    borderColor: 'border-verde-100',
    description: 'Alto volumen de ventas',
    criteria: 'Más de 20 transacciones completadas en el último trimestre',
  },
  {
    id: 'excelencia',
    label: 'Excelencia',
    icon: 'Award',
    color: 'text-oro',
    bgColor: 'bg-oro-50',
    borderColor: 'border-oro-100',
    description: 'Calidad sobresaliente',
    criteria: 'Calificación promedio de 4.8+ con mínimo 10 reseñas',
  },
  {
    id: 'nuevo',
    label: 'Nuevo',
    icon: 'Sparkles',
    color: 'text-violeta-tecnologia',
    bgColor: 'bg-violeta-50',
    borderColor: 'border-violeta-100',
    description: 'Negocio recién registrado',
    criteria: 'Registrado hace menos de 30 días',
  },
  {
    id: 'premium',
    label: 'Premium',
    icon: 'Crown',
    color: 'text-oro',
    bgColor: 'bg-oro-50',
    borderColor: 'border-oro-100',
    description: 'Plan Premium activo',
    criteria: 'Suscripción al plan Premium vigente',
  },
  {
    id: 'impacto-social',
    label: 'Impacto Social',
    icon: 'Heart',
    color: 'text-azul-confianza',
    bgColor: 'bg-azul-50',
    borderColor: 'border-azul-100',
    description: 'Compromiso con la comunidad',
    criteria: 'Participación activa en programas de impacto social local',
  },
  {
    id: 'eco-friendly',
    label: 'Eco-Friendly',
    icon: 'Leaf',
    color: 'text-verde-crecimiento',
    bgColor: 'bg-verde-50',
    borderColor: 'border-verde-100',
    description: 'Prácticas sostenibles',
    criteria: 'Compromiso con prácticas de negocio sostenibles y ecológicas',
  },
  {
    id: 'profesional-certificado',
    label: 'Profesional Certificado',
    icon: 'GraduationCap',
    color: 'text-violeta-tecnologia',
    bgColor: 'bg-violeta-50',
    borderColor: 'border-violeta-100',
    description: 'Certificación profesional',
    criteria: 'Certificación profesional o técnica vigente en su área',
  },
];

// ── Plan Features ──

export interface PlanFeature {
  name: string;
  free: boolean | string;
  pro: boolean | string;
  premium: boolean | string;
}

export const PLAN_FEATURES: PlanFeature[] = [
  { name: 'Perfil de negocio', free: true, pro: true, premium: true },
  { name: 'Hasta 3 fotos', free: true, pro: false, premium: false },
  { name: 'Hasta 15 fotos', free: false, pro: true, premium: true },
  { name: 'Fotos ilimitadas', free: false, pro: false, premium: true },
  { name: 'Verificación de identidad', free: false, pro: true, premium: true },
  { name: 'Badge Verificado', free: false, pro: true, premium: true },
  { name: 'Estadísticas básicas', free: true, pro: true, premium: true },
  { name: 'Estadísticas avanzadas', free: false, pro: true, premium: true },
  { name: 'Aparecer en búsquedas', free: 'Básico', pro: 'Destacado', premium: 'Prioritario' },
  { name: 'COFRE protección', free: false, pro: '5/mes', premium: 'Ilimitado' },
  { name: 'Respuestas a reseñas', free: false, pro: true, premium: true },
  { name: 'Soporte prioritario', free: false, pro: true, premium: true },
  { name: 'Badges premium', free: false, pro: false, premium: true },
  { name: 'Promociones destacadas', free: false, pro: '1/mes', premium: '5/mes' },
  { name: 'Informe mensual', free: false, pro: true, premium: true },
  { name: 'Asesor personalizado', free: false, pro: false, premium: true },
  { name: 'Acceso Academy completo', free: 'Básico', pro: 'Avanzado', premium: 'Completo + 1:1' },
];

export const PLAN_PRICES = {
  free: { monthly: 0, annual: 0, label: 'Gratis' },
  pro: { monthly: 49900, annual: 449100, label: 'Pro' },
  premium: { monthly: 89900, annual: 809100, label: 'Premium' },
} as const;
