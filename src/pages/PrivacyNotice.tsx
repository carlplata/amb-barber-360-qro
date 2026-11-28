import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { whatsappNumber } from "@/data/landing-page";

const LAST_UPDATE = "18 de noviembre de 2026";
const ADDRESS = "C. del Puente de Alvarado 102, Col. Carretas, C.P. 76050, Santiago de Querétaro, Qro.";
const PHONE = "442 364 3964";
const EMAIL = "soybarberoamb@gmail.com";

/**
 * Aviso de privacidad integral (LFPDPPP 2025).
 * Revisar con asesor legal antes de cualquier cambio en cómo se recaban datos.
 */
const PrivacyNotice = () => (
    <div className="min-h-screen bg-black text-white">
        <Helmet>
            <title>Aviso de Privacidad | AMB Asociación Mexicana de Barbería</title>
            <meta name="robots" content="noindex, follow" />
            <meta name="description" content="Aviso de privacidad de AMB, S.A. de C.V. (Asociación Mexicana de Barbería): qué datos recabamos, para qué los usamos y cómo ejercer tus derechos ARCO." />
            <link rel="canonical" href="https://ambbarberia.mx/aviso-de-privacidad" />
        </Helmet>
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 pt-28 pb-16 text-neutral-300 leading-relaxed [&_h2]:text-white [&_h2]:font-heading [&_h2]:font-bold [&_h2]:text-xl [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-1">
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-white mb-2">Aviso de Privacidad</h1>
            <p className="text-sm text-neutral-400">Última actualización: {LAST_UPDATE}</p>

            <h2>1. Responsable</h2>
            <p>
                AMB, S.A. de C.V. (en adelante, "AMB"), que opera la escuela Asociación Mexicana de Barbería, con
                domicilio en {ADDRESS}, es responsable del
                tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en
                Posesión de los Particulares.
            </p>

            <h2>2. Datos personales que recabamos</h2>
            <p>Recabamos los datos que nos proporcionas directamente al pedir informes, agendar una clase muestra o inscribirte:</p>
            <ul>
                <li>Identificación: nombre completo y edad o fecha de nacimiento.</li>
                <li>Contacto: número de teléfono, WhatsApp y correo electrónico.</li>
                <li>Académicos: modalidad, grupo, asistencia y avance en el curso.</li>
                <li>Imagen: fotografías o video tomados en clase, solo con tu autorización por separado.</li>
            </ul>
            <p>
                No recabamos datos personales sensibles. Los pagos con tarjeta se procesan directamente en Mercado Pago;
                AMB no recibe ni almacena los datos de tu tarjeta. En el caso de alumnos menores de edad, los datos se
                recaban con el consentimiento de su madre, padre o tutor.
            </p>

            <h2>3. Finalidades</h2>
            <p>Usamos tus datos para las siguientes finalidades necesarias:</p>
            <ul>
                <li>Responder tus solicitudes de información y agendar tu clase muestra.</li>
                <li>Gestionar tu inscripción, pagos, horarios y grupo.</li>
                <li>Dar seguimiento a tu formación y emitir tus constancias y certificaciones.</li>
                <li>Contactarte sobre cambios en tus clases.</li>
            </ul>
            <p>Y para estas finalidades adicionales, que no son necesarias para el servicio:</p>
            <ul>
                <li>Enviarte promociones, nuevos cursos y eventos.</li>
                <li>Realizar encuestas de calidad.</li>
                <li>Usar tu testimonio o imagen en nuestros medios, solo si nos das tu autorización expresa.</li>
            </ul>
            <p>
                Si no quieres que usemos tus datos para las finalidades adicionales, escríbenos a{" "}
                <a className="text-primary underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> o por WhatsApp al {PHONE}.
                Negarte no afecta tu inscripción ni el servicio que recibes.
            </p>

            <h2>4. Cookies y tecnologías de rastreo</h2>
            <p>
                Este sitio usa Google Analytics y el Pixel de Meta (Facebook e Instagram) para medir visitas, saber qué
                secciones son útiles y mostrar anuncios relevantes. Estas herramientas pueden recabar datos como tu
                dirección IP, tipo de dispositivo y navegador, páginas visitadas y botones en los que haces clic. También
                mostramos contenido de Google Maps y Facebook, que pueden usar sus propias cookies.
            </p>
            <p>
                Puedes bloquear o borrar las cookies desde la configuración de tu navegador, y administrar tus preferencias
                de anuncios en tu cuenta de Google y de Meta.
            </p>

            <h2>5. Transferencias</h2>
            <p>
                No vendemos ni compartimos tus datos con terceros para sus propios fines. Podemos compartirlos con
                proveedores que nos ayudan a operar (por ejemplo, procesamiento de pagos o mensajería), quienes están
                obligados a protegerlos, y con autoridades cuando la ley lo requiera.
            </p>

            <h2>6. Tus derechos (ARCO) y revocación del consentimiento</h2>
            <p>
                Tienes derecho a acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso, así como a revocar tu
                consentimiento. Para ejercerlos, envía tu solicitud al correo{" "}
                <a className="text-primary underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>, por WhatsApp al{" "}
                <a className="text-primary underline" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">{PHONE}</a>{" "}
                o entrégala por escrito en nuestro domicilio, indicando tu nombre, el derecho que quieres ejercer y una
                identificación. Te responderemos en un plazo máximo de 20 días hábiles.
            </p>

            <h2>7. Cambios a este aviso</h2>
            <p>Cualquier cambio a este aviso se publicará en esta misma página, con su fecha de actualización.</p>

            <h2>8. Autoridad</h2>
            <p>
                Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes acudir ante la
                Secretaría Anticorrupción y Buen Gobierno.
            </p>

            <p className="mt-10">
                <Link to="/" className="text-primary underline">← Volver al inicio</Link>
            </p>
        </main>
        <Footer />
    </div>
);

export default PrivacyNotice;
