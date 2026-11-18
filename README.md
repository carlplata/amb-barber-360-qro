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
npm run build    # genera /dist
npm run lint
```

## Publicación

Cada push a `main` se publica automáticamente en Vercel. Las ramas generan una URL de vista previa.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos, precios, FAQ, testimonios, galería, links y datos SEO (JSON-LD) | `src/data/landing-page.ts` |
| Orden de las secciones | `src/pages/Home.tsx` |
| Cada sección | `src/components/sections/` |
| Navbar y footer (dirección, teléfono, horario) | `src/components/layout/` |
| Eventos del Pixel de Meta | `src/lib/pixel.ts` |
| Meta tags base, Pixel de Meta | `index.html` |
| Imágenes | `public/images/` (logos y certificados en `public/images/brand/`) |

## Otras carpetas

- `docs/marketing/` — documentos de estrategia y copy (no forman parte del sitio).
- `skills/` — instrucciones para agentes de IA (revisión de contenido y QA).
