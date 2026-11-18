export const whatsappNumber = "5214423643964";
export const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

export const benefits = [
    { icon: "✂️", title: "Más Práctica que Nadie", description: "Entrenamiento práctico intensivo para dominar el oficio" },
    { icon: "🧑‍🏫", title: "Instructores Expertos", description: "Aprende de los mejores barberos de Querétaro" },
    { icon: "🏅", title: "5 Certificaciones Oficiales", description: "Tu título con valor curricular real" },
    { icon: "💼", title: "Conecta con Empleo", description: "Acceso directo a las mejores barberías" },
    { icon: "📦", title: "Tu Equipo al Mejor Precio", description: "Descuentos de por vida en herramientas" },
    { icon: "📍", title: "Ubicación Premium", description: "A un paso de Los Arcos de Querétaro" },
    { icon: "👥", title: "Grupos Pequeños", description: "Atención personalizada (Máx 15 alumnos)" },
];

export interface PricePlan {
    modality: "3 meses" | "6 meses";
    plan: string;
    price: number;
    label: string;
    detail: string;
    featured: boolean;
}

/**
 * Precios de respaldo. Los precios vigentes se editan en Google Sheets
 * (pestaña "Precios"); estos solo se usan si la hoja no se puede leer.
 */
export const fallbackPrices: PricePlan[] = [
    { modality: "3 meses", plan: "Por clase", price: 360, label: "", detail: "Pagas solo el día que asistes", featured: false },
    { modality: "3 meses", plan: "Quincenal", price: 1288, label: "8% de descuento", detail: "", featured: false },
    { modality: "3 meses", plan: "Mensual", price: 2400, label: "14% de descuento", detail: "", featured: false },
    { modality: "3 meses", plan: "Contado", price: 10500, label: "20% de descuento", detail: "Incluye inscripción y titulación", featured: true },
    { modality: "6 meses", plan: "Por clase", price: 360, label: "", detail: "Pagas solo el día que asistes", featured: false },
    { modality: "6 meses", plan: "Mensual", price: 1200, label: "14% de descuento", detail: "", featured: false },
    { modality: "6 meses", plan: "Contado", price: 10500, label: "20% de descuento", detail: "Incluye inscripción y titulación", featured: true },
];

/** Temario del curso Barbería 360°: 25 clases (según el Classroom "Curso Maestro en Orden"). */
export const curriculum = [
    {
        module: "Fundamentos",
        classes: "3 clases",
        icon: "📚",
        topics: ["Historia de la barbería y manejo de la silla", "Herramientas de trabajo y su uso", "Protocolo de servicio al cliente"],
    },
    {
        module: "Tijera y corte clásico",
        classes: "3 clases",
        icon: "✂️",
        topics: ["Corte a tijera seccionado", "Desvanecido a tijera", "Corte escolar clásico con máquina"],
    },
    {
        module: "Barba",
        classes: "2 clases",
        icon: "🧔",
        topics: ["Tipos de barba, barba y ceja clásica", "Examen del primer bloque"],
    },
    {
        module: "Cortes modernos",
        classes: "5 clases",
        icon: "💈",
        topics: ["Corte escolar moderno", "Mohicano / Mohawk", "Taper y barba desvanecida", "Examen del segundo bloque"],
    },
    {
        module: "Fades",
        classes: "5 clases",
        icon: "🔥",
        topics: ["Low, medium y high fade", "Barba y depilado con cera", "Examen del tercer bloque"],
    },
    {
        module: "Técnicas avanzadas",
        classes: "4 clases",
        icon: "🏆",
        topics: ["High taper desde cero", "Burst fade", "Corte con greca", "Barba con pigmento (black top)"],
    },
    {
        module: "Módulo Emprendedor",
        classes: "3 clases · exclusivo AMB",
        icon: "🚀",
        featured: true,
        description: "Lo que ninguna otra escuela enseña: las bases para montar y hacer crecer tu propia barbería.",
        topics: ["Proyecto empresarial: planea tu barbería", "Finanzas para barbería: precios, costos y ganancias", "Marketing para barbería: cómo conseguir y retener clientes"],
    },
];

export const certificates = [
    { name: "BARBICIDE® Certification", image: "/images/brand/cert-barbicide.webp" },
    { name: "Be Healthy Initiative", image: "/images/brand/cert-be-healthy.webp" },
    { name: "AMB Certificación Oficial", image: "/images/brand/cert-amb.webp" },
    { name: "Amos Academy", image: "/images/brand/cert-amos-academy.webp" },
    { name: "Fundación Carlos Slim", image: "/images/brand/cert-fundacion-carlos-slim.webp" },
];

