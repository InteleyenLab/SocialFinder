# Task 2 - Frontend Dev: Promotional Ad Slots in Explorar Page

## Task
Add promotional advertising slots between rows of business profile cards in the Explorar page for businesses with paid subscriptions (Pro and Empresarial plans).

## Implementation

### AdCard Component
- Created as a local component within `src/app/explorar/page.tsx`
- Horizontal banner-style layout with "Patrocinado" badge + Sparkles icon
- Left side: cover thumbnail + avatar (desktop) / avatar only (mobile)
- Center: business name, category badge, city, trust score, rating, short description
- Right side: "Conocer más" CTA button (desktop) / full-width CTA (mobile)
- Plan badges (Empresarial/Pro) shown next to Patrocinado badge
- Subtle gradient background (sf-blue/5 to sf-teal/5) with sf-blue/20 border
- Responsive design: adapts layout for mobile/tablet/desktop

### Ad Interleaving Logic
- Added `adBusinesses` useMemo: filters Pro/Empresarial businesses, sorted by trust score
- Added `gridItems` useMemo with discriminated union type `GridItem`:
  - `{ type: 'business', business, index }` for regular cards
  - `{ type: 'ad', business, adIndex }` for ad cards
- Ads inserted after every 6th card (every 2 rows of 3), only if more results follow
- Ad cards span full width: `col-span-1 sm:col-span-2 lg:col-span-3`
- Cycles through adBusinesses if more ad slots than available businesses

### Grid Rendering
- Replaced `filtered.map()` with `gridItems.map()` for proper interleaving
- Business items use `business.id` as key
- Ad items use `ad-${adIndex}` as key
- All existing functionality preserved

## Files Modified
- `src/app/explorar/page.tsx` — Added AdCard component, adBusinesses/gridItems memos, updated grid rendering

## Verification
- Lint passes with zero errors
- Dev server compiles cleanly
