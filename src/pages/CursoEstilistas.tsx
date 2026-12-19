import { ContentPage } from "@/components/layout/ContentPage";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { MasterCoursesSection } from "@/components/sections/MasterCoursesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { UpcomingGroupsSection } from "@/components/sections/UpcomingGroupsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { faqs } from "@/data/landing-page";
import { graph, course, faqPage, breadcrumbs } from "@/lib/schema";

const path = "/curso-barberia-para-estilistas";
const pageFaqs = [
    ...faqs.filter((f) => /estilista|cuesta|dura|validez|experiencia|edad/i.test(f.question)),
    {
        question: "¿Qué aprende una estilista en el curso de barbería?",
        answer: "Uso profesional de máquinas, desvanecidos a tijera y a máquina, fades (low, medium y high), cortes modernos y perfilado de barba, con práctica en modelos reales.",
    },
];

const CursoEstilistas = () => (
    <ContentPage
        path={path}
        title="Curso de Barbería para Estilistas en Querétaro | AMB"
        description="Si eres estilista, aprende a atender clientes hombres: máquinas, fades y barba con práctica en modelos reales. Curso con RVOE y STPS en Querétaro."
        breadcrumb="Curso para estilistas"
        h1="Curso de barbería para estilistas en Querétaro"
        lead="Si ya eres estilista, aprende a atender a clientes hombres: uso de máquinas, desvanecidos, fades y perfilado de barba, con práctica en modelos reales. Curso con RVOE y STPS, entre semana o en fin de semana."
        facts={[
            "Fades, máquina y barba desde la base",
            "Práctica con modelos reales",
            "3 meses entre semana o 6 meses en fin de semana",
            "Cursos Master para especializarte",
        ]}
        cta={{ label: "Quiero especializarme", intent: "claseMuestra", extra: "Soy estilista." }}
        schema={graph(course, breadcrumbs([{ name: "Curso para estilistas", path }]), faqPage(pageFaqs))}
    >
        <CurriculumSection />
        <MasterCoursesSection />
        <PricingSection />
        <UpcomingGroupsSection />
        <FAQSection items={pageFaqs} />
        <LocationSection />
    </ContentPage>
);

export default CursoEstilistas;
