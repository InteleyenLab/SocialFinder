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
