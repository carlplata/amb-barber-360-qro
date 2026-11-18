import { CalendarDays, Clock, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { pixelTrackers } from "@/lib/pixel";
import { useSheetTab, isYes, type SheetRow } from "@/lib/sheet";
import { useSelectedSegment, buildWhatsAppUrl, useWhatsAppUrl } from "@/lib/whatsapp";

interface Group {
    modality: string;
    days: string;
    schedule: string;
    start: Date;
    seats: number | null;
}

/** Acepta DD/MM/AAAA (formato de la hoja) o AAAA-MM-DD. */
function parseDate(value: string): Date | null {
    const v = value.trim();
    let m = v.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return null;
}

/** Convierte las filas de la pestaña "Grupos": solo visibles y con fecha de hoy en adelante. */
function toGroups(rows: SheetRow[]): Group[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return rows
        .filter((r) => isYes(r["Mostrar"]))
        .map((r) => {
            const seats = (r["Lugares disponibles"] ?? "").replace(/\D/g, "");
            return {
                modality: r["Modalidad"] ?? "",
                days: r["Días"] ?? "",
                schedule: r["Horario"] ?? "",
                start: parseDate(r["Fecha de inicio"] ?? ""),
                seats: seats === "" ? null : Number(seats),
            };
        })
        .filter((g): g is Group => !!g.start && g.start >= today && !!g.modality)
        .sort((a, b) => a.start.getTime() - b.start.getTime());
}

const dateFmt = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" });

export function UpcomingGroupsSection() {
    const segmentId = useSelectedSegment();
    const horariosUrl = useWhatsAppUrl("horarios");
    const { data: groups } = useSheetTab<Group[]>("Grupos", toGroups, []);

    return (
        <section id="proximos-grupos" className="py-12 sm:py-20 bg-black text-white">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="font-heading font-bold text-center text-2xl sm:text-4xl mb-3 uppercase tracking-wider gradient-text">
                    Próximos grupos
                </h2>
                <p className="text-center text-neutral-400 mb-10">Los lugares son limitados: máximo 15 alumnos por grupo.</p>

                {groups.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                        {groups.map((g, i) => {
                            const full = g.seats === 0;
                            const startText = dateFmt.format(g.start);
                            const url = buildWhatsAppUrl(
                                "apartarLugar",
                                segmentId,
                                `Me interesa el grupo ${g.modality} que inicia el ${startText}.`
                            );
                            return (
                                <div key={i} className="rounded-2xl border border-white/10 bg-neutral-900 p-5 sm:p-6 flex flex-col">
                                    <div className="flex items-start justify-between gap-3 mb-4">
                                        <h3 className="font-heading font-bold text-lg sm:text-xl text-primary">{g.modality}</h3>
                                        {g.seats !== null && (
                                            <span className={`shrink-0 text-xs font-bold px-3 py-1 rounded-full ${
                                                full ? "bg-red-500/15 text-red-400" : g.seats <= 5 ? "bg-amber-500/15 text-amber-400" : "bg-green-500/15 text-green-400"
                                            }`}>
                                                {full ? "Lleno" : `Quedan ${g.seats} ${g.seats === 1 ? "lugar" : "lugares"}`}
                                            </span>
                                        )}
                                    </div>
                                    <ul className="space-y-2 text-sm text-neutral-200 mb-5">
                                        <li className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-primary" /> Inicia el <strong>{startText}</strong></li>
                                        {g.days && <li className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> {g.days}</li>}
                                        {g.schedule && <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {g.schedule}</li>}
                                    </ul>
                                    {!full && (
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={() => pixelTrackers.trackWhatsApp("upcoming_groups", g.modality)}
                                            className="mt-auto inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors"
                                        >
                                            <WhatsAppIcon className="w-5 h-5" /> Apartar mi lugar
                                        </a>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center rounded-2xl border border-white/10 bg-neutral-900 p-8">
                        <p className="text-neutral-200 mb-5">Abrimos grupos nuevos cada mes, entre semana y en fin de semana.</p>
                        <a
                            href={horariosUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => pixelTrackers.trackWhatsApp("upcoming_groups", "Preguntar fechas")}
                            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                        >
                            <WhatsAppIcon className="w-5 h-5" /> Pregunta por el próximo grupo
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
