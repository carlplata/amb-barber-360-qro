import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
    <Helmet>
      <title>Página no encontrada | AMB Asociación Mexicana de Barbería</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <div className="text-center">
      <h1 className="text-4xl font-heading font-bold mb-4">404</h1>
      <p className="text-lg text-neutral-400 mb-6">Esta página no existe.</p>
      <Link to="/" className="btn-primary px-6 py-3 inline-block">Ir al inicio</Link>
    </div>
  </div>
);

export default NotFound;
