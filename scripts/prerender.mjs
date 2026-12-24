/**
 * Pre-genera el HTML de cada ruta para que Google y las IAs (ChatGPT, Claude, Perplexity)
 * lean el contenido completo sin ejecutar JavaScript. También genera 404.html y sitemap.xml.
 * Se ejecuta automáticamente con `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const SITE = "https://ambbarberia.mx";

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

function page(url) {
  const { html, head } = render(url);
  return template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
}

for (const { path: route } of routes) {
  // "/guias/x" → dist/guias/x.html (Vercel lo sirve en /guias/x con cleanUrls)
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, `${route}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(route));
  console.log(`  prerender ${route}`);
}

fs.writeFileSync(path.join(dist, "404.html"), page("/404"));
console.log("  prerender /404.html");

const today = new Date().toISOString().slice(0, 10);
const indexable = routes.filter((r) => !r.noindex);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map((r) => `  <url><loc>${SITE}${r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`)
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log(`  sitemap.xml (${indexable.length} URLs)`);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
