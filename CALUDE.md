# Diseño del proyecto — Web del equipo de fútbol amateur

Stack recomendado: **Next.js + Supabase + Vercel + Tailwind CSS**

---

## 0. Contexto del club

Este proyecto es para la **web nueva de la A.D. Cala Pozuelo**, un club de Pozuelo de Alarcón (Madrid).

- **Web actual**: https://adcalapozuelo.com/ (WordPress). Sirve de referencia de contenido y estructura, pero el objetivo es construir una versión nueva, más moderna y ligera, con el stack descrito en este documento.
- **Instagram**: [@ad_cala_pozuelo](https://www.instagram.com/ad_cala_pozuelo/) — nota: la web actual enlaza a una cuenta con nombre ligeramente distinto (`ad_calasanz_pozuelo`), probablemente una cuenta antigua; a efectos de este proyecto, la cuenta de referencia es `@ad_cala_pozuelo`, tal y como la ha indicado el club.

**Quiénes son:**
- Fundada en **1979**, es una agrupación deportiva de Pozuelo de Alarcón (Comunidad de Madrid), dada de alta en el registro de agrupaciones y clubes deportivos de la Comunidad de Madrid.
- Se define como una "gran familia" cuyo objetivo va más allá del deporte: enseñar a los niños, niñas y jóvenes a convivir, competir con deportividad y esforzarse, con **tolerancia cero a la violencia**, tanto en el deporte como en la vida diaria.
- Colabora con el Ayuntamiento de Pozuelo de Alarcón, que cede las instalaciones municipales (entrenan y compiten en el **Polideportivo El Pradillo**, Camino de las Huertas s/n).
- Han conseguido un ascenso importante a **3ª RFFE**, después de haber descendido de la misma categoría la temporada pasada. Este es un buen hito para destacar en la home / noticias de lanzamiento de la nueva web.

**Estructura deportiva actual** (referencia, no necesariamente a replicar entera en la v1 de la nueva web):
- Fútbol de competición con múltiples equipos por categoría: Senior (A/B), Juvenil (A/B/C), Cadete (A/B/C), Infantil (A/B/C), Alevín (A/B/C/D), Benjamín (A/B/C).
- Además de fútbol de competición, tienen un programa de **deporte escolar** y otras **iniciativas** del club.
- Secciones destacadas en la web actual: "Once ideal / Once de la semana", "Muro de los campeones", "Partidos de la jornada", "Resultados de la última jornada", "Últimas noticias", "Consejos de salud".
- Cuentan con un apartado de **"Colabora"** (patrocinadores/colaboradores) y un **"Área privada"** para socios/familias.

Este contexto es orientativo para mantener el tono, los valores (deporte con valores, familia, respeto) y la identidad visual (escudo, colores del club) a la hora de diseñar y redactar contenido para la nueva web. La estructura funcional concreta de la v1 sigue siendo la descrita en las secciones 1-5 de este documento, centrada en un solo equipo/plantilla y un panel de noticias simple para empezar.

---

## 1. Mapa del sitio (páginas)

### Zona pública

| Ruta | Contenido |
|---|---|
| `/` | Home: hero con nombre/escudo del equipo, últimos 3 resultados, próximo partido destacado, últimas 3 noticias, logos de patrocinadores principales |
| `/noticias` | Listado de todas las noticias (tipo blog, ver sección 4) |
| `/noticias/[slug]` | Detalle de una noticia |
| `/plantilla` | Ficha de todos los jugadores (foto, número, posición) |
| `/calendario` | Próximos partidos (fecha, hora, rival, lugar, competición) |
| `/resultados` | Partidos jugados + tabla de clasificación |
| `/galeria` | Álbumes de fotos por partido/evento |
| `/patrocinadores` | Logos y enlaces de los patrocinadores, por nivel (oro/plata/bronce si aplica) |
| `/contacto` | Formulario o datos de contacto + redes sociales |

### Zona privada (admin)

| Ruta | Contenido |
|---|---|
| `/admin/login` | Login (Supabase Auth) |
| `/admin` | Dashboard con accesos rápidos y resumen (nº noticias, próximo partido, etc.) |
| `/admin/noticias` | Listado + crear/editar/borrar noticias |
| `/admin/jugadores` | Listado + crear/editar/borrar jugadores |
| `/admin/partidos` | Listado + crear/editar/borrar partidos y resultados |
| `/admin/galeria` | Gestión de álbumes y fotos |
| `/admin/patrocinadores` | Gestión de patrocinadores |

Todas las rutas `/admin/*` están protegidas por middleware: si no hay sesión activa, redirige a `/admin/login`.

---

## 2. Esquema de base de datos (Supabase / Postgres)

Como acordamos, **todos los administradores tienen el mismo rol** (sin niveles de permisos), así que no hace falta una tabla de roles compleja: basta con la tabla de usuarios que da Supabase Auth (`auth.users`) + una tabla `profiles` simple.

Nota sobre idiomas (ver sección 7): los campos de texto que se muestran al público (`title`, `excerpt`, `content` de noticias; `bio` de jugadores; `caption` de galería; etc.) necesitan una versión en cada idioma soportado. Aquí se muestra el esquema base en español; en la sección 7 se explica cómo extenderlo a varios idiomas sin duplicar tablas.

```sql
-- Perfiles de administradores (vinculados a auth.users de Supabase)
create table profiles (
  id uuid references auth.users(id) primary key,
  full_name text,
  created_at timestamptz default now()
);

-- Noticias
create table news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,              -- resumen corto para las tarjetas
  content text not null,     -- cuerpo, en Markdown o HTML
  cover_image_url text,
  category text,             -- ej: 'Resultados', 'Club', 'Cantera'
  published boolean default false,
  published_at timestamptz,
  author_id uuid references profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Jugadores
create table players (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  squad_number int,
  position text,              -- 'Portero', 'Defensa', 'Centrocampista', 'Delantero'
  photo_url text,
  bio text,
  active boolean default true,
  created_at timestamptz default now()
);

-- Partidos
create table matches (
  id uuid primary key default gen_random_uuid(),
  opponent text not null,
  competition text,
  match_date timestamptz not null,
  location text,
  home_away text check (home_away in ('local','visitante')),
  status text check (status in ('programado','jugado','aplazado')) default 'programado',
  our_score int,
  opponent_score int,
  created_at timestamptz default now()
);

-- Clasificación (tabla de liga, se actualiza manualmente o se calcula)
create table standings (
  id uuid primary key default gen_random_uuid(),
  season text not null,        -- ej: '2025-2026'
  team_name text not null,
  played int default 0,
  won int default 0,
  drawn int default 0,
  lost int default 0,
  goals_for int default 0,
  goals_against int default 0,
  points int default 0,
  position int
);

-- Álbumes de fotos
create table gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  album_date date,
  cover_image_url text,
  created_at timestamptz default now()
);

create table gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references gallery_albums(id) on delete cascade,
  image_url text not null,
  caption text
);

-- Patrocinadores
create table sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text,
  website_url text,
  tier text,                  -- 'oro', 'plata', 'bronce', null si no aplica
  active boolean default true
);

-- Datos de contacto del club (fila única)
create table club_info (
  id int primary key default 1,
  address text,
  phone text,
  email text,
  instagram_url text,
  facebook_url text,
  x_url text
);
```

**Row Level Security (RLS):** activar en todas las tablas.
- Lectura pública (`select`): abierta a todos (`anon`) en todas las tablas.
- Escritura (`insert`/`update`/`delete`): solo usuarios autenticados (`authenticated`), sin distinción de rol, ya que todos los admins tienen el mismo nivel.

---

## 3. Diseño del panel de administrador

Estructura común para cada sección (`noticias`, `jugadores`, `partidos`, `galeria`, `patrocinadores`):

1. **Vista de listado**: tabla con las filas existentes, buscador simple, botón "+ Nuevo" arriba a la derecha, columnas de acciones (editar / borrar) en cada fila.
2. **Vista de formulario** (crear o editar): mismos campos que la tabla correspondiente en el esquema, con:
   - Subida de imágenes vía Supabase Storage (arrastrar y soltar o seleccionar archivo).
   - Selector de fecha para partidos y álbumes.
   - Editor de texto enriquecido (o Markdown simple) para el contenido de noticias.
   - Botón "Guardar" y "Cancelar".
   - Si hay varios idiomas activos (ver sección 7): pestañas o campos duplicados por idioma (ES / EN) dentro del mismo formulario, para que el admin rellene ambos textos sin salir de la pantalla.
3. **Confirmación antes de borrar** (modal simple "¿Seguro que quieres eliminar esto?").

**Dashboard (`/admin`)**: tarjetas resumen con accesos directos:
- "X noticias publicadas, Y en borrador" → enlace a `/admin/noticias`
- "Próximo partido: vs. [rival] el [fecha]" → enlace a `/admin/partidos`
- Acceso rápido: "+ Nueva noticia"

**Autenticación**: login simple con email + contraseña (Supabase Auth). Como todos los admins tienen el mismo rol, no hace falta pantalla de gestión de permisos — solo, opcionalmente, una lista de "quién tiene acceso" gestionada desde el propio panel de Supabase (no hace falta construirlo en la web).

El panel de admin también debe ser usable desde el móvil (ver sección 6): como mínimo, los listados y formularios tienen que poder consultarse y rellenarse desde un teléfono, aunque la prioridad de "mobile-first" es más alta en la zona pública.

---

## 4. Diseño de las noticias en la web pública

Propuesta: **formato blog con tarjetas**, es el que mejor combina buena lectura con mantenimiento sencillo desde el admin.

- **`/noticias` (listado)**: cuadrícula de tarjetas (2-3 columnas en escritorio, 1 en móvil). Cada tarjeta muestra imagen de portada, categoría (etiqueta pequeña de color), título, fecha y un resumen de 1-2 líneas (`excerpt`). Al hacer clic, lleva al detalle.
- **`/noticias/[slug]` (detalle)**: imagen de portada grande, título, fecha y categoría, cuerpo completo, y al final 2-3 tarjetas de "noticias relacionadas".
- **En el Home**: sección "Últimas noticias" con las 3 más recientes en el mismo formato de tarjeta, y un botón "Ver todas" hacia `/noticias`.

Esto es flexible: sirve igual para una crónica de partido, un anuncio del club o una noticia de cantera, solo cambia la `category`.

---

## 5. Siguientes pasos sugeridos para Claude Code

1. Inicializar proyecto Next.js + Tailwind.
2. Configurar proyecto Supabase (crear tablas del punto 2, activar RLS, configurar Storage para imágenes).
3. Configurar internacionalización (ES/EN) desde el principio (sección 7) — es mucho más costoso añadirlo después que integrarlo desde la base del proyecto.
4. Construir zona pública (páginas de la sección 1) consumiendo Supabase, con diseño mobile-first (sección 6).
5. Construir zona admin con autenticación y CRUDs (sección 3).
6. Desplegar en Vercel conectado a GitHub.

---

## 6. Diseño responsive (móvil)

El club se sigue principalmente desde el móvil (padres/madres y aficionados consultando resultados, noticias y fotos desde Instagram o WhatsApp), así que el sitio se construye **mobile-first**: se diseña primero la versión de teléfono y se amplía hacia tablet/escritorio, no al revés.

**Guías concretas para Claude Code:**

- Usar las utilidades responsive de Tailwind (`sm:`, `md:`, `lg:`) partiendo siempre de la clase base (móvil) y añadiendo variantes para pantallas más grandes.
- **Navegación**: menú de hamburguesa en móvil, con las secciones principales (Inicio, Noticias, Plantilla, Calendario, Resultados, Galería, Patrocinadores, Contacto); en escritorio, barra de navegación horizontal completa.
- **Cuadrículas de tarjetas** (noticias, plantilla, galería): 1 columna en móvil, 2 en tablet, 3 en escritorio.
- **Tablas** (clasificación, calendario): en móvil, o bien scroll horizontal contenido dentro de una tarjeta, o una versión alternativa en formato de "tarjeta apilada" (una tarjeta por partido/equipo en vez de fila de tabla), priorizando que no se rompa el diseño.
- **Imágenes**: siempre con tamaños responsive (`next/image` con `fill` o tamaños definidos), para que las fotos de jugadores/galería no se vean pixeladas ni descuadren el layout en pantallas pequeñas.
- **Botones y áreas táctiles**: tamaño mínimo cómodo para el dedo (aprox. 44x44px), especialmente en el panel de admin al editar/borrar desde el móvil.
- Probar siempre en al menos 3 anchos de referencia: ~375px (móvil pequeño), ~768px (tablet), ~1280px (escritorio).

---

## 7. Cambio de idioma (Español / Inglés)

La web debe soportar **español (idioma por defecto) e inglés**, con un selector de idioma visible (típicamente arriba a la derecha en el header, tipo "ES / EN").

**Enfoque técnico recomendado**: usar `next-intl` (librería de internacionalización para Next.js), con rutas prefijadas por idioma:

- `/es/...` para español (o `/` si se configura español como locale por defecto sin prefijo)
- `/en/...` para inglés

Esto permite:
- Que Google indexe ambas versiones por separado (mejor SEO).
- Compartir un enlace directo a la versión en inglés de una noticia, por ejemplo.

**Qué se traduce y qué no:**

| Tipo de contenido | ¿Se traduce? | Cómo |
|---|---|---|
| Textos fijos de la interfaz (menú, botones, etiquetas tipo "Ver más", "Próximo partido") | Sí | Ficheros de traducción estáticos (`es.json` / `en.json`) que gestiona `next-intl`, no hace falta tocar la base de datos |
| Noticias (`title`, `excerpt`, `content`) | Sí | Añadir columnas `title_en`, `excerpt_en`, `content_en` (o una tabla `news_translations` si se prefiere normalizar) — ver detalle abajo |
| Nombres de jugadores, rivales, patrocinadores | No | Son nombres propios, iguales en ambos idiomas |
| Posición de jugador, categoría de noticia | Sí | Mismo enfoque que las noticias, o mapear con un diccionario fijo si son pocas opciones (ej. `'Portero'` → `'Goalkeeper'`) |

**Opción sencilla para el esquema de noticias** (evita crear tablas nuevas, recomendable para el tamaño de este proyecto):

```sql
alter table news
  add column title_en text,
  add column excerpt_en text,
  add column content_en text;
```

En el admin, el formulario de "Nueva noticia" tiene dos pestañas o dos bloques de campos (Español / English); si el campo en inglés queda vacío, la web pública puede mostrar el contenido en español como alternativa (fallback), para no bloquear la publicación si todavía no hay traducción lista.

**Selector de idioma**: componente simple en el header, visible en escritorio y dentro del menú de hamburguesa en móvil, que cambia el prefijo de la URL (`/es/...` ↔ `/en/...`) manteniendo la misma página.

**Nota de alcance**: recomiendo lanzar la v1 con el selector de idioma ya montado (aunque solo sea para textos de interfaz) y traducir contenido de noticias progresivamente, en vez de bloquear el lanzamiento a tener todo traducido desde el primer día.

---

## 8. Información adicional

- El club acaba de cambiar de escudo. El archivo `.png` del escudo nuevo se referenciará aquí en cuanto se adjunte (pendiente de subir); mientras tanto, usar el escudo actual de la web (`ESCUDO-ALCALA-POZUELO.png`) como placeholder en el desarrollo, dejando preparado el hueco para sustituirlo fácilmente (un único archivo de logo referenciado desde el header y el favicon, para no tener que tocar varios sitios cuando llegue el definitivo).