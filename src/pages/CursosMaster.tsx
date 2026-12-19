import { ContentPage } from "@/components/layout/ContentPage";
import { MasterCoursesSection } from "@/components/sections/MasterCoursesSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { masterCourses } from "@/data/landing-page";
import { graph, faqPage, breadcrumbs, SITE_URL } from "@/lib/schema";

const path = "/cursos-master";
const pageFaqs = [
    {
        question: "¿Qué son los Cursos Master de AMB?",
        answer: `Cursos avanzados para barberos que ya dominan la base: ${masterCourses.map((c) => c.title).join(", ")}.`,
    },
    {
        question: "¿Quién puede tomar un Curso Master?",
        answer: "Barberos que terminaron el curso Barbería 360° o que ya trabajan en barbería. En ocasiones especiales se pueden tomar como extra durante el curso.",
    },
    {
        question: "¿Cuánto cuestan y cuándo son los Cursos Master?",
        answer: "Las fechas y los precios cambian según el grupo; pídelos por WhatsApp al 442 364 3964.",
    },
];

const schema = graph(
    breadcrumbs([{ name: "Cursos Master", path }]),
    {
        "@type": "ItemList",
        name: "Cursos Master de barbería en Querétaro",
        itemListElement: masterCourses.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "Course",
                name: c.title,
                description: `Curso Master de ${c.title} para barberos en Querétaro.`,
                provider: { "@id": `${SITE_URL}/#organizacion` },
            },
        })),
    },
    faqPage(pageFaqs)
);

const CursosMaster = () => (
    <ContentPage
        path={path}
        title="Cursos Master de Barbería en Querétaro | AMB"
        description="Cursos avanzados para barberos en Querétaro: colorimetría masculina, corte a tijera y textura, y fades modernos. Pide fechas por WhatsApp."
        breadcrumb="Cursos Master"
        h1="Cursos Master de barbería en Querétaro"
        lead="Cursos avanzados para barberos que ya dominan la base y quieren especializarse: colorimetría masculina, corte a tijera y textura, y fades modernos."
        facts={masterCourses.map((c) => c.title)}
        cta={{ label: "Pide fechas y precios", intent: "master" }}
        schema={schema}
    >
        <MasterCoursesSection />
        <FAQSection items={pageFaqs} />
        <LocationSection />
    </ContentPage>
);

export default CursosMaster;
