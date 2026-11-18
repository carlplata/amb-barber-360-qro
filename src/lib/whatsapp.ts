import { useSyncExternalStore } from "react";
import { whatsappNumber, userSegments } from "@/data/landing-page";
import { getRef } from "@/lib/attribution";

/**
 * Único canal de conversión: WhatsApp oficial.
 * El objetivo que el visitante elige en el Hero se guarda aquí y se agrega
 * al mensaje de TODOS los botones, para que el asesor sepa qué ofrecer.
 */

let selectedSegmentId: string | null = null;
const listeners = new Set<() => void>();

export function setSelectedSegment(id: string | null) {
    selectedSegmentId = id;
    listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function useSelectedSegment() {
    return useSyncExternalStore(subscribe, () => selectedSegmentId, () => null);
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

export function buildWhatsAppUrl(intent: WhatsAppIntent, segmentId: string | null, extra?: string) {
    const segment = segmentId ? userSegments.find((s) => s.id === segmentId) : null;
    const parts: string[] = [intents[intent]];
    if (extra) parts.push(extra);
    if (segment) parts.push(`Mi objetivo: ${segment.title}.`);
    parts.push(`(Ref: ${getRef()})`);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(parts.join(" "))}`;
}

/** Hook para componentes: el link se actualiza solo al elegir un objetivo. */
export function useWhatsAppUrl(intent: WhatsAppIntent, extra?: string) {
    const segmentId = useSelectedSegment();
    return buildWhatsAppUrl(intent, segmentId, extra);
}
