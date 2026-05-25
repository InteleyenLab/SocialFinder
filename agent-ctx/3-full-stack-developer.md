# Task ID: 3 — full-stack-developer

## Task: Update header navigation, demo notice, and bottom nav

### Summary of Changes

1. **Header (`src/components/shared/header.tsx`)**
   - NAV_LINKS updated: `Buscar` → `Explorar`, `Academia/GraduationCap` → `Premios/Trophy`
   - Added `Trophy` to lucide-react imports (removed `GraduationCap`)
   - Desktop search button text: "Buscar negocios" → "Explorar negocios"
   - Mobile search link text: "Buscar negocios" → "Explorar negocios"

2. **Bottom Nav (`src/components/shared/bottom-nav.tsx`)**
   - Complete rewrite with social feel:
     - Inicio (Home) → /
     - Explorar (Search) → /buscar
     - Registrar (PlusCircle, elevated teal circle) → /registro
     - Premios (Trophy, amber accent) → /premios
     - Perfil (User) → /login or /dashboard if logged in
   - Registrar gets special elevated circular button with teal background + shadow
   - Premios uses amber-500 color scheme

3. **Demo Notice (`src/components/shared/demo-notice.tsx`)**
   - Background: `bg-gradient-to-r from-sf-violet/5 via-sf-blue/5 to-sf-teal/5`
   - Border: `border-sf-violet/10`
   - Text: `text-muted-foreground` (subtle, not bright blue)
   - Icon: `Info` instead of `Sparkles`
   - Default message: "Piloto MVP · Precios referenciales · Durante esta etapa no se realizan cobros"
   - Dismiss button: muted colors, subtle hover

4. **Bloque Check**
   - No visible "Bloque" text found in src/ — only "BLOCK" in JSX comments (not user-facing)

5. **Lint Fix**
   - Fixed pre-existing `react-hooks/set-state-in-effect` error in `premios/page.tsx`
   - Moved localStorage gala votes init from useEffect+setState to useState initializer

### Verification
- `bun run lint` → zero errors
- Dev server compiles successfully
