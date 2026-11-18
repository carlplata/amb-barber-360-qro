import { faqs, fallbackPrices, googleReviews, whatsappNumber } from "@/data/landing-page";

/**
 * Datos estructurados (schema.org / JSON-LD) que leen Google y las IAs.
 * Un solo nombre de entidad en todos lados: "AMB Asociación Mexicana de Barbería".
 * sameAs = SOLO perfiles propios de AMB.
 */
export const SITE_URL = "https://ambbarberia.mx";
export const ORG_NAME = "AMB Asociación Mexicana de Barbería";
const ORG_ID = `${SITE_URL}/#organizacion`;
const COURSE_ID = `${SITE_URL}/#curso-barberia`;

const address = {
    "@type": "PostalAddress",
    streetAddress: "C. del Puente de Alvarado 102, Col. Carretas",
    addressLocality: "Santiago de Querétaro",
    addressRegion: "Querétaro",
    postalCode: "76050",
    addressCountry: "MX",
};

export const organization = {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: ORG_NAME,
    alternateName: ["AMB", "Asociación Mexicana de Barbería", "AMB Barbería 360", "Escuela de Barbería AMB Querétaro"],
    legalName: "AMB, S.A. de C.V.",
    description:
        "Escuela de barbería en Querétaro con RVOE y registro STPS. Curso de barbería desde cero de 25 clases, práctica con modelos reales, 5 certificaciones y Módulo Emprendedor.",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/brand/logo-amb.png`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: "+52 442 364 3964",
    email: "soybarberoamb@gmail.com",
    address,
    geo: { "@type": "GeoCoordinates", latitude: 20.5944562, longitude: -100.3750202 },
    hasMap: googleReviews.url,
    areaServed: { "@type": "City", name: "Santiago de Querétaro" },
    openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "19:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "08:00", closes: "16:00" },
    ],
    priceRange: "$$",
    paymentAccepted: "Efectivo, tarjeta de crédito, tarjeta de débito",
    contactPoint: {
        "@type": "ContactPoint",
        contactType: "Informes e inscripciones",
        telephone: "+52 442 364 3964",
        url: `https://wa.me/${whatsappNumber}`,
        availableLanguage: "es",
    },
    sameAs: [
        "https://instagram.com/asociacionmexicanadebarberia",
        "https://facebook.com/asociacionmexicanadebarberia",
        "https://www.tiktok.com/@escueladebarberiaamb",
        googleReviews.url,
    ],
};

const perClass = Math.min(...fallbackPrices.filter((p) => /clase/i.test(p.plan)).map((p) => p.price));

export const course = {
    "@type": "Course",
    "@id": COURSE_ID,
    name: "Curso de Barbería Profesional desde Cero (Barbería 360°)",
    description:
        "Curso presencial de barbería en Querétaro: 25 clases con práctica en modelos reales, de fundamentos a fades y técnicas avanzadas, más Módulo Emprendedor para abrir tu propia barbería.",
    provider: { "@id": ORG_ID },
    inLanguage: "es-MX",
    educationalLevel: "Principiante",
    numberOfCredits: 25,
    teaches: ["Corte a tijera", "Corte con máquina", "Fades y desvanecidos", "Barba y perfilado", "Técnicas avanzadas", "Emprendimiento de barbería"],
    educationalCredentialAwarded: [
        { "@type": "EducationalOccupationalCredential", name: "Reconocimiento de Validez Oficial de Estudios (RVOE)", credentialCategory: "Certificado oficial" },
        { "@type": "EducationalOccupationalCredential", name: "Constancia con registro ante la STPS", credentialCategory: "Constancia de competencias laborales" },
        { "@type": "EducationalOccupationalCredential", name: "Diploma AMB Asociación Mexicana de Barbería", credentialCategory: "Diploma" },
        { "@type": "EducationalOccupationalCredential", name: "Certificación de higiene Barbicide®", credentialCategory: "Certificación" },
        { "@type": "EducationalOccupationalCredential", name: "Constancia Fundación Carlos Slim", credentialCategory: "Constancia" },
        { "@type": "EducationalOccupationalCredential", name: "Certificado Amos Academy", credentialCategory: "Certificado" },
    ],
    offers: {
        "@type": "Offer",
        category: "Pago por clase",
        price: perClass,
        priceCurrency: "MXN",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#pricing`,
    },
    hasCourseInstance: [
        {
            "@type": "CourseInstance",
            name: "Modalidad intensiva de 3 meses",
            courseMode: "Onsite",
            courseWorkload: "P3M",
            courseSchedule: { "@type": "Schedule", repeatFrequency: "P1W", repeatCount: 13, byDay: ["Monday", "Wednesday", "Tuesday", "Thursday"] },
            location: { "@id": ORG_ID },
        },
        {
            "@type": "CourseInstance",
            name: "Modalidad de fin de semana de 6 meses",
            courseMode: "Onsite",
            courseWorkload: "P6M",
            courseSchedule: { "@type": "Schedule", repeatFrequency: "P1W", repeatCount: 25, byDay: ["Saturday", "Sunday"] },
            location: { "@id": ORG_ID },
        },
    ],
};

export function faqPage(items: { question: string; answer: string }[]) {
    return {
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Inicio", path: "/" }, ...items].map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            item: `${SITE_URL}${it.path}`,
        })),
    };
}

/** Envuelve uno o varios nodos en un @graph. La organización va siempre. */
export function graph(...nodes: object[]) {
    return { "@context": "https://schema.org", "@graph": [organization, ...nodes] };
}

/** Schema de la página principal. */
export const homeSchema = graph(course, faqPage(faqs));
