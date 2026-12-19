import { Link } from "react-router-dom";
import { ContentPage, Article } from "@/components/layout/ContentPage";
import { fallbackPrices } from "@/data/landing-page";
import { graph, course, faqPage, breadcrumbs } from "@/lib/schema";
import { articleSchema } from "@/lib/article";

const path = "/guias/cuanto-cuesta-un-curso-de-barberia-en-queretaro";
const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
const perClass = Math.min(...fallbackPrices.filter((p) => /clase/i.test(p.plan)).map((p) => p.price));
const cash = fallbackPrices.find((p) => /contado/i.test(p.plan));
const INSCRIPTION = 2000;
const CLASSES = 25;

const headline = "¿Cuánto cuesta un curso de barbería en Querétaro?";
const lead = `En AMB el curso de barbería cuesta desde ${mxn.format(perClass)} por clase: son ${CLASSES} clases más una inscripción de ${mxn.format(INSCRIPTION)}${cash ? `, o ${mxn.format(cash.price)} de contado con inscripción y titulación incluidas` : ""}.`;

const pageFaqs = [
    { question: headline, answer: lead },
    {
        question: "¿Qué debe incluir un buen curso de barbería?",
        answer: "Validez oficial (RVOE o registro STPS), práctica con modelos reales, grupos pequeños, material incluido, horarios que puedas cumplir y apoyo para conseguir trabajo al terminar.",
    },
];

const CuantoCuestaCurso = () => (
    <ContentPage
        path={path}
        title="¿Cuánto cuesta un curso de barbería en Querétaro? | AMB"
        description={`Precios del curso de barbería en Querétaro: desde ${mxn.format(perClass)} por clase en AMB. Qué revisar antes de pagar: validez oficial, práctica real y qué incluye.`}
        breadcrumb="Guías / Cuánto cuesta un curso de barbería"
        h1={headline}
        lead={lead}
        cta={{ label: "Pide la tabla de precios vigente", intent: "asesor", extra: "Quiero los precios del curso." }}
        schema={graph(
            articleSchema({ path, headline, description: lead, datePublished: "2026-11-18", dateModified: "2026-12-19" }),
            course,
            breadcrumbs([{ name: headline, path }]),
            faqPage(pageFaqs)
        )}
    >
        <Article>
            <h2>Las dos modalidades, comparadas</h2>
            <table>
                <thead>
                    <tr><th></th><th>Intensivo</th><th>Fin de semana</th></tr>
                </thead>
                <tbody>
                    <tr><td>Duración</td><td>3 meses</td><td>6 meses</td></tr>
                    <tr><td>Clases por semana</td><td>2 (lunes y miércoles, o martes y jueves)</td><td>1 (sábado o domingo)</td></tr>
                    <tr><td>Total de clases</td><td>{CLASSES}</td><td>{CLASSES}</td></tr>
                    <tr><td>Validez oficial</td><td>RVOE y STPS</td><td>RVOE y STPS</td></tr>
                    <tr><td>Ideal para</td><td>Quien quiere empezar a trabajar pronto</td><td>Quien trabaja o estudia entre semana</td></tr>
                </tbody>
            </table>

            <h2>Precios del curso en AMB</h2>
            <p>Los dos formatos tienen las mismas {CLASSES} clases; cambia el ritmo y la forma de pago.</p>
            <table>
                <thead>
                    <tr><th>Modalidad</th><th>Forma de pago</th><th>Precio</th><th>Descuento</th></tr>
                </thead>
                <tbody>
                    {fallbackPrices.map((p) => (
                        <tr key={p.modality + p.plan}>
                            <td>{p.modality === "3 meses" ? "Intensivo (3 meses)" : "Fin de semana (6 meses)"}</td>
                            <td>{p.plan}</td>
                            <td>{mxn.format(p.price)}</td>
                            <td>{p.label || "—"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                La inscripción ({mxn.format(INSCRIPTION)}) incluye mandil de cuero, manual técnico y precios de distribuidor en herramienta de por vida.
                Consulta los precios vigentes en la <Link to="/#pricing">sección de precios</Link>.
            </p>

            <h2>Qué revisar antes de pagar cualquier curso</h2>
            <p>El precio de cualquier curso depende de su duración, de cuánta práctica real incluye y de si tiene validez oficial.</p>
            <ol>
                <li><strong>Validez oficial.</strong> Pregunta si el curso tiene RVOE o registro ante la STPS; es lo que respalda tu certificado frente a un empleador. El curso de AMB tiene ambos.</li>
                <li><strong>Práctica con modelos reales.</strong> Cortar solo cabezas de maniquí no te prepara para un cliente. Pregunta desde qué semana practicas con personas.</li>
                <li><strong>Tamaño del grupo.</strong> Con grupos grandes el maestro no alcanza a corregirte. En AMB son máximo 15 alumnos.</li>
                <li><strong>Qué incluye la inscripción.</strong> Material, uniforme, manual y si te dan precio especial en herramienta.</li>
                <li><strong>Horarios que puedas cumplir.</strong> Si trabajas, busca una modalidad de fin de semana como el <Link to="/curso-barberia-sabatino">curso sabatino</Link>.</li>
                <li><strong>Qué pasa al terminar.</strong> Bolsa de trabajo, convenios con barberías o formación para abrir tu propio negocio.</li>
                <li><strong>Clase muestra.</strong> Una buena escuela te deja conocerla antes de pagar. En AMB la clase muestra es gratis.</li>
            </ol>

            <h2>¿En cuánto tiempo recuperas la inversión?</h2>
            <p>
                Depende de cuántos cortes hagas y de cómo te paguen. Lo explicamos con números en{" "}
                <Link to="/guias/cuanto-gana-un-barbero-en-queretaro">¿Cuánto gana un barbero en Querétaro?</Link>
            </p>
        </Article>
    </ContentPage>
);

export default CuantoCuestaCurso;
