import { curriculum, entrepreneurModule } from "@/data/landing-page";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useWhatsAppUrl } from "@/lib/whatsapp";
import { pixelTrackers } from "@/lib/pixel";

export function CurriculumSection() {
    const url = useWhatsAppUrl("asesor", "Quiero conocer el temario completo.");

    return (
        <section id="temario" className="py-12 sm:py-20 bg-neutral-950 text-white">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="font-heading font-bold text-center text-2xl sm:text-4xl mb-3 uppercase tracking-wider gradient-text">
                    Lo que vas a aprender
                </h2>
                <p className="text-center text-neutral-400 max-w-xl mx-auto mb-8 sm:mb-12">
                    25 clases para llevarte de cero a nivel avanzado.
                </p>

                <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                    {curriculum.map((m) => (
                        <li key={m.module} className="flex items-center gap-3 rounded-xl border border-white/10 bg-neutral-900 px-4 py-4">
                            <span className="text-2xl sm:text-3xl" aria-hidden="true">{m.icon}</span>
                            <span className="font-heading font-bold text-sm sm:text-base leading-tight">{m.module}</span>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-4 rounded-xl border border-primary bg-gradient-to-r from-amber-500/15 via-primary/10 to-transparent px-4 py-4 sm:px-6">
                    <span className="text-3xl" aria-hidden="true">{entrepreneurModule.icon}</span>
                    <div>
                        <p className="font-heading font-bold text-base sm:text-lg leading-tight">{entrepreneurModule.module}</p>
                        <p className="text-sm text-neutral-300">{entrepreneurModule.description}</p>
                    </div>
                </div>

                <div className="text-center mt-8">
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => pixelTrackers.trackWhatsApp("curriculum", "Temario completo")}
                        className="inline-flex items-center gap-2 btn-outline px-6 py-3"
                    >
                        <WhatsAppIcon className="w-5 h-5" /> Pide el temario completo
                    </a>
                </div>
            </div>
        </section>
    );
}
