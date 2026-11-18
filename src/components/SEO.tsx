import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://ambbarberia.mx/';
const SITE_NAME = 'AMB Asociación Mexicana de Barbería';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  schema?: Record<string, unknown>;
  children?: ReactNode;
}

export const SEO = ({
  title = 'Curso de Barbería en Querétaro | 5 Certificaciones + Bolsa de Trabajo',
  description = 'Aprende Barbería en 3 meses o Sabatinos. 5 Certificaciones Oficiales, Bolsa de Trabajo y Especialización para Estilistas. ¡Clase Muestra Gratis en Querétaro!',
  keywords,
  canonical = SITE_URL,
  image = `${SITE_URL}og-image.jpg`,
  type = 'website',
  schema,
  children,
}: SEOProps) => (
  <Helmet>
    <title>{title}</title>
    <meta name="description" content={description} />
    {keywords && <meta name="keywords" content={keywords} />}
    <link rel="canonical" href={canonical} />
    {children}

    {/* Open Graph / Facebook / WhatsApp */}
    <meta property="og:type" content={type} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta property="og:url" content={canonical} />
    <meta property="og:site_name" content={SITE_NAME} />
    <meta property="og:locale" content="es_MX" />

    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />

    {/* Structured Data (JSON-LD) */}
    {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
  </Helmet>
);
