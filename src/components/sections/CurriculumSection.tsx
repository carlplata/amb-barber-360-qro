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
                    De cero a técnicas avanzadas, con práctica en modelos reales en cada clase y un examen al cerrar cada bloque.
                </p>

                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {curriculum.map((m, i) => (
                        <li key={m.module} className="rounded-2xl border border-white/10 bg-neutral-900 p-5 sm:p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="text-3xl" aria-hidden="true">{m.icon}</span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wide text-primary">
                                        Módulo {i + 1} · {m.classes}
                                    </p>
                                    <h3 className="font-heading font-bold text-lg leading-tight">{m.module}</h3>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {m.topics.map((t) => (
                                    <li key={t} className="flex items-start gap-2 text-sm text-neutral-300">
                                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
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
