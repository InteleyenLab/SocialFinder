# Task 3 - Full Stack Developer - Component Field Migration

## Task
Update ALL components that reference old Business type fields to use the new fields.

## Key Changes Made
1. **hasCOFRE: boolean → cofreStatus: 'active' | 'requested' | 'none'**
2. **plan: 'free' | 'pro' | 'premium' → plan: 'gratis' | 'pro' | 'empresarial'**
3. **photos: string[] → feed: string[] + coverImage: string**
4. **New fields added**: logo, horario, metodosPago, metodosEntrega
5. **Badge name**: 'Premium' → 'Empresarial'

## Files Updated
- `/src/data/mock-data.ts` - All 50 businesses updated with new field structure
- `/src/components/shared/business-card.tsx` - cofreStatus, plan names
- `/src/components/shared/cofre-badge.tsx` - Complete rewrite for CofreStatus prop
- `/src/components/shared/search-bar.tsx` - COFRE filter logic
- `/src/app/page.tsx` - COFRE count filter
- `/src/app/negocio/[slug]/page.tsx` - Gallery, COFRE section, sidebar info, badge colors
- `/src/app/dashboard/page.tsx` - Plan default value
- `/src/app/planes/page.tsx` - Complete rewrite with new plan names and prices
- `/src/app/premios/page.tsx` - Badge names, cofreStatus
- `/src/app/admin-demo/page.tsx` - PlanBadge, COFRE column

## Verification
- `bun run lint` → Zero errors
- All routes HTTP 200
- No references to hasCOFRE, .photos, plan==='free', plan==='premium' remain
