import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { startWhatsAppTracking } from "@/lib/whatsapp";
import { routes } from "./routes";
import NotFound from "./pages/NotFound";

/**
 * Rutas de la app. El router lo pone quien la monta:
 * BrowserRouter en el navegador (main.tsx) y StaticRouter al pre-generar el HTML (entry-server.tsx).
 */
const App = () => {
  useEffect(() => {
    startWhatsAppTracking();
  }, []);

  return (
    <Routes>
      {routes.map(({ path, Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
