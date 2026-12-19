import { Link } from "react-router-dom";
import { ContentPage, Article } from "@/components/layout/ContentPage";
import { graph, faqPage, breadcrumbs } from "@/lib/schema";
import { articleSchema } from "@/lib/article";

const path = "/guias/cuanto-gana-un-barbero-en-queretaro";
const headline = "¿Cuánto gana un barbero en Querétaro?";
const lead =
    "Depende de cuántos cortes haga: en Querétaro un corte cuesta entre $150 y $320, así que 8 cortes al día generan entre $1,200 y $2,560 diarios en servicios, antes de repartir con la barbería.";

const pageFaqs = [
    { question: headline, answer: lead },
    {
        question: "¿Qué hace que un barbero gane más?",
        answer: "Dominar servicios de mayor precio (fades, diseño, barba, color), tener clientela fija que regresa con regularidad y, con el tiempo, rentar una silla o abrir su propia barbería.",
    },
];

const scenarios = [
    { cuts: 5, price: 180 },
    { cuts: 8, price: 250 },
    { cuts: 10, price: 320 },
];
const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

const CuantoGanaBarbero = () => (
    <ContentPage
        path={path}
        title="¿Cuánto gana un barbero en Querétaro? (2026) | AMB"
        description="Cuánto gana un barbero en Querétaro: precios reales de corte en la ciudad, cómo se paga (comisión, renta de silla o negocio propio) y ejemplos con números."
        breadcrumb="Guías / Cuánto gana un barbero"
        h1={headline}
        lead={lead}
        cta={{ label: "Quiero ser barbero", intent: "claseMuestra", extra: "Quiero saber cómo empezar a trabajar como barbero." }}
        schema={graph(
            articleSchema({ path, headline, description: lead, datePublished: "2026-11-18", dateModified: "2026-12-19" }),
            breadcrumbs([{ name: headline, path }]),
            faqPage(pageFaqs)
        )}
    >
        <Article>
            <h2>Las tres formas en que gana un barbero</h2>
            <p>Cuánto te llevas a la bolsa depende también de cómo te pagan.</p>
            <table>
                <thead>
                    <tr><th>Forma</th><th>Cómo funciona</th><th>Conviene cuando</th></tr>
                </thead>
                <tbody>
                    <tr><td><strong>Comisión</strong></td><td>Trabajas en una barbería y te quedas con un porcentaje de cada servicio.</td><td>Vas empezando: es la forma más común.</td></tr>
                    <tr><td><strong>Renta de silla</strong></td><td>Pagas una renta fija a la barbería y te quedas con todo lo que cobras.</td><td>Ya tienes clientela fija.</td></tr>
                    <tr><td><strong>Barbería propia</strong></td><td>Te quedas con la utilidad, pero también con los gastos (renta, permisos, producto, personal).</td><td>Quieres crecer y tener tu propio equipo.</td></tr>
                </tbody>
            </table>

            <h2>Ejemplos con números</h2>
            <p>
                Lo que se genera en servicios al mes, con precios dentro del rango que publican las barberías de Querétaro y 24 días de trabajo.
                Tu ingreso es tu parte de esa cantidad: tu comisión, o el total menos la renta de silla.
            </p>
            <table>
                <thead>
                    <tr><th>Cortes al día</th><th>Precio por corte</th><th>Servicios al día</th><th>Servicios al mes</th></tr>
                </thead>
                <tbody>
                    {scenarios.map((s) => (
                        <tr key={s.cuts}>
                            <td>{s.cuts}</td>
                            <td>{mxn.format(s.price)}</td>
                            <td>{mxn.format(s.cuts * s.price)}</td>
                            <td>{mxn.format(s.cuts * s.price * 24)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                Como referencia, el salario mínimo general en México en 2026 es de $9,582.47 al mes.
                Las propinas, la venta de productos y los servicios de barba o diseño suman aparte.
            </p>

            <h2>Cómo subir tu ingreso más rápido</h2>
            <ol>
                <li>Aprende bien la base y los servicios que más se piden: fades, desvanecidos y barba.</li>
                <li>Construye clientela fija: un cliente contento regresa con regularidad y te recomienda.</li>
                <li>Agrega servicios de mayor precio, como diseño, color o ritual de barba.</li>
                <li>Cuando tengas clientela, evalúa rentar silla o <Link to="/guias/como-abrir-una-barberia-en-queretaro">abrir tu barbería</Link>.</li>
            </ol>
            <p>
                En AMB el curso incluye práctica con modelos reales, bolsa de trabajo y el Módulo Emprendedor.
                Revisa <Link to="/guias/cuanto-cuesta-un-curso-de-barberia-en-queretaro">cuánto cuesta el curso</Link>.
            </p>

            <h2>Fuentes</h2>
            <ul>
                <li><a href="https://www.fresha.com/lp/en/mx-queretaro" target="_blank" rel="noopener noreferrer">Precios de corte publicados por barberías de Querétaro en Fresha</a> (consultado en noviembre de 2026).</li>
                <li><a href="https://www.liderempresarial.com/quienes-recibiran-el-aumento-al-salario-minimo-en-queretaro/" target="_blank" rel="noopener noreferrer">Salario mínimo 2026, Líder Empresarial</a>.</li>
            </ul>
        </Article>
    </ContentPage>
);

export default CuantoGanaBarbero;
