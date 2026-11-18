export const whatsappNumber = "5214423643964";
export const whatsappBaseUrl = `https://wa.me/${whatsappNumber}`;

export const benefits = [
    { icon: "✂️", title: "Más Práctica que Nadie", description: "Entrenamiento práctico intensivo para dominar el oficio" },
    { icon: "🧑‍🏫", title: "Instructores Expertos", description: "Aprende de los mejores barberos de Querétaro" },
    { icon: "🏅", title: "Validez Oficial", description: "Curso con RVOE y STPS, más 5 certificaciones" },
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

/**
 * Temario resumido: solo nombres de módulo (el detalle se comparte por WhatsApp,
 * para no dar de más a la competencia).
 */
export const curriculum = [
    { module: "Fundamentos", icon: "📚" },
    { module: "Tijera y corte clásico", icon: "✂️" },
    { module: "Barba", icon: "🧔" },
    { module: "Cortes modernos", icon: "💈" },
    { module: "Fades", icon: "🔥" },
    { module: "Técnicas avanzadas", icon: "🏆" },
];

export const entrepreneurModule = {
    module: "Módulo Emprendedor",
    icon: "🚀",
    description: "Exclusivo AMB: aprende las bases para montar y hacer crecer tu propia barbería.",
};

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

/**
 * Preguntas frecuentes. Se muestran en la página y se publican como FAQPage (schema),
 * así que cada respuesta empieza con el dato concreto: es lo que citan Google y las IAs.
 */
export const faqs = [
    {
        question: "¿Cuánto cuesta el curso de barbería en AMB?",
        answer: "Desde $360 pesos por clase. La inscripción es de $2,000 e incluye mandil de cuero, manual técnico y precios de distribuidor en herramienta de por vida. Puedes pagar por clase, quincenal, mensual o de contado con 20% de descuento; consulta los planes vigentes en la sección de precios.",
    },
    {
        question: "¿Cuánto dura el curso y qué horarios tiene?",
        answer: "Son 25 clases en dos modalidades: intensiva de 3 meses, con 2 clases por semana (lunes y miércoles, o martes y jueves), o de 6 meses, con 1 clase por semana en sábado o domingo. El contenido es el mismo en ambas.",
    },
    {
        question: "¿El curso tiene validez oficial?",
        answer: "Sí. El curso cuenta con RVOE y registro ante la STPS. Además obtienes el diploma de la Asociación Mexicana de Barbería (AMB), la certificación de higiene Barbicide®, la constancia de la Fundación Carlos Slim y el certificado de Amos Academy.",
    },
    {
        question: "¿Necesito experiencia previa para inscribirme?",
        answer: "No. El curso empieza desde cero: aprendes el uso de herramientas, cortes clásicos y modernos, fades y barba, con práctica en modelos reales.",
    },
    {
        question: "¿Las prácticas son con modelos reales?",
        answer: "Sí. Practicas con modelos reales desde las primeras semanas, no solo con cabezas de maniquí, en grupos de máximo 15 alumnos.",
    },
    {
        question: "¿Dónde está la escuela?",
        answer: "En C. del Puente de Alvarado 102, Col. Carretas, C.P. 76050, Santiago de Querétaro, frente a Los Arcos. La escuela está en el tercer piso del mismo edificio que El Patrón Barbería Arcos; hay valet parking y un parque a la vuelta con espacio para estacionarse.",
    },
    {
        question: "¿Cuál es la edad mínima para inscribirse?",
        answer: "Desde los 13 años. Los alumnos menores de edad se inscriben con autorización de su madre, padre o tutor; la modalidad de fin de semana es la más cómoda para quienes estudian.",
    },
    {
        question: "Soy estilista, ¿necesito el curso completo?",
        answer: "Sí. La barbería es una disciplina distinta al estilismo: necesitas dominar máquinas, desvanecidos y perfilado de barba desde la base. Muchas estilistas toman el curso completo para atender también a clientes hombres.",
    },
    {
        question: "¿Tienen bolsa de trabajo?",
        answer: "Sí. Tenemos bolsa de trabajo activa y convenios con barberías de Querétaro, y muchos alumnos empiezan a trabajar al terminar el curso.",
    },
    {
        question: "¿Enseñan a abrir mi propia barbería?",
        answer: "Sí. El curso incluye el Módulo Emprendedor, exclusivo de AMB, con las bases para montar y hacer crecer tu propia barbería.",
    },
    {
        question: "¿Puedo tomar una clase muestra antes de inscribirme?",
        answer: "Sí, la clase muestra es gratis y sin compromiso. Agéndala por WhatsApp al 442 364 3964.",
    },
    {
        question: "¿Qué formas de pago aceptan?",
        answer: "Tarjetas de crédito y débito y pago en efectivo, a través de Mercado Pago.",
    },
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

// Datos estructurados (JSON-LD): ver src/lib/schema.ts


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
