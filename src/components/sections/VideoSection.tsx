import { useState } from "react";
import { Play } from "lucide-react";
import { pixelTrackers } from "@/lib/pixel";

const VIDEO_SRC =
    "https://www.facebook.com/plugins/video.php?height=315&href=https%3A%2F%2Fwww.facebook.com%2Fasociacionmexicanadebarberia%2Fvideos%2F2906440829675027%2F&show_text=false&width=560&t=0&autoplay=1";

/**
 * El video de Facebook se carga solo al dar clic: la página abre más rápido
 * y en celular ya no se ve el cuadro gris mientras carga.
 */
export function VideoSection() {
    const [playing, setPlaying] = useState(false);

    return (
        <section id="escuela" className="py-12 sm:py-20 bg-black text-white">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-2xl sm:text-4xl font-bold mb-6 sm:mb-12 font-heading uppercase tracking-wider">
                    Conoce Nuestra Escuela
                </h2>
                <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden shadow-2xl relative">
                    {playing ? (
                        <iframe
                            width="100%"
                            height="100%"
                            src={VIDEO_SRC}
                            className="border-0 overflow-hidden"
                            allowFullScreen
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            title="Video de la escuela de barbería AMB"
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => {
                                setPlaying(true);
                                pixelTrackers.trackVideoPlay("Escuela Showcase");
                            }}
                            className="group absolute inset-0 w-full h-full"
                            aria-label="Reproducir video de la escuela"
                        >
                            <img
                                src="/images/galeria-1.webp"
                                alt="Alumnos practicando en la escuela de barbería AMB en Querétaro"
                                width={1280}
                                height={720}
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                            <span className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                            <span className="absolute inset-0 flex items-center justify-center">
                                <span className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary text-black shadow-glow group-hover:scale-110 transition-transform">
                                    <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1" />
                                </span>
                            </span>
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
