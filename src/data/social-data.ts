/* ═══════════════════════════════════════════════════════════
   SOCIAL FINDER + COFRE — Social Data Enrichment
   Enriches Business objects with social profile data
   ═══════════════════════════════════════════════════════════ */

import type { Business, BusinessPost, BusinessStory } from '@/lib/types';

// ── Cover images mapped by business ID ──
const COVER_MAP: Record<string, string> = {
  b001: '/images/b001-cover.png',
  b002: '/images/b002-cover.png',
  b003: '/images/b003-cover.png',
  b004: '/images/b004-cover.png',
  b005: '/images/b005-cover.png',
  b006: '/images/b006-cover.png',
  b007: '/images/b007-cover.png',
  b008: '/images/b008-cover.png',
  b009: '/images/b009-cover.png',
  b010: '/images/b010-cover.png',
  b011: '/images/b011-cover.png',
  b012: '/images/b012-cover.png',
  b013: '/images/b013-cover.png',
  b014: '/images/b014-cover.png',
  b015: '/images/b015-cover.png',
  b016: '/images/b016-cover.png',
  b017: '/images/b017-cover.png',
  b018: '/images/b018-cover.png',
  b019: '/images/b019-cover.png',
  b021: '/images/b021-cover.png',
  b023: '/images/b023-cover.png',
};

// ── Unsplash fallback images by category ──
const CATEGORY_IMAGES: Record<string, string[]> = {
  gastronomia: [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
  ],
  belleza: [
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80',
    'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80',
  ],
  tecnologia: [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&q=80',
  ],
  moda: [
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
  ],
  hogar: [
    'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&q=80',
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80',
  ],
  salud: [
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=80',
    'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&q=80',
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
  ],
  mascotas: [
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80',
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&q=80',
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&q=80',
  ],
  'servicios-profesionales': [
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80',
    'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
    'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80',
  ],
  vehiculos: [
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80',
  ],
  educacion: [
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    'https://images.unsplash.com/photo-1523050854058-8df90110c476?w=600&q=80',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
  ],
  turismo: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&q=80',
  ],
  eventos: [
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    'https://images.unsplash.com/photo-1464366400600-7168a8cb6714?w=600&q=80',
  ],
  artesanias: [
    'https://images.unsplash.com/photo-1567225591450-06036b3392a6?w=800&q=80',
    'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&q=80',
    'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=600&q=80',
  ],
  deportes: [
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
  ],
  reparaciones: [
    'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80',
  ],
  'productos-digitales': [
    'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4d38723?w=600&q=80',
    'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&q=80',
  ],
};

// ── Post captions by category ──
const CAPTIONS: Record<string, string[]> = {
  gastronomia: [
    '¡Nuestro ceviche de camarón fresco del día! 🍤🇨🇴',
    'Arroz con coco caribeño, hecho con amor abuela 💛',
    'Nuevo menú del mediodía: patacones con hogao 🤤',
    'Pedido listo para entrega en Getsemaní 🛵',
    'Cocinando con ingredientes locales y frescos 🌿',
    'Gracias por elegir sabor caribeño 💙',
    'Sudado de pescado del día en nuestra cocina 🐟',
    'Domingo de postres: arroz con leche casero 🍚',
    '¡Ya estamos abiertos! Ven por tu almuerzo especial 🍽️',
  ],
  belleza: [
    'Maquillaje profesional para tu evento especial ✨',
    'Manicura y pedicura con productos premium 💅',
    'Antes y después: transformación completa 🦋',
    'Peinados para novias, disponibilidad limitada 👰',
    'Nuevos productos orgánicos en nuestro salón 🌿',
    'Promoción de mitad de semana: 20% off 💕',
    'Extensiones de cabello naturales disponibles 💇‍♀️',
    'Prepárate para el fin de semana con nosotras ✨',
    'Reto de belleza 7 días: día 3 💪',
  ],
  tecnologia: [
    'Reparación de pantalla Express: mismo día 📱',
    'Laptop lenta? Te la optimizamos 💻',
    'Tips para proteger tu celular del calor ☀️',
    'Antes y después: MacBook restaurada ✨',
    'Cambio de batería con garantía 🔋',
    'Nuevo servicio: recuperación de datos 💾',
    'Kit de limpieza tech gratuito con tu reparación 🧹',
    'Diagnóstico gratis esta semana 🔍',
    'Tu dispositivo merece cuidado profesional 🛠️',
  ],
  moda: [
    'Nueva colección caribeña: fresca y colorida 🌴',
    'Vestido de playa diseño exclusivo 👗',
    'Look del día: tropical chic 🌺',
    'Envíos a toda Colombia 📦',
    'Trajes de baño hechos en Cartagena 🏖️',
    'Restock de la colección favorita 🔥',
    '¿Cómo combinar tus accesorios? Tips acá 💎',
    'Diseño personalizado: tu estilo, tu medida ✂️',
    'Moda con identidad caribeña 💃',
  ],
  default: [
    '¡Siempre trabajando para ti! 💪',
    'Nuevo servicio disponible esta semana ✨',
    'Gracias por confiar en nosotros 🙏',
    'Promoción especial para seguidores 🔥',
    'Atención personalizada y profesional ⭐',
    '¿Listo para empezar? Contáctanos 📲',
    'Nuestros clientes son nuestra mejor carta 🏆',
    'Servicio del día: calidad garantizada ✅',
    'No olvides seguirnos para más novedades 📢',
  ],
};

