import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/landing-page";

interface FAQSectionProps {
    /** Subconjunto de preguntas (por defecto, todas). */
    items?: { question: string; answer: string }[];
    title?: string;
}

/**
 * Usa <details> nativo: las respuestas quedan en el HTML aunque estén cerradas,
 * para que Google y las IAs las lean.
 */
export function FAQSection({ items = faqs, title = "Preguntas Frecuentes" }: FAQSectionProps) {
    return (
        <section id="faq" className="py-12 sm:py-20 bg-gray-50 text-black">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 font-heading uppercase tracking-wider">
                    {title}
                </h2>
                <div className="w-full bg-white rounded-xl shadow-sm border overflow-hidden divide-y">
                    {items.map((faq) => (
                        <details key={faq.question} className="group px-4 sm:px-6">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-sm sm:text-lg hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                                <h3>{faq.question}</h3>
                                <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" />
                            </summary>
                            <p className="text-gray-600 text-sm sm:text-base pb-4 leading-relaxed">{faq.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
