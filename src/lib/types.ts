/* ═══════════════════════════════════════════════════════════
   SOCIAL FINDER + COFRE — Type Definitions
   ═══════════════════════════════════════════════════════════ */

// ── Core Domain Types ──

export type CofreStatus = 'active' | 'requested' | 'none';
export type PlanType = 'gratis' | 'pro' | 'empresarial';

export interface BusinessPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  timeAgo: string;
}

export interface BusinessStory {
  id: string;
  label: string;
  image: string;
  hasNew?: boolean;
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  category: string;
  city: string;
  neighborhood: string;
  shortDescription: string;
  description: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook?: string;
  tiktok?: string;
  website?: string;
  owner: string;
  verified: boolean;
  cofreStatus: CofreStatus;
  trustScore: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  feed: string[];
  avatarImage?: string;
  posts: BusinessPost[];
  stories: BusinessStory[];
  logo: string;
  badges: string[];
  joinedDate: string;
  plan: PlanType;
  tags: string[];
  horario: string;
  metodosPago: string[];
  metodosEntrega: string[];
  // Social metrics (demo)
  followers: number;
  following: number;
  publications: number;
  clientsServed: number;
  responseTime: string;
}

export interface Review {
  id: string;
  businessId: string;
  author: string;
  avatar?: string;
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
  { value: 'moda', label: 'Moda y accesorios', icon: 'Shirt' },
  { value: 'belleza', label: 'Belleza y cuidado personal', icon: 'Sparkles' },
  { value: 'gastronomia', label: 'Gastronomía', icon: 'ChefHat' },
  { value: 'tecnologia', label: 'Tecnología', icon: 'Monitor' },
  { value: 'hogar', label: 'Hogar y decoración', icon: 'Home' },
  { value: 'salud', label: 'Salud y bienestar', icon: 'Heart' },
  { value: 'servicios-profesionales', label: 'Servicios profesionales', icon: 'Briefcase' },
  { value: 'mascotas', label: 'Mascotas', icon: 'PawPrint' },
  { value: 'vehiculos', label: 'Vehículos', icon: 'Car' },
  { value: 'educacion', label: 'Educación', icon: 'GraduationCap' },
  { value: 'turismo', label: 'Turismo y experiencias', icon: 'Palmtree' },
  { value: 'eventos', label: 'Eventos', icon: 'PartyPopper' },
  { value: 'artesanias', label: 'Artesanías', icon: 'Palette' },
  { value: 'deportes', label: 'Deportes y fitness', icon: 'Dumbbell' },
  { value: 'reparaciones', label: 'Reparaciones y mantenimiento', icon: 'Wrench' },
  { value: 'productos-digitales', label: 'Productos digitales', icon: 'Download' },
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

export const BOGOTA_NEIGHBORHOODS = [
  'Chapinero', 'Zona Rosa', 'La Candelaria', 'Teusaquillo', 'Usaquén',
  'Suba', 'Kennedy', 'Engativá', 'Barrios Unidos', 'Puente Aranda',
  'Centro Internacional', 'Chico', 'Santa Bárbara', 'Cedritos', 'Modelia'
];

export const MEDELLIN_NEIGHBORHOODS = [
  'El Poblado', 'Laureles', 'Envigado', 'Sabaneta', 'Belén',
  'Centro', 'Bello', 'Itagüí', 'Concepción', 'Florida Nueva'
];

export const CALI_NEIGHBORHOODS = [
  'Granada', 'San Fernando', 'Chapinero', 'Ciudad Jardín', 'Versalles',
  'San Antonio', 'Tequendama', 'Centro', 'Bellavista', 'Normandía'
];

export const BARRANQUILLA_NEIGHBORHOODS = [
  'Alto Prado', 'Villa Country', 'Centro', 'Riomar', 'Boston',
  'El Golf', 'La Campiña', 'Miramar', 'Siape', 'La Sierra'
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
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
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
    label: 'Empresarial',
    icon: 'Crown',
    color: 'text-oro',
    bgColor: 'bg-oro-50',
    borderColor: 'border-oro-100',
    description: 'Plan Empresarial activo',
    criteria: 'Suscripción al plan Empresarial vigente',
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
  gratis: boolean | string;
  pro: boolean | string;
  empresarial: boolean | string;
}

export const PLAN_FEATURES: PlanFeature[] = [
  { name: 'Perfil de negocio', gratis: true, pro: true, empresarial: true },
  { name: 'Hasta 3 fotos', gratis: true, pro: false, empresarial: false },
  { name: 'Hasta 15 fotos', gratis: false, pro: true, empresarial: true },
  { name: 'Fotos ilimitadas', gratis: false, pro: false, empresarial: true },
  { name: 'Verificación de identidad', gratis: false, pro: true, empresarial: true },
  { name: 'Badge Verificado', gratis: false, pro: true, empresarial: true },
  { name: 'Estadísticas básicas', gratis: true, pro: true, empresarial: true },
  { name: 'Estadísticas avanzadas', gratis: false, pro: true, empresarial: true },
  { name: 'Aparecer en búsquedas', gratis: 'Básico', pro: 'Destacado', empresarial: 'Prioritario' },
  { name: 'COFRE protección', gratis: false, pro: '5/mes', empresarial: 'Ilimitado' },
  { name: 'Respuestas a reseñas', gratis: false, pro: true, empresarial: true },
  { name: 'Soporte prioritario', gratis: false, pro: true, empresarial: true },
  { name: 'Badges empresariales', gratis: false, pro: false, empresarial: true },
  { name: 'Promociones destacadas', gratis: false, pro: '1/mes', empresarial: '5/mes' },
  { name: 'Informe mensual', gratis: false, pro: true, empresarial: true },
  { name: 'Asesor personalizado', gratis: false, pro: false, empresarial: true },
  { name: 'Acceso Academy completo', gratis: 'Básico', pro: 'Avanzado', empresarial: 'Completo + 1:1' },
];

export const PLAN_PRICES = {
  gratis: { monthly: 0, annual: 0, label: 'Gratis' },
  pro: { monthly: 49900, annual: 449100, label: 'Pro' },
  empresarial: { monthly: 89900, annual: 809100, label: 'Empresarial' },
} as const;
