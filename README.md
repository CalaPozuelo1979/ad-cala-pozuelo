# A.D. Cala Pozuelo

Web oficial de la A.D. Cala Pozuelo, club de fútbol amateur de Pozuelo de Alarcón (Madrid) fundado en 1979. Sitio público bilingüe (ES/EN) con noticias, plantilla, calendario, resultados, galería y patrocinadores, más un panel de administración para gestionar todo el contenido.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript, Turbopack)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Postgres, Auth, Storage)
- [next-intl](https://next-intl.dev) (ES por defecto sin prefijo, EN en `/en`)
- [framer-motion](https://www.framer.com/motion/) para animaciones

## Desarrollo local

Requiere las variables de entorno de Supabase. Copia el ejemplo y rellénalo:

```bash
cp .env.local.example .env.local
```

`.env.local` solo debe contener `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (la anon key, nunca la service_role key).

Arranca el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros scripts:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # eslint
```

## Estructura

- `src/app/[locale]/` — sitio público (páginas por locale vía next-intl)
- `src/app/admin/` — panel de administración (login + CRUD de noticias, jugadores, partidos, galería, patrocinadores)
- `src/lib/supabase/` — clientes de Supabase (browser/server/proxy) y queries
- `supabase/schema.sql` — esquema completo de la base de datos (tablas, RLS, bucket de storage)
- `messages/{es,en}.json` — textos traducidos

## Despliegue

Pensado para desplegar en [Vercel](https://vercel.com). Variables de entorno necesarias en el proyecto de Vercel:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

El usuario de administración se crea directamente desde el panel de Supabase (Authentication → Users), no hay registro público.
