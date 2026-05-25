# Task 2: Redesign /negocio/[slug]/page.tsx

## Agent: full-stack-developer

## Summary
Made 6 targeted enhancements to the business profile page to transform it from a directory listing feel to a living social commercial profile.

## Changes Made

### 1. Bio Section (new)
- Added between metrics row and action buttons
- `line-clamp-2` with "Ver más"/"Ver menos" expandable
- Clickable hashtag pills (`text-sf-blue`)
- Website link with Globe + ExternalLink icons

### 2. Feed Tab (redesigned)
- Replaced flat 3-column grid with mixed social feed layout
- Every 3rd post: Featured card with caption overlay, like/comment interaction buttons, bookmark
- Other 2 posts: Compact 2-column grid pair with hover overlay
- Pre-computed groups via IIFE to avoid rendering duplicates
- `likedPosts` state + `toggleLike` function for interactive hearts

### 3. Video/Reel Cards (enhanced)
- TikTok-like with business name overlay + mini avatar (top-left)
- "Tendencia" flame badge on top 3 videos (red bg)
- "Reel" badge with backdrop blur
- Animated play button via `motion.div` whileHover/whileTap
- Caption overlay at bottom with gradient
- View/like counts with K/M formatting via `formatViews()`
- 8 demo reel captions in `REEL_CAPTIONS` array

### 4. Reviews (enhanced)
- Gradient avatars with white initials (6 gradient pairs via `AVATAR_GRADIENTS`)
- Verification tags rotating via `REVIEW_TAGS`: Compra verificada, Contacto por WhatsApp, COFRE piloto, Cliente recurrente
- "Recomendado" badge with ThumbsUp on every 3rd review

### 5. Mobile Bottom Action Bar (enhanced)
- 5-button layout: WhatsApp, Instagram, Facebook, TikTok, COFRE/Share
- Each button: icon + 9px label, brand-colored per platform
- `justify-around` with `flex-col items-center`
- COFRE shown when active, otherwise Share

### 6. Desktop Sidebar Conversion Panel (new)
- `sticky top-20` positioning (was `top-4`)
- Contactar section: WhatsApp button
- Simular COFRE button (when active)
- Separator
- Horario with open/closed status icon
- Métodos de pago compact chips (max 4 + "+N")
- "Ver disponibilidad" link with Eye + ExternalLink
- Trust Score Card preserved below

## Files Modified
- `/src/app/negocio/[slug]/page.tsx` (1188 → 1434 lines)

## New State/Helpers
- `bioExpanded` state (boolean)
- `likedPosts` state (Set<string>)
- `toggleLike()` function
- `formatViews()` helper (K/M formatting)
- `REEL_CAPTIONS` array (8 demo captions)
- `AVATAR_GRADIENTS` array (6 gradient pairs)
- `REVIEW_TAGS` array (4 tag objects with label+color)
- New imports: ThumbsUp, Flame, ExternalLink

## Lint Status
- Zero errors
- Page returns 200
