import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCTA } from "@/components/ui/StickyCTA";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useWhatsAppUrl, type WhatsAppIntent } from "@/lib/whatsapp";
import { pixelTrackers } from "@/lib/pixel";
import { SITE_URL } from "@/lib/schema";

interface ContentPageProps {
    path: string;
    /** <title> (máx. ~60 caracteres) */
    title: string;
    /** meta description (máx. ~160 caracteres) */
    description: string;
    /** Migas de pan visibles */
    breadcrumb: string;
    h1: string;
    /** Primer párrafo: la respuesta directa (es lo que citan Google y las IAs). */
    lead: string;
    /** Datos clave en viñetas */
    facts?: string[];
    cta: { label: string; intent: WhatsAppIntent; extra?: string };
    schema: Record<string, unknown>;
    children?: ReactNode;
}

/** Plantilla para páginas por intención de búsqueda y guías. */
export function ContentPage({ path, title, description, breadcrumb, h1, lead, facts, cta, schema, children }: ContentPageProps) {
    const url = useWhatsAppUrl(cta.intent, cta.extra);
    return (
        <div className="min-h-screen bg-black text-white">
            <SEO title={title} description={description} canonical={`${SITE_URL}${path}`} schema={schema} />
            <Navbar />
            <header className="pt-28 pb-12 sm:pt-36 sm:pb-16 bg-gradient-to-b from-neutral-900 to-black">
                <div className="max-w-3xl mx-auto px-4">
                    <nav aria-label="Migas de pan" className="text-xs text-neutral-500 mb-4">
                        <Link to="/" className="hover:text-white">Inicio</Link> <span aria-hidden="true">/</span> {breadcrumb}
                    </nav>
                    <h1 className="font-heading font-black text-3xl sm:text-5xl leading-tight mb-5 gradient-text">{h1}</h1>
                    <p className="text-lg sm:text-xl text-neutral-200 leading-relaxed mb-6">{lead}</p>
                    {facts && (
                        <ul className="grid sm:grid-cols-2 gap-2 mb-8">
                            {facts.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-neutral-300">
                                    <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-primary" /> {f}
                                </li>
                            ))}
                        </ul>
                    )}
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => pixelTrackers.trackWhatsApp(`page${path}`, cta.label)}
                        className="inline-flex items-center gap-2 btn-primary px-6 py-3"
                    >
                        <WhatsAppIcon className="w-5 h-5" /> {cta.label}
                    </a>
                </div>
            </header>
            {children}
            <Footer />
            <StickyCTA />
        </div>
    );
}

/** Bloque de texto para guías (artículo). */
export function Article({ children }: { children: ReactNode }) {
    return (
        <article className="max-w-3xl mx-auto px-4 py-12 text-neutral-300 leading-relaxed [&_h2]:text-white [&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-white [&_h3]:font-bold [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_li]:mb-1 [&_a]:text-primary [&_a]:underline [&_table]:w-full [&_table]:mb-6 [&_th]:text-left [&_th]:text-white [&_th]:border-b [&_th]:border-white/20 [&_th]:py-2 [&_td]:border-b [&_td]:border-white/10 [&_td]:py-2 [&_td]:pr-4">
            {children}
        </article>
    );
}