// ── Story labels by category ──
const STORY_LABELS: Record<string, string[]> = {
  gastronomia: ['Menú', 'Promos', 'Clientes', 'Proceso', 'COFRE', 'Ubicación'],
  belleza: ['Servicios', 'Promos', 'Antes/Después', 'Tips', 'COFRE', 'Productos'],
  tecnologia: ['Servicios', 'Precios', 'Antes/Después', 'Tips', 'COFRE', 'Garantía'],
  moda: ['Nueva Colección', 'Promos', 'Look del Día', 'Envíos', 'COFRE', 'Catálogo'],
  default: ['Servicios', 'Promos', 'Clientes', 'Proceso', 'COFRE', 'Ubicación'],
};

// ── Enrich a business with social data ──
export function enrichBusiness(b: Partial<Business> & { id: string; category: string; name: string; plan: string; city: string; trustScore: number; rating: number; reviewCount: number; owner: string }): Business {
  const id = b.id;
  const cat = b.category || 'default';
  const isFeatured = b.plan === 'empresarial' || b.plan === 'pro' || b.trustScore >= 85;
  const isPro = b.plan === 'empresarial' || b.plan === 'pro';

  // Cover image: use generated local image if available, fallback to original or category default
  const coverImage = COVER_MAP[id] || b.coverImage || CATEGORY_IMAGES[cat]?.[0] || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80';

  // Feed: combine original feed with category defaults
  const catImages = CATEGORY_IMAGES[cat] || CATEGORY_IMAGES['default'];
  const feed = b.feed && b.feed.length > 0 ? b.feed : catImages.slice(0, isFeatured ? 9 : 4);

  // Generate posts
  const captions = CAPTIONS[cat] || CAPTIONS['default'];
  const postCount = isFeatured ? 9 : 3;
  const posts: BusinessPost[] = Array.from({ length: postCount }, (_, i) => ({
    id: `${id}-post-${i + 1}`,
    image: feed[i % feed.length] || catImages[i % catImages.length],
    caption: captions[i % captions.length],
    likes: Math.floor(Math.random() * 200) + (isFeatured ? 50 : 10),
    comments: Math.floor(Math.random() * 30) + (isFeatured ? 5 : 1),
    timeAgo: i === 0 ? 'hace 1h' : i === 1 ? 'hace 3h' : i === 2 ? 'hace 8h' : i < 5 ? 'hace 1d' : i < 7 ? 'hace 3d' : 'hace 5d',
  }));

  // Generate stories
  const storyLabels = STORY_LABELS[cat] || STORY_LABELS['default'];
  const stories: BusinessStory[] = storyLabels.map((label, i) => ({
    id: `${id}-story-${i + 1}`,
    label,
    image: feed[i % feed.length] || catImages[i % catImages.length],
    hasNew: i < 2,
  }));

  // Social metrics based on plan and score
  const followersBase = isFeatured ? 800 : 100;
  const followers = followersBase + Math.floor(b.trustScore * 3) + b.reviewCount * 2;
  const following = Math.floor(followers * 0.3);
  const publications = postCount + Math.floor(Math.random() * 15) + 5;
  const clientsServed = b.reviewCount * 3 + Math.floor(Math.random() * 50);
  const responseTime = b.trustScore >= 85 ? '< 15 min' : b.trustScore >= 60 ? '< 30 min' : '< 1 hora';

  // Social links
  const igHandle = b.instagram || `@${b.name.toLowerCase().replace(/\s+/g, '')}`;
  const facebook = b.facebook || `https://facebook.com/${b.name.toLowerCase().replace(/\s+/g, '')}`;
  const tiktok = b.tiktok || `https://tiktok.com/@${b.name.toLowerCase().replace(/\s+/g, '')}`;

  return {
    id: b.id,
    slug: b.slug || b.name.toLowerCase().replace(/\s+/g, '-'),
    name: b.name,
    category: b.category,
    city: b.city,
    neighborhood: b.neighborhood || '',
    shortDescription: b.shortDescription || '',
    description: b.description || '',
    phone: b.phone || '',
    whatsapp: b.whatsapp || '',
    instagram: igHandle,
    facebook,
    tiktok,
    website: b.website,
    owner: b.owner,
    verified: b.verified || false,
    cofreStatus: b.cofreStatus || 'none',
    trustScore: b.trustScore || 50,
    rating: b.rating || 4.0,
    reviewCount: b.reviewCount || 0,
    coverImage,
    feed,
    avatarImage: b.avatarImage,
    posts,
    stories,
    logo: b.logo || b.name.charAt(0),
    badges: b.badges || [],
    joinedDate: b.joinedDate || '2025-01-01',
    plan: b.plan || 'gratis',
    tags: b.tags || [],
    horario: b.horario || '',
    metodosPago: b.metodosPago || [],
    metodosEntrega: b.metodosEntrega || [],
    followers,
    following,
    publications,
    clientsServed,
    responseTime,
  };
}

// ── Enrich an array of businesses ──
export function enrichBusinesses(businesses: Partial<Business>[]): Business[] {
  return businesses.map(b => enrichBusiness(b as Partial<Business> & { id: string; category: string; name: string; plan: string; city: string; trustScore: number; rating: number; reviewCount: number; owner: string }));
}