export const modalities = [
    { icon: "🚀", title: "3 Meses (Intensivo)", key: "3 meses", desc: "Dos clases por semana (lunes y miércoles o martes y jueves)." },
    { icon: "🏆", title: "6 Meses (Sabatino/Dominical)", key: "6 meses", desc: "Una clase por semana. Ideal para trabajadores y estudiantes." },
];

export const masterCourses = [
    { title: "Colorimetría Masculina", icon: "🎨", image: "/images/colorimetria.webp" },
    { title: "Corte a Tijera y Textura", icon: "✂️", image: "/images/master-tijera.webp" },
    { title: "Fades Modernos (Ideal Estilistas)", icon: "🔥", image: "/images/fades.webp" },
];

export const faqs = [
    {
        question: "¿Necesito experiencia previa para inscribirme?",
        answer: "No, en absoluto. Nuestro curso de barbería desde cero está diseñado para convertirte en profesional sin experiencia previa. Somos la opción #1 en Querétaro para principiantes."
    },
    {
        question: "Soy estilista, ¿necesito el curso completo?",
        answer: "Sí. La barbería es una disciplina técnica distinta al estilismo. Necesitas dominar desde cero el uso avanzado de máquinas (clippers), geometría craneal masculina y perfilado de barba. Un curso sencillo de actualización dejaría huecos en tu técnica base."
    },
    {
        question: "¿Cuál es la diferencia entre el curso de 3 y 6 meses?",
        answer: "El contenido académico y práctico es exactamente el mismo (25 clases). La diferencia es la intensidad: el curso de 3 meses requiere asistir 2 días entre semana, mientras que el de 6 meses es ideal para quienes trabajan o estudian, asistiendo solo un día el fin de semana."
    },
    {
        question: "¿Las prácticas son con modelos reales?",
        answer: "Sí. A diferencia de otras escuelas que usan cabezas de maniquí, en AMB garantizamos prácticas con modelos reales desde las primeras semanas. Esto te da la confianza y experiencia real que necesitas para trabajar."
    },
    {
        question: "¿Tienen bolsa de trabajo?",
        answer: "Sí, tenemos convenios con las mejores barberías de Querétaro y una bolsa de trabajo activa. Muchos de nuestros alumnos consiguen empleo incluso antes de graduarse gracias a la calidad de su portafolio."
    },
    {
        question: "¿Qué certificaciones obtendré?",
        answer: "Obtendrás un diploma oficial de la Asociación Mexicana de Barbería (AMB), certificados internacionales de higiene Barbicide®, constancia de Fundación Carlos Slim y certificado de Amos Academy."
    },
    {
        question: "¿Cuál es la edad mínima para inscribirse?",
        answer: "¡La barbería no tiene edad! Puedes estudiar con nosotros desde los 13 años. Es un oficio excelente para jóvenes que buscan desarrollar una habilidad productiva y creativa."
    }
];

export const testimonials = [
    // Negocio
    { name: "Juan Zamudio", text: "Busqué la mejor escuela de barbería en Querétaro y AMB superó mis expectativas. Hoy tengo mi propia barbería.", rating: 5, image: "/images/segmento-empleo.webp", role: "Dueño de Barbería (Egresado)", segments: ["negocio"] },
    { name: "Carlos M.", text: "La asesoría para abrir mi local fue clave. No solo aprendes a cortar, aprendes a vender. 100% recomendado.", rating: 5, image: "/images/testimonial_entrepreneur_real.webp", role: "Emprendedor", segments: ["negocio"] },

    // Empleo / Rápido
    { name: "Marco Becerra", text: "El mejor curso de barbería que pude tomar. Era guardia, ahora soy barbero profesional y gano el triple.", rating: 5, image: "/images/segmento-hijo.webp", role: "Barbero Profesional (Egresado)", segments: ["empleo", "extra"] },
    { name: "Kevin Torres", text: "Terminé el curso y a la semana ya estaba trabajando gracias a su bolsa de trabajo. Excelente ambiente.", rating: 5, image: "/images/testimonial_graduate_real.webp", role: "Egresado AMB", segments: ["empleo"] },

    // Estilista
    { name: "Estefanía Resendiz", text: "Soy estilista y quería especializarme. La técnica que enseñan aquí es de otro nivel.", rating: 5, image: "/images/segmento-estilista.webp", role: "Estilista y Barbera", segments: ["estilista"] },
    { name: "Laura G.", text: "Me encantó el curso de perfeccionamiento. Los maestros tienen mucha paciencia y te enseñan trucos que no ves en Youtube.", rating: 5, image: "/images/testimonial_stylist_real.webp", role: "Estilista Profesional", segments: ["estilista"] },

    // Senior / Experiencia
    { name: "Luis Ochoa", text: "Estuve en otras escuelas, pero ninguna te da tanta práctica real. Sin duda, el curso más completo.", rating: 5, image: "/images/testimonio-barbero.webp", role: "Barbero Senior", segments: ["negocio", "empleo", "hobby"] },

    // Hijo / Padres
    { name: "Martha López", text: "Inscribí a mi hijo de 14 años y está fascinado con el mundo de la barbería. Es una actividad muy sana y segura para él.", rating: 5, image: "/images/testimonial_mom_real.webp", role: "Madre de Familia", segments: ["hijo", "hobby"] },

    // Hobby / Extra
    { name: "Alejandro R.", text: "Tengo mi trabajo de oficina pero quería aprender algo nuevo. Voy los sábados y el ambiente es genial. Ya corto el cabello a mis amigos.", rating: 4, image: "/images/testimonial_hobbyist_real.webp", role: "Alumno Sabatino", segments: ["hobby", "extra"] },
];

