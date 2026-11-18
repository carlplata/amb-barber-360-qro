import { useState } from "react";
import { modalities, fallbackPrices, type PricePlan } from "@/data/landing-page";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { pixelTrackers } from "@/lib/pixel";
import { useSheetTab, isYes, type SheetRow } from "@/lib/sheet";
import { useWa, buildWhatsAppUrl } from "@/lib/whatsapp";

const mxn = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

/** Convierte las filas de la pestaña "Precios" de Google Sheets. */
function toPlans(rows: SheetRow[]): PricePlan[] {
    const plans = rows
        .filter((r) => isYes(r["Mostrar"]))
        .map((r) => ({
            modality: (r["Modalidad"] ?? "").toLowerCase().includes("6") ? "6 meses" : "3 meses",
            plan: r["Plan"] ?? "",
            price: Number((r["Precio (MXN)"] ?? "").replace(/[^\d.]/g, "")),
            label: r["Etiqueta"] ?? "",
            detail: r["Detalle"] ?? "",
            featured: isYes(r["Destacado"]),
        }) as PricePlan)
        .filter((p) => p.plan && p.price > 0);
    return plans.length ? plans : fallbackPrices;
}

export function PricingSection({ initialModality = 0 }: { initialModality?: 0 | 1 }) {
    const [selected, setSelected] = useState<number>(initialModality); // 0 = 3 meses, 1 = 6 meses
    const wa = useWa();
    const { data: plans } = useSheetTab("Precios", toPlans, fallbackPrices);

    const modality = modalities[selected];
    const visible = plans.filter((p) => p.modality === modality.key);
    const perClass = plans.filter((p) => /clase/i.test(p.plan)).map((p) => p.price);
    const fromPrice = perClass.length ? Math.min(...perClass) : null;

    const handleModalityChange = (index: number) => {
        pixelTrackers.trackCTA("pricing_modality", modalities[index].title);
        setSelected(index);
    };

    return (
        <section id="pricing" className="py-12 sm:py-24 bg-neutral-900 text-white relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 relative z-10">
                <div className="text-center mb-10 sm:mb-14">
                    <h2 className="font-heading font-bold text-2xl sm:text-5xl mb-4 uppercase tracking-wide sm:tracking-wider gradient-text">
                        Planes de Inversión
                    </h2>
                    {fromPrice && (
                        <p className="text-white text-xl sm:text-2xl font-bold mb-2">
                            Desde <span className="text-primary">{mxn.format(fromPrice)}</span> por clase
                        </p>
                    )}
                    <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto">
                        Elige tu modalidad y la forma de pago que mejor se adapte a ti.
                    </p>
                </div>

                {/* Selector de modalidad */}
                <div className="flex p-1.5 bg-neutral-800/50 rounded-2xl w-full max-w-lg mx-auto mb-8 border border-white/5" role="tablist">
                    {modalities.map((m, index) => (
                        <button
                            key={m.key}
                            role="tab"
                            aria-selected={selected === index}
                            onClick={() => handleModalityChange(index)}
                            className={`flex-1 py-3 px-4 rounded-xl text-sm sm:text-base font-bold transition-colors duration-300 flex items-center justify-center gap-2 ${
                                selected === index ? "bg-primary text-black shadow-glow-sm" : "text-neutral-400 hover:text-white"
                            }`}
                        >
                            <span className="text-lg">{m.icon}</span>
                            {m.title.split("(")[0]}
                        </button>
                    ))}
                </div>
                <p className="text-center text-neutral-400 text-sm mb-8">{modality.desc}</p>

                {/* Planes */}
                <div key={selected} className={`grid grid-cols-2 gap-3 sm:gap-4 mb-8 animate-fade-in ${visible.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                    {visible.map((p) => {
                        const url = buildWhatsAppUrl(
                            "apartarLugar",
                            wa,
                            `Me interesa el plan ${p.plan} (${mxn.format(p.price)}) de la modalidad ${modality.title}.`
                        );
                        return (
                            <a
                                key={p.plan}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    pixelTrackers.trackPricing(p.plan, modality.title);
                                    pixelTrackers.trackWhatsApp("pricing_table", p.plan);
                                }}
                                className={`group relative flex flex-col items-center text-center p-4 sm:p-6 rounded-2xl border transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                                    p.featured
                                        ? "bg-primary border-primary text-black shadow-glow col-span-2 lg:col-span-1"
                                        : "bg-neutral-800/60 border-white/10 text-white hover:border-primary/50"
                                }`}
                            >
                                {p.featured && (
                                    <span className="absolute -top-3 bg-black text-primary text-[11px] font-bold px-3 py-1 rounded-full">
                                        RECOMENDADO ⭐
                                    </span>
                                )}
                                <span className={`text-xs uppercase font-bold tracking-wide mb-2 ${p.featured ? "text-black/70" : "text-primary"}`}>
                                    {p.plan}
                                </span>
                                <span className="text-2xl sm:text-3xl font-black font-heading">{mxn.format(p.price)}</span>
                                {p.label && (
                                    <span className={`mt-2 text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-full ${p.featured ? "bg-black/15" : "bg-green-500/15 text-green-400"}`}>
                                        {p.label}
                                    </span>
                                )}
                                {p.detail && (
                                    <span className={`mt-2 text-xs ${p.featured ? "text-black/80" : "text-neutral-400"}`}>{p.detail}</span>
                                )}
                                <span className={`mt-3 inline-flex items-center gap-1.5 text-xs font-bold ${p.featured ? "text-black" : "text-green-400"}`}>
                                    <WhatsAppIcon className="w-4 h-4" /> Apartar lugar
                                </span>
                            </a>
                        );
                    })}
                </div>

                <p className="text-center text-neutral-500 text-xs mt-6">
                    Al dar clic hablarás por WhatsApp con un asesor. Precios en pesos mexicanos.
                </p>
            </div>
        </section>
    );
}
