import { ContentPage } from "@/components/layout/ContentPage";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { UpcomingGroupsSection } from "@/components/sections/UpcomingGroupsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { faqs } from "@/data/landing-page";
import { graph, course, faqPage, breadcrumbs } from "@/lib/schema";

const path = "/curso-barberia-sabatino";
const pageFaqs = [
    {
        question: "¿Cuánto dura el curso de barbería sabatino?",
        answer: "6 meses, con 1 clase por semana en sábado o domingo. Son las mismas 25 clases y certificaciones que el curso intensivo de 3 meses.",
    },
    ...faqs.filter((f) => /cuesta|validez|edad|experiencia|Dónde/i.test(f.question)),
];

const CursoSabatino = () => (
    <ContentPage
        path={path}
        title="Curso de Barbería Sabatino en Querétaro | AMB"
        description="Curso de barbería en fin de semana en Querétaro: 6 meses, 1 clase por semana en sábado o domingo. Con RVOE y STPS. Desde $360 por clase."
        breadcrumb="Curso sabatino"
        h1="Curso de barbería sabatino en Querétaro"
        lead="Aprende barbería en 6 meses tomando 1 clase por semana, en sábado o domingo, sin dejar tu trabajo o tu escuela. Son las mismas 25 clases y las mismas certificaciones que el curso intensivo, con RVOE y registro ante la STPS."
        facts={[
            "6 meses · 25 clases",
            "1 clase por semana: sábado o domingo",
            "Desde $360 por clase",
            "Frente a Los Arcos, Querétaro",
        ]}
        cta={{ label: "Agenda tu clase muestra gratis", intent: "claseMuestra", extra: "Me interesa el curso de fin de semana." }}
        schema={graph(course, breadcrumbs([{ name: "Curso sabatino", path }]), faqPage(pageFaqs))}
    >
        <CurriculumSection />
        <PricingSection initialModality={1} />
        <UpcomingGroupsSection />
        <FAQSection items={pageFaqs} />
        <LocationSection />
    </ContentPage>
);

export default CursoSabatino;
