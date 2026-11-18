/**
 * Origen del visitante (de qué anuncio o sitio llegó).
 * Se agrega como "Ref: …" al mensaje de WhatsApp para que el asesor y GHL
 * sepan qué campaña trajo a cada prospecto y se pueda medir quién se inscribe.
 *
 * Para que funcione, los anuncios deben llevar parámetros UTM, por ejemplo:
 *   ambbarberia.mx/?utm_source=facebook&utm_campaign=dic-intensivo&utm_content=video-alumno
 */

const STORAGE_KEY = "amb_ref";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // se recuerda 30 días

interface StoredRef {
    ref: string;
    savedAt: number;
}

function slug(v: string) {
    return v.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9áéíóúñ_.-]/gi, "").slice(0, 40);
}

function fromReferrer(): string | null {
    if (!document.referrer) return null;
    let host: string;
    try {
        host = new URL(document.referrer).hostname.replace(/^www\./, "");
    } catch {
        return null;
    }
    if (host === location.hostname) return null;
    if (host.includes("google.")) return "google-organico";
    if (host.includes("instagram.")) return "instagram";
    if (host.includes("facebook.") || host === "fb.com" || host.startsWith("l.facebook")) return "facebook";
    if (host.includes("tiktok.")) return "tiktok";
    if (host.includes("bing.")) return "bing";
    return slug(host);
}

function detect(): string | null {
    const q = new URLSearchParams(location.search);
    const source = q.get("utm_source");
    if (source) {
        return [source, q.get("utm_campaign"), q.get("utm_content")]
            .filter((v): v is string => !!v)
            .map(slug)
            .join("/");
    }
    if (q.get("gclid") || q.get("gbraid") || q.get("wbraid")) return "google-ads";
    if (q.get("fbclid")) return "meta-ads";
    if (q.get("ttclid")) return "tiktok-ads";
    return fromReferrer();
}

function read(): StoredRef | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const stored = JSON.parse(raw) as StoredRef;
        return Date.now() - stored.savedAt < TTL_MS ? stored : null;
    } catch {
        return null;
    }
}

let current: string | null = null;

/** Se llama una vez al cargar la página. Un origen nuevo reemplaza al anterior (último clic). */
export function initAttribution() {
    const detected = detect();
    if (detected) {
        current = detected;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ ref: detected, savedAt: Date.now() }));
        } catch { /* modo privado: solo en memoria */ }
    } else {
        current = read()?.ref ?? null;
    }
}

/** Código corto para el mensaje; "web" si llegó directo. */
export function getRef(): string {
    return current ?? "web";
}
