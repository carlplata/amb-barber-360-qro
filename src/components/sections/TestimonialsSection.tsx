import { Star } from "lucide-react";
import { googleReviews } from "@/data/landing-page";
import { pixelTrackers } from "@/lib/pixel";

/**
 * Prueba social real: calificación de Google. Cuando Marketing entregue los videos
 * de exalumnos (con autorización), se agregan aquí.
 */
export function TestimonialsSection() {
    return (
        <section id="testimonios" className="py-12 sm:py-20 bg-neutral-950 text-white">
            <div className="max-w-3xl mx-auto px-4 text-center">
                <h2 className="font-heading font-bold mb-8 uppercase tracking-wider gradient-text">
                    Lo que dicen nuestros alumnos
                </h2>
                <div className="rounded-3xl border border-white/10 bg-neutral-900 px-6 py-10 sm:px-10">
                    <p className="text-6xl sm:text-7xl font-black font-heading text-white leading-none">{googleReviews.rating}</p>
                    <div role="img" className="flex justify-center text-yellow-400 my-4" aria-label={`${googleReviews.rating} de 5 estrellas`}>
                        {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-7 h-7 fill-current" />)}
                    </div>
                    <p className="text-neutral-300 text-lg mb-2">
                        Calificación en Google con <strong className="text-white">{googleReviews.count} reseñas</strong> de alumnos y egresados.
                    </p>
                    <p className="text-neutral-400 text-sm mb-8">Más de 500 egresados en Querétaro.</p>
                    <a
                        href={googleReviews.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => pixelTrackers.trackCTA("testimonials", "Leer reseñas Google")}
                        className="inline-flex items-center gap-2 btn-outline px-6 py-3"
                    >
                        Leer las reseñas en Google
                    </a>
                </div>
            </div>
        </section>
    );
}
