import { getRef } from "@/lib/whatsapp";

declare function fbq(...args: unknown[]): void;
declare function gtag(...args: unknown[]): void;

// Standard Event Names
export const PIXEL_EVENTS = {
    LEAD: "Lead",
    CONTACT: "Contact",
    FIND_LOCATION: "FindLocation",
    VIEW_CONTENT: "ViewContent",
    SELECT_CONTENT: "SelectContent",
} as const;

// Custom Event Names
export const CUSTOM_EVENTS = {
    CTA_CLICK: "CTAClick",
    WHATSAPP_CLICK: "WhatsAppClick",
    PRICING_INTERACTION: "PricingInteraction",
    SEGMENT_SELECTION: "SegmentSelection",
    VIDEO_PLAY: "VideoPlay",
} as const;

interface TrackingParams {
    location?: string;
    button_text?: string;
    label?: string;
    plan_name?: string;
    modality?: string;
    segment_id?: string;
    video_title?: string;
    [key: string]: unknown;
}

/**
 * Generic tracking function with safety checks and console logging for debugging
 */
export function trackEvent(eventName: string, params?: TrackingParams, isCustom = true) {
    // Defer tracking so it never delays the visual response to a click (INP)
    setTimeout(() => sendEvent(eventName, params, isCustom), 0);
}

function sendEvent(eventName: string, params: TrackingParams | undefined, isCustom: boolean) {
    // Mismo evento, con el mismo nombre, también a GA4.
    if (typeof gtag !== "undefined") {
        gtag("event", eventName, { ...params, event_source: isCustom ? "custom" : "standard" });
    }

    if (typeof fbq !== "undefined") {
        if (isCustom) {
            fbq("trackCustom", eventName, params);
        } else {
            fbq("track", eventName, params);
        }
        
        // Debugging log (visible in development)
        if (import.meta.env.DEV) {
            console.log(`[Pixel] ${isCustom ? 'Custom' : 'Standard'} Event: ${eventName}`, params);
        }
    } else {
        if (import.meta.env.DEV) {
            console.warn(`[Pixel] fbq not defined. Event ${eventName} not tracked.`, params);
        }
    }
}

/** Google Analytics 4 (G-LL9V82V3VF). Diferido igual que el Pixel. */
export function gaEvent(name: string, params?: Record<string, unknown>) {
    setTimeout(() => {
        if (typeof gtag !== "undefined") gtag("event", name, params);
    }, 0);
}

// Helper Trackers
export const pixelTrackers = {
    // Lead / WhatsApp
    trackWhatsApp: (location: string, label: string) => {
        trackEvent(PIXEL_EVENTS.LEAD, { location, label, type: "WhatsApp", lead_ref: getRef() }, false);
        trackEvent(CUSTOM_EVENTS.WHATSAPP_CLICK, { location, label });
        gaEvent("generate_lead", { method: "whatsapp", location, label, lead_ref: getRef() });
    },

    // CTAs
    trackCTA: (location: string, label: string) => {
        trackEvent(PIXEL_EVENTS.CONTACT, { location, label }, false);
        trackEvent(CUSTOM_EVENTS.CTA_CLICK, { location, label });
        gaEvent("cta_click", { location, label });
    },

    // Pricing
    trackPricing: (planName: string, modality: string) => {
        trackEvent(PIXEL_EVENTS.SELECT_CONTENT, { plan_name: planName, modality, content_type: "product" }, false);
        trackEvent(CUSTOM_EVENTS.PRICING_INTERACTION, { plan_name: planName, modality });
        gaEvent("select_plan", { plan_name: planName, modality });
    },

    // Segments
    trackSegment: (segmentId: string) => {
        trackEvent(PIXEL_EVENTS.SELECT_CONTENT, { segment_id: segmentId, content_type: "user_segment" }, false);
        trackEvent(CUSTOM_EVENTS.SEGMENT_SELECTION, { segment_id: segmentId });
        gaEvent("select_content", { content_type: "user_segment", content_id: segmentId });
    },

    // Location
    trackLocation: (type: "google_maps" | "address" | "phone") => {
        trackEvent(PIXEL_EVENTS.FIND_LOCATION, { type }, false);
    },

    // Videos
    trackVideoPlay: (videoTitle: string) => {
        trackEvent(CUSTOM_EVENTS.VIDEO_PLAY, { video_title: videoTitle });
    }
};

/**
 * Legacy support for trackLead
 */
export function trackLead() {
    pixelTrackers.trackWhatsApp("generic", "legacy_track_lead");
}
