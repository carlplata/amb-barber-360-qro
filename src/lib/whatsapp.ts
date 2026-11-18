import { useSyncExternalStore } from "react";
import { whatsappNumber, userSegments } from "@/data/landing-page";
import { detectRef } from "@/lib/attribution";

/**
 * Único canal de conversión: WhatsApp oficial.
 * Estado compartido por todos los botones:
 *  - segmentId: el objetivo que el visitante eligió en el Hero.
 *  - ref: de qué anuncio o sitio llegó (ver lib/attribution.ts).
 * Arranca igual en el servidor y en el navegador ("web", sin objetivo) para que el HTML
 * pre-generado coincida; startWhatsAppTracking() lo actualiza al cargar la página.
 */
export interface WaState {
    segmentId: string | null;
    ref: string;
}

const initial: WaState = { segmentId: null, ref: "web" };
let state: WaState = initial;
const listeners = new Set<() => void>();

function setState(patch: Partial<WaState>) {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

/** Se llama una vez en el navegador, después de hidratar. */
export function startWhatsAppTracking() {
    setState({ ref: detectRef() });
}

export function setSelectedSegment(id: string | null) {
    setState({ segmentId: id });
}

export const getRef = () => state.ref;

export function useWa(): WaState {
    return useSyncExternalStore(subscribe, () => state, () => initial);
}

export function useSelectedSegment() {
    return useWa().segmentId;
}

/** Mensajes según lo que el visitante quiere hacer. */
const intents = {
    claseMuestra: "Hola, quiero agendar mi Clase Muestra gratis.",
    apartarLugar: "Hola, quiero apartar mi lugar en el curso de barbería.",
    horarios: "Hola, quiero saber los horarios y la fecha del próximo grupo.",
    videollamada: "Hola, quisiera agendar una videollamada para conocer la escuela.",
    asesor: "Hola, quiero información del curso de barbería.",
    master: "Hola, quiero información de los Cursos Master.",
} as const;

export type WhatsAppIntent = keyof typeof intents;

export function buildWhatsAppUrl(intent: WhatsAppIntent, wa: WaState, extra?: string) {
    const segment = wa.segmentId ? userSegments.find((s) => s.id === wa.segmentId) : null;
    const parts: string[] = [intents[intent]];
    if (extra) parts.push(extra);
    if (segment) parts.push(`Mi objetivo: ${segment.title}.`);
    parts.push(`(Ref: ${wa.ref})`);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(parts.join(" "))}`;
}

/** Hook para componentes: el link se actualiza solo al elegir objetivo o detectar origen. */
export function useWhatsAppUrl(intent: WhatsAppIntent, extra?: string) {
    return buildWhatsAppUrl(intent, useWa(), extra);
}