export const galleryImages = [
    "/images/galeria-1.webp",
    "/images/galeria-2.webp",
    "/images/galeria-3.webp",
    "/images/galeria-4.webp",
    "/images/galeria-5.webp",
    "/images/galeria-6.webp",
];

// URLs
export const googleReviews = {
    rating: "4.9",
    count: 59,
    url: "https://maps.app.goo.gl/XxbPLHfATrTmCkpy9",
};
export const googleMapsUrl = "https://maps.app.goo.gl/XxbPLHfATrTmCkpy9";

export const schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "LocalBusiness",
            "name": "AMB Barbería 360 Querétaro",
            "image": "https://ambbarberia.mx/og-image.jpg",
            "url": "https://ambbarberia.mx/",
            "telephone": "+5214423643964",
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "C. del Puente de Alvarado 102, Carretas",
                "addressLocality": "Querétaro",
                "postalCode": "76050",
                "addressCountry": "MX"
            },
            "geo": {
                "@type": "GeoCoordinates",
                "latitude": 20.5944562,
                "longitude": -100.3750202
            },
            "hasMap": "https://maps.app.goo.gl/XxbPLHfATrTmCkpy9",
            "openingHoursSpecification": [
                {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "10:00",
                    "closes": "19:00"
                },
                {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Saturday", "Sunday"],
                    "opens": "08:00",
                    "closes": "16:00"
                }
            ],
            "priceRange": "$$"
        },
        {
            "@type": "Course",
            "name": "Curso de Barbería Profesional + 5 Certificaciones",
            "description": "Curso práctico de barbería desde cero en Querétaro. Incluye 5 certificaciones oficiales (AMB, Barbicide, Carlos Slim), kit de inicio y bolsa de trabajo.",
            "provider": {
                "@type": "Organization",
                "name": "Asociación Mexicana de Barbería (AMB)",
                "sameAs": [
                    "https://instagram.com/asociacionmexicanadebarberia",
                    "https://facebook.com/asociacionmexicanadebarberia",
                    "https://www.barbicide.com/",
                    "https://fundacioncarlosslim.org/"
                ]
            },
            "educationalCredentialAwarded": [
                {
                    "@type": "EducationalOccupationalCredential",
                    "name": "Diploma AMB (Validez Oficial)",
                    "credentialCategory": "Professional Certification"
                },
                {
                    "@type": "EducationalOccupationalCredential",
                    "name": "Certificación Internacional Barbicide (Higiene)",
                    "url": "https://www.barbicide.com/certification/",
                    "credentialCategory": "Health & Safety Certification"
                },
                {
                    "@type": "EducationalOccupationalCredential",
                    "name": "Constancia Fundación Carlos Slim",
                    "url": "https://aprende.org/",
                    "credentialCategory": "Completion Certificate"
                },
                {
                    "@type": "EducationalOccupationalCredential",
                    "name": "Certificado Amos Academy"
                }
            ],
            "about": [
                "Corte con tijera y máquina",
                "Fades y desvanecidos modernos",
                "Ritual de toallas calientes",
                "Diseño de barba y bigote",
                "Administración de barbería"
            ],
            "mentions": [
                {
                    "@type": "Organization",
                    "name": "Barbicide",
                    "url": "https://www.barbicide.com/"
                },
                {
                    "@type": "Organization",
                    "name": "Fundación Carlos Slim",
                    "url": "https://fundacioncarlosslim.org/"
                },
                {
                    "@type": "Organization",
                    "name": "Andis",
                    "url": "https://andis.com/"
                },
                {
                    "@type": "Organization",
                    "name": "Wahl",
                    "url": "https://wahlpro.com/"
                }
            ],
            "hasCourseInstance": [
                {
                    "@type": "CourseInstance",
                    "name": "Modalidad Intensiva (3 Meses)",
                    "courseMode": "OnSite",
                    "courseSchedule": {
                        "@type": "Schedule",
                        "repeatFrequency": "Weekly",
                        "byDay": ["Monday", "Wednesday"]
                    },
                    "location": "Querétaro, Carretas"
                },
                {
                    "@type": "CourseInstance",
                    "name": "Modalidad Fines de Semana semestral (6 Meses)",
                    "courseMode": "OnSite",
                    "courseSchedule": {
                        "@type": "Schedule",
                        "repeatFrequency": "Weekly",
                        "byDay": ["Saturday", "Sunday"]
                    },
                    "location": "Querétaro, Carretas"
                }
            ],
            "offers": {
                "@type": "Offer",
                "category": "Paid",
                "price": "2000",
                "priceCurrency": "MXN",
                "url": "https://wa.me/5214423643964",
                "availability": "https://schema.org/InStock",
                "validFrom": "2024-01-01"
            }
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "¿Necesito experiencia previa?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No, nuestro curso está diseñado para principiantes. Empezamos desde cero absoluto."
                    }
                },
                {
                    "@type": "Question",
                    "name": "¿Cuál es la duración del curso?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Puedes elegir entre la modalidad de 3 meses (clases entre semana) o 6 meses (fines de semana). Ambos cubren el mismo temario práctico."
                    }
                },
                {
                    "@type": "Question",
                    "name": "¿Entregan certificado oficial?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Sí, entregamos 5 certificaciones, incluyendo Barbicide, AMB y constancia con validez curricular avalada por la Fundación Carlos Slim."
                    }
                },
                {
                    "@type": "Question",
                    "name": "¿Incluye material?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Con tu inscripción recibes un mandil profesional de cuero y acceso a precios de distribuidor para comprar tus máquinas y herramientas."
                    }
                }
            ]
        }
    ]
};

