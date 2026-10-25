# SOCIAL FINDER 🇨🇴

> Plataforma y marketplace para descubrir negocios locales reales que venden por Instagram y WhatsApp, con validación de confianza y el protocolo de acuerdos y pagos protegidos **COFRE**.

---

## 🚀 Tecnologías Principales

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router + Turbopack)
- **Lenguaje:** TypeScript 5
- **Estilos:** Tailwind CSS 4 + Shadcn/ui + Radix UI + Framer Motion
- **ORM & Base de Datos:** Prisma ORM con SQLite / PostgreSQL
- **Gestión de Estado:** Zustand (con sincronización de cookies seguras y sanitización de sesión)
- **Seguridad:** Middleware de aislamiento de rutas administrativas, cabeceras HTTP de defensa en profundidad y modo seguro de accesos demo.

---

## 🔒 Arquitectura de Seguridad Implementada

1. **Aislamiento de Rutas Administrativas (`src/middleware.ts`)**:
   - Protección a nivel de servidor de `/admin-demo` y `/dashboard`.
   - Bloqueo de accesos no autorizados mediante validación de cookies `sf_auth_session` y roles `admin` / `seller`.
   - Desactivación estricta de rutas de demostración en entornos productivos salvo configuración explícita.

2. **Cabeceras de Seguridad HTTP (`next.config.ts`)**:
   - `Strict-Transport-Security` (HSTS) habilitado con pre-carga.
   - `X-Frame-Options: DENY` (prevención de Clickjacking).
   - `X-Content-Type-Options: nosniff` (mitigación de MIME-sniffing).
   - `Referrer-Policy: strict-origin-when-cross-origin`.
   - `Permissions-Policy` restrictiva para periféricos (cámara, micrófono, geolocalización).

3. **Almacenamiento Seguro de Sesiones**:
   - `localStorage` contiene únicamente identificadores mínimos públicos sin tokens ni datos sensibles.
   - Sincronización de credenciales de navegación con directivas `SameSite=Lax` y bandera `Secure` en HTTPS.

4. **Entorno de Demostración Controlado**:
   - Ocultamiento y desactivación de accesos directos demo cuando `process.env.NODE_ENV === 'production'`.

---

## 📁 Estructura del Proyecto

```plaintext
SocialFinder/
├── prisma/
│   └── schema.prisma        # Modelos: User, Business, Review, COFRETransaction, Lead
├── src/
│   ├── app/
│   │   ├── api/             # Endpoints REST (/api/businesses, /api/cofre)
│   │   ├── explorar/        # Catálogo, búsqueda y filtrado de negocios
│   │   ├── cofre/           # Protocolo COFRE y simulador de acuerdos
│   │   ├── dashboard/       # Panel de métricas para vendedores verificados
│   │   ├── admin-demo/      # Panel de administración supervisado
│   │   ├── login/           # Autenticación segura y accesos por rol
│   │   ├── layout.tsx       # Layout global con metadatos OpenGraph y canonical
│   │   └── page.tsx         # Página principal y vitrina de marketplace
│   ├── components/
│   │   ├── shared/          # Header, Footer, BottomNav, BusinessCard, COFREBadge
│   │   └── ui/              # Componentes base Shadcn / Radix
│   ├── lib/
│   │   ├── prisma.ts        # Singleton de conexión Prisma Client
│   │   ├── types.ts         # Definiciones TypeScript de entidades
│   │   └── utils.ts         # Formateadores (COP), utilidades de clases
│   ├── middleware.ts        # Middleware de seguridad y control de acceso
│   └── stores/
│       └── app-store.ts     # Store central Zustand con cookies sincronizadas
└── tests/                   # Pruebas automatizadas de flujos críticos
```

---

## 🛠️ Instalación y Uso Local

### 1. Clonar el repositorio y acceder
```bash
git clone https://github.com/tu-usuario/socialfinder.git
cd SocialFinder
```

### 2. Instalar dependencias
```bash
npm install --legacy-peer-deps
```

### 3. Configurar variables de entorno (`.env`)
```env
DATABASE_URL="file:./db/dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_ENABLE_DEMO="true"
```

### 4. Inicializar la base de datos con Prisma
```bash
npx prisma generate
npx prisma db push
```

### 5. Iniciar el servidor de desarrollo
```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🧪 Ejecución de Pruebas Automatizadas

```bash
npm test
```
Las pruebas cubren:
- Verificación del middleware y redirecciones de seguridad.
- Flujo de creación de negocios vía API Prisma.
- Creación y validación de transacciones bajo el protocolo COFRE.

---

## 📄 Licencia

Este proyecto está bajo licencia MIT. Desarrollado para potenciar el comercio seguro y formalización en Colombia.
