import { SITE_URL } from "@/lib/schema";

/** Schema de artículo para las guías. */
export function articleSchema(opts: { path: string; headline: string; description: string; datePublished: string; dateModified: string }) {
    return {
        "@type": "Article",
        headline: opts.headline,
        description: opts.description,
        inLanguage: "es-MX",
        mainEntityOfPage: `${SITE_URL}${opts.path}`,
        datePublished: opts.datePublished,
        dateModified: opts.dateModified,
        image: `${SITE_URL}/og-image.jpg`,
        author: { "@id": `${SITE_URL}/#organizacion` },
        publisher: { "@id": `${SITE_URL}/#organizacion` },
    };
}
