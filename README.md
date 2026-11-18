# AMB Barbería 360 Querétaro

Landing page de la escuela de barbería de la **Asociación Mexicana de Barbería (AMB)** en Querétaro.

- **Producción:** https://ambbarberia.mx
- **Vercel:** https://amb-barber-360-qro.vercel.app

## Stack

React 18 + TypeScript, Vite, Tailwind CSS, componentes base de shadcn/ui (Radix), Framer Motion y Embla Carousel.

## Desarrollo local

```sh
npm install
npm run dev      # http://localhost:8080  (en Windows también: start-server.bat)
npm run build    # genera /dist con el HTML de cada página pre-generado
npm run lint
```

## SEO, GEO y AEO

- **HTML pre-generado:** `npm run build` compila la app y luego `scripts/prerender.mjs` genera el HTML completo
  de cada ruta (`src/routes.ts`), el `404.html` y el `sitemap.xml`. Así Google y las IAs (ChatGPT, Claude,
  Perplexity), que no ejecutan JavaScript, leen todo el contenido. El navegador "hidrata" ese HTML.
- **Datos estructurados:** `src/lib/schema.ts` (organización, curso, FAQ, migas de pan). Un solo nombre:
  "AMB Asociación Mexicana de Barbería". `sameAs` solo lleva perfiles propios.
- **Página nueva:** agrégala en `src/routes.ts`, en `src/data/site-links.ts` (footer) y en `public/llms.txt`.
- **Para IAs:** `public/llms.txt` y `public/robots.txt`.

## Publicación

Cada push a `main` se publica automáticamente en Vercel. Las ramas generan una URL de vista previa.

## Próximos grupos y precios (sin tocar código)

Ventas edita la hoja de Google **"AMB Web — Próximos grupos y precios"** (Drive de AMB), pestañas `Grupos` y `Precios`.
La página la lee en cada visita (los cambios tardan de 1 a 5 minutos). La hoja debe estar compartida como
*Cualquier persona con el enlace → Lector*. Si no se puede leer, se usan los precios de respaldo de
`fallbackPrices` en `src/data/landing-page.ts`.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos, precios, FAQ, testimonios, galería, links y datos SEO (JSON-LD) | `src/data/landing-page.ts` |
| Orden de las secciones | `src/pages/Home.tsx` |
| Cada sección | `src/components/sections/` |
| Navbar y footer (dirección, teléfono, horario) | `src/components/layout/` |
| Eventos del Pixel de Meta y Google Analytics | `src/lib/pixel.ts` |
| Mensajes de WhatsApp de cada botón | `src/lib/whatsapp.ts` |
| Aviso de privacidad | `src/pages/PrivacyNotice.tsx` |
| Meta tags base, Pixel de Meta, Google Analytics | `index.html` |
| Imágenes | `public/images/` (logos y certificados en `public/images/brand/`) |

## Otras carpetas

- `docs/marketing/` — documentos de estrategia y copy (no forman parte del sitio).
- `skills/` — instrucciones para agentes de IA (revisión de contenido y QA).
