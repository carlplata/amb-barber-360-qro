import { CheckCircle2 } from "lucide-react";
import { curriculum } from "@/data/landing-page";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { useWhatsAppUrl } from "@/lib/whatsapp";
import { pixelTrackers } from "@/lib/pixel";

export function CurriculumSection() {
    const url = useWhatsAppUrl("asesor", "Quiero conocer el temario completo.");

    return (
        <section id="temario" className="py-12 sm:py-20 bg-neutral-950 text-white">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="font-heading font-bold text-center text-2xl sm:text-4xl mb-3 uppercase tracking-wider gradient-text">
                    Lo que vas a aprender
                </h2>
                <p className="text-center text-neutral-400 max-w-2xl mx-auto mb-10 sm:mb-14">
                    25 clases: de cero a técnicas avanzadas, con práctica en modelos reales, un examen al cerrar cada bloque y un módulo para emprender.
                </p>

                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {curriculum.map((m, i) => {
                        const featured = "featured" in m && m.featured;
                        return (
                            <li
                                key={m.module}
                                className={`rounded-2xl border p-5 sm:p-6 ${
                                    featured
                                        ? "sm:col-span-2 lg:col-span-3 border-primary bg-gradient-to-r from-amber-500/15 via-primary/10 to-transparent"
                                        : "border-white/10 bg-neutral-900"
                                }`}
                            >
                                <div className={featured ? "lg:flex lg:items-start lg:gap-10" : ""}>
                                    <div className={featured ? "lg:w-1/3 mb-4 lg:mb-0" : ""}>
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="text-3xl" aria-hidden="true">{m.icon}</span>
                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-wide text-primary">
                                                    Módulo {i + 1} · {m.classes}
                                                </p>
                                                <h3 className={`font-heading font-bold leading-tight ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}>{m.module}</h3>
                                            </div>
                                        </div>
                                        {"description" in m && m.description && (
                                            <p className="text-sm text-neutral-200">{m.description}</p>
                                        )}
                                    </div>
                                    <ul className={`space-y-2 ${featured ? "lg:flex-1 lg:grid lg:grid-cols-3 lg:gap-4 lg:space-y-0" : ""}`}>
                                        {m.topics.map((t) => (
                                            <li key={t} className="flex items-start gap-2 text-sm text-neutral-300">
                                                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </li>
                        );
                    })}
                </ol>

                <div className="text-center mt-10">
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
