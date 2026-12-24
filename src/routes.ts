import type { ComponentType } from "react";
import Home from "./pages/Home";
import PrivacyNotice from "./pages/PrivacyNotice";
import CursoSabatino from "./pages/CursoSabatino";
import CursoEstilistas from "./pages/CursoEstilistas";
import CursosMaster from "./pages/CursosMaster";
import CuantoCuestaCurso from "./pages/guias/CuantoCuestaCurso";
import CuantoGanaBarbero from "./pages/guias/CuantoGanaBarbero";
import ComoAbrirBarberia from "./pages/guias/ComoAbrirBarberia";

/**
 * Todas las páginas del sitio. Cada una se pre-genera como HTML estático al compilar
 * (scripts/prerender.mjs) y se agrega al sitemap. Para una página nueva: agrégala aquí,
 * en src/data/site-links.ts (enlaces del footer) y en public/llms.txt.
 */
export interface SiteRoute {
  path: string;
  Component: ComponentType;
  /** Prioridad en sitemap.xml */
  priority: number;
  /** Página con noindex: se prerenderiza pero no va al sitemap */
  noindex?: boolean;
}

export const routes: SiteRoute[] = [
  { path: "/", Component: Home, priority: 1.0 },
  { path: "/curso-barberia-sabatino", Component: CursoSabatino, priority: 0.9 },
  { path: "/curso-barberia-para-estilistas", Component: CursoEstilistas, priority: 0.9 },
  { path: "/cursos-master", Component: CursosMaster, priority: 0.8 },
  { path: "/guias/cuanto-cuesta-un-curso-de-barberia-en-queretaro", Component: CuantoCuestaCurso, priority: 0.7 },
  { path: "/guias/cuanto-gana-un-barbero-en-queretaro", Component: CuantoGanaBarbero, priority: 0.7 },
  { path: "/guias/como-abrir-una-barberia-en-queretaro", Component: ComoAbrirBarberia, priority: 0.7 },
  { path: "/aviso-de-privacidad", Component: PrivacyNotice, priority: 0.2, noindex: true },
];
