import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useWhatsAppUrl } from "@/lib/whatsapp";
import { pixelTrackers } from "@/lib/pixel";

export function StickyCTA() {
    const url = useWhatsAppUrl("claseMuestra");
    return (
        <div className="fixed bottom-4 right-4 left-4 z-50 md:hidden animate-fade-in-up">
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pixelTrackers.trackWhatsApp("sticky_cta", "Clase Muestra Gratis")}
        className="flex items-center justify-center gap-2 w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-6 rounded-full shadow-lg transition-all transform hover:scale-105"
            >
                <WhatsAppIcon className="w-6 h-6" />
                <span>Agenda tu Clase Muestra Gratis</span>
            </a>
        </div>
    );
}