export const userSegments = [
    {
        id: "empleo",
        title: "Quiero Trabajo Rápido",
        icon: "💼",
        heroHeadline: "Mejora tu futuro hoy. Tu carrera de Barbero en 3 meses.",
        heroSubheadline: "Accede a mejores oportunidades e ingresos. Bolsa de trabajo garantizada al graduarte.",
        cta: "Agenda Clase Muestra",
        image: "/images/segmento-empleo.webp"
    },
    {
        id: "negocio",
        title: "Quiero mi Negocio",
        icon: "💈",
        heroHeadline: "Lleva tu visión al siguiente nivel. Crea tu propia marca.",
        heroSubheadline: "Domina la técnica y aprende a montar tu barbería con nuestro Módulo Emprendedor: finanzas, marketing y proyecto empresarial.",
        cta: "Agenda Clase Muestra",
        image: "/images/segmento-estilista.webp"
    },
    {
        id: "estilista",
        title: "Soy Estilista",
        icon: "✂️",
        heroHeadline: "Domina el mercado masculino y expande tus servicios.",
        heroSubheadline: "Ofrece un servicio completo a tus clientes. Aprende Fades, Barba y Navaja con técnica experta.",
        cta: "Agenda Clase Muestra",
        image: "/images/colorimetria.webp"
    },
    {
        id: "hijo",
        title: "Para mi Hijo",
        icon: "🎓",
        heroHeadline: "Oficio, Disciplina y Un Futuro Seguro.",
        heroSubheadline: "Horarios de Sábados o Domingos ideales para no interferir con la escuela. Un ambiente sano y seguro.",
        cta: "Agenda Clase Muestra",
        image: "/images/segmento-hijo.webp"
    },
    {
        id: "extra",
        title: "Ingreso Extra",
        icon: "💸",
        heroHeadline: "Genera ingresos adicionales a tu ritmo.",
        heroSubheadline: "Aprende Sábados o Domingos sin descuidar tu ocupación actual. Una habilidad rentable de por vida.",
        cta: "Agenda Clase Muestra",
        image: "/images/pago-quincenal.webp"
    },
    {
        id: "hobby",
        title: "Hobby y Familia",
        icon: "❤️",
        heroHeadline: "Aprende una habilidad valiosa para cuidar de los tuyos.",
        heroSubheadline: "Comparte tiempo de calidad y ahorra en familia. Un arte que une y beneficia a tu hogar.",
        cta: "Agenda Clase Muestra",
        image: "/images/galeria-5.webp"
    }
];
