# Task 7: COFRE, Plans, Academy, and Awards Pages

## Agent: Page Builder
## Date: 2025-01-27

## Summary
Created 4 complete pages for the SOCIAL FINDER + COFRE platform:

### Files Created
1. `/home/z/my-project/src/app/cofre/page.tsx` - COFRE landing page
2. `/home/z/my-project/src/app/planes/page.tsx` - Pricing/plans page
3. `/home/z/my-project/src/app/academia/page.tsx` - Academy/education page
4. `/home/z/my-project/src/app/premios/page.tsx` - Awards/badges page

## Detailed Implementation

### 1. COFRE Page (`/cofre`)
- Hero section with teal (#0F766E) branding and COFRE description
- MVP Notice banner (yellow/amber Alert) with disclaimer
- Transaction Simulator with 4-step visual flow (Comprador inicia → COFRE valida → Vendedor confirma → Transacción completada)
- Interactive form (buyer name, phone, amount, description) calling `useAppStore.addCOFRETransaction()`
- Progress bar and animated step transitions using framer-motion
- Recent transactions display from store
- "Cómo funciona COFRE" section with 4 illustrated steps
- Trust features list (6 items: verificación, pago protegido, transparencia, disputas, reputación, datos seguros)
- COFRE Leads capture form (comprador/vendedor toggle) calling `useAppStore.addCOFRELead()`
- Used: Card, Badge, Button, Input, Label, Progress, Alert from shadcn/ui
- Used: framer-motion for step animations, lucide-react icons

### 2. Plans Page (`/planes`)
- 3 pricing cards: Free ($0/mes), Pro ($29.000/mes), Premium ($79.000/mes)
- Free: Perfil básico, 5 fotos, Sin COFRE, Soporte comunidad
- Pro: Perfil destacado, 20 fotos, COFRE activo, Badge verificado, Soporte prioritario
- Premium: Todo incluido, Fotos ilimitadas, COFRE + analytics, Top ventas badge, Asesor personalizado
- CTA buttons: "Plan Free" links to /registro, Pro/Premium show toast "Próximamente - MVP en validación"
- COFRE badge on Pro and Premium plans
- "Más popular" badge on Pro card
- Feature comparison table with all 8 features across 3 plans
- Bottom CTA section
- Mobile-first responsive: 3 columns on desktop, stacked on mobile

### 3. Academy Page (`/academia`)
- 5 categories: Marketing Digital, Ventas por WhatsApp, Fotografía de Productos, Precios y Rentabilidad, COFRE y Confianza
- 11 course cards with demo content including all specified courses
- Each card: title, description, duration, level badge, CTA "Ver contenido" (shows toast)
- Tab-based category navigation with icons
- "All courses" list view below tabs
- Stats bar (courses, categories, 100% free)
- Level badges with color coding (Principiante=green, Intermedio=amber, Avanzado=red)
- Bottom CTA for suggesting topics

### 4. Awards Page (`/premios`)
- 9 badges with emoji, name, description, color scheme, and criteria:
  🛡️ Verificado, 🔒 COFRE Activo, ⭐ Top Ventas, 🏆 Excelencia, 🌱 Nuevo, 💎 Premium, 🤝 Impacto Social, 🌿 Eco-Friendly, 📜 Profesional Certificado
- "Mis insignias" section for logged-in users showing 3 demo badges with progress indicator
- Leaderboard: Top 5 businesses by trust score from BUSINESSES data
  (Salud Total CTG: 95, Dr. Mascota CTG: 94, Cartagena Tour Local: 93, Contador Gómez: 93, Legal Pyme Bogotá: 92)
- Each leaderboard entry shows: rank icon, avatar, name, category, city, trust score, and badge pills
- Bottom CTA linking to /registro and /cofre
- Business badges mapped to badge definitions

## Integration
- All pages use `useAppStore` from `@/stores/app-store`
- COFRE page uses `addCOFRETransaction()` and `addCOFRELead()` from store
- Awards page imports `BUSINESSES` from `@/data/mock-data`
- All pages use shadcn/ui components and lucide-react icons
- All pages use framer-motion for animations
- All pages are responsive (mobile-first)
- All pages return 200 status code
- ESLint passes with 0 errors (1 pre-existing warning in business-card.tsx)
