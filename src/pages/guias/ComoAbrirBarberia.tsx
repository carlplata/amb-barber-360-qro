import { Link } from "react-router-dom";
import { ContentPage, Article } from "@/components/layout/ContentPage";
import { graph, faqPage, breadcrumbs } from "@/lib/schema";
import { articleSchema } from "@/lib/article";

const path = "/guias/como-abrir-una-barberia-en-queretaro";
const headline = "¿Qué necesitas para abrir una barbería en Querétaro?";
const lead =
    "Para abrir una barbería en el municipio de Querétaro necesitas el dictamen de uso de suelo, la licencia municipal de funcionamiento y el visto bueno de Protección Civil, además de tu alta en el SAT. Con la documentación completa, el trámite de apertura puede resolverse en unas 24 horas.";

const pageFaqs = [
    { question: headline, answer: lead },
    {
        question: "¿Qué pasa si opero una barbería sin licencia de funcionamiento en Querétaro?",
        answer: "Te expones a multas que pueden superar los $7,000 pesos. La licencia es obligatoria para cualquier negocio y se renueva cada año.",
    },
];

const permits = [
    ["Dictamen de uso de suelo (regularización)", "6.24 UMA", "$732"],
    ["Factibilidad de giro", "2.49 UMA", "$117"],
    ["Placa de empadronamiento municipal (SARE)", "1.10 UMA", "$129"],
    ["Placa de empadronamiento municipal (ordinaria)", "9.20 UMA", "$1,079"],
    ["Recolección de residuos urbanos", "9.98 UMA", "$1,171"],
];

const ComoAbrirBarberia = () => (
    <ContentPage
        path={path}
        title="Cómo abrir una barbería en Querétaro: permisos y costos | AMB"
        description="Permisos para abrir una barbería en Querétaro: uso de suelo, licencia de funcionamiento, Protección Civil y SAT, con costos 2026 y pasos en orden."
        breadcrumb="Guías / Cómo abrir una barbería"
        h1={headline}
        lead={lead}
        cta={{ label: "Conoce el Módulo Emprendedor", intent: "asesor", extra: "Quiero abrir mi propia barbería." }}
        schema={graph(
            articleSchema({ path, headline, description: lead, datePublished: "2026-11-18", dateModified: "2026-11-18" }),
            breadcrumbs([{ name: headline, path }]),
            faqPage(pageFaqs)
        )}
    >
        <Article>
            <h2>Los permisos, en orden</h2>
            <ol>
                <li><strong>Uso de suelo comercial.</strong> Confirma que el local puede tener giro de servicios. Es el primer trámite.</li>
                <li><strong>Licencia municipal de funcionamiento.</strong> Se tramita con el Formato Único de Apertura de Negocios, en línea o en el municipio. Vigencia anual.</li>
                <li><strong>Protección Civil.</strong> Se integra un expediente electrónico en el portal del municipio con la evidencia de seguridad del local.</li>
                <li><strong>Alta en el SAT.</strong> Tu RFC y constancia de situación fiscal, para facturar y pagar impuestos.</li>
            </ol>

            <h2>Costos de referencia en el municipio de Querétaro (2026)</h2>
            <table>
                <thead>
                    <tr><th>Concepto</th><th>UMA</th><th>Aprox.</th></tr>
                </thead>
                <tbody>
                    {permits.map(([name, uma, mxn]) => (
                        <tr key={name}><td>{name}</td><td>{uma}</td><td>{mxn}</td></tr>
                    ))}
                </tbody>
            </table>
            <p>Algunas modalidades de uso de suelo tienen un pago adicional. Confirma montos vigentes en el portal de trámites del municipio o llamando al 070.</p>

            <h2>Documentos para la licencia de funcionamiento</h2>
            <ul>
                <li>Formato Único de Apertura de Negocios lleno.</li>
                <li>Identificación oficial del solicitante (y del propietario, si es distinto).</li>
                <li>CURP si eres persona física, o constancia de situación fiscal reciente si es empresa.</li>
                <li>Dictamen de uso de suelo.</li>
                <li>Fotos del inmueble por fuera y del área de trabajo, centro de carga e instalaciones de gas.</li>
            </ul>

            <h2>Lo que revisa Protección Civil</h2>
            <ul>
                <li>Constancia de capacitación en emergencias (al menos la mitad del personal).</li>
                <li>Extintores vigentes y de la capacidad adecuada.</li>
                <li>Señalización, botiquín, lámpara de emergencia y detectores de humo.</li>
                <li>Instalación eléctrica en buen estado y plano del local.</li>
            </ul>

            <h2>Los permisos son lo fácil</h2>
            <p>
                Lo que define si una barbería funciona es el negocio: cuánto cobrar, cuánto te cuesta cada servicio y cómo conseguir y retener clientes.
                Por eso el curso de AMB incluye el Módulo Emprendedor, exclusivo de nuestra escuela.
                Antes, revisa <Link to="/guias/cuanto-gana-un-barbero-en-queretaro">cuánto gana un barbero en Querétaro</Link>.
            </p>

            <h2>Fuentes</h2>
            <ul>
                <li><a href="https://www.adn40.mx/mexico/2026-05-19/asi-puedes-abrir-tu-negocio-en-queretaro-en-solo-24-horas/" target="_blank" rel="noopener noreferrer">Así puedes abrir tu negocio en Querétaro en solo 24 horas, ADN40 (mayo 2026)</a>.</li>
                <li><a href="https://www.nmas.com.mx/queretaro/pasos-para-solicitar-los-permisos-para-un-nuevo-comercio-en-queretaro/" target="_blank" rel="noopener noreferrer">Paso a paso para tramitar permisos al abrir un comercio en Querétaro, N+</a>.</li>
                <li><a href="https://www.adn40.mx/tramites/2026-04-09/licencia-funcionamiento-en-queretaro-esta-es-la-multa-por-no-tramitarla/" target="_blank" rel="noopener noreferrer">Licencia de funcionamiento en Querétaro: multa por no tramitarla, ADN40 (abril 2026)</a>.</li>
            </ul>
            <p className="text-xs text-neutral-400">Información de referencia, no sustituye la consulta con el municipio. Actualizada en noviembre de 2026.</p>
        </Article>
    </ContentPage>
);

export default ComoAbrirBarberia;
