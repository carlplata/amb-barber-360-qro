import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Star } from "lucide-react";
import { userSegments, googleReviews } from "@/data/landing-page";
import { pixelTrackers } from "@/lib/pixel";
import { useWa, buildWhatsAppUrl } from "@/lib/whatsapp";
import { UserSegmentsSection } from "@/components/sections/UserSegmentsSection";

export function Hero() {
    const wa = useWa();
    const selectedId = wa.segmentId;

    // Auto-scroll to title on selection change (for mobile feedback loop)
    useEffect(() => {
        if (selectedId) {
            const heroElement = document.getElementById("hero-title-container");
            if (heroElement) {
                // Introvert scroll: only if we are significantly scrolled down
                const rect = heroElement.getBoundingClientRect();
                if (rect.top < 0 || rect.bottom > window.innerHeight) {
                    heroElement.scrollIntoView({ behavior: "smooth", block: "center" });
                }
            }
        }
    }, [selectedId]);

    // Video de fondo diferido: se muestra el poster de inmediato y el MP4 (1.4 MB)
    // se descarga hasta que la página terminó de cargar y el video está en pantalla.
    const videoRef = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const video = videoRef.current;
        if (!video || typeof IntersectionObserver === "undefined") return;
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

        const start = () => {
            video.querySelectorAll<HTMLSourceElement>("source[data-src]").forEach((s) => {
                s.src = s.dataset.src ?? "";
                s.removeAttribute("data-src");
            });
            video.load();
            video.play().catch(() => {});
        };

        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            observer.disconnect();
            if (document.readyState === "complete") start();
            else window.addEventListener("load", start, { once: true });
        });
        observer.observe(video);
        return () => {
            observer.disconnect();
            window.removeEventListener("load", start);
        };
    }, []);

    const activeSegment = selectedId ? userSegments.find(s => s.id === selectedId) : null;

    const headline = activeSegment
        ? activeSegment.heroHeadline
        : "Conviértete en Barbero Profesional desde Cero en Querétaro";

    const subheadline = activeSegment
        ? activeSegment.heroSubheadline
        : "Curso con RVOE y STPS, 5 certificaciones y 90% de práctica con modelos reales.";

    const ctaText = activeSegment ? activeSegment.cta : "Agenda tu Clase Muestra Gratis";
    const ctaLink = buildWhatsAppUrl("claseMuestra", wa);

    const handlePrimaryClick = () => {
        pixelTrackers.trackWhatsApp("hero", ctaText);
    };

    return (
        <section id="hero" className="relative min-h-fit sm:min-h-screen flex items-center justify-center text-white pt-24 pb-12 overflow-hidden">
            <Helmet>
                <link rel="preload" as="image" href="/videos/hero-poster.webp" fetchPriority="high" />
            </Helmet>
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="none"
                    poster="/videos/hero-poster.webp"
                    onPlay={() => pixelTrackers.trackVideoPlay("Hero Background")}
                    className="w-full h-full object-cover opacity-80 grayscale-[10%]"
                >
                    <source data-src="/videos/hero-background.mp4" type="video/mp4" />
                    Tu navegador no soporta el video.
                </video>
                <div className="absolute inset-0 bg-neutral-950/60" />
            </div>

            <div className="max-w-6xl mx-auto text-center px-4 z-10 relative animate-fade-in-up flex flex-col items-center">
                {/* Logo Section */}
                <img
                    src="/images/brand/logo-amb.webp"
                    alt="AMB Asociación Mexicana de Barbería"
                    width={560}
                    height={161}
                    decoding="async"
                    className="w-24 sm:w-40 md:w-48 lg:w-56 mx-auto mb-6 sm:mb-8 object-contain animate-bounce-in opacity-90 drop-shadow-2xl"
                />

                {/* Dynamic Text Section */}
                <div id="hero-title-container" className="w-full max-w-[95vw] sm:max-w-5xl mx-auto transition-all duration-500 min-h-[100px] sm:min-h-[200px] flex flex-col justify-center px-2">
                    <h1 key={selectedId + "-h1"} className="font-heading font-black mb-4 leading-[1.1] uppercase tracking-wider gradient-platinum break-words whitespace-normal drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
                        {headline}
                    </h1>
                    <p key={selectedId + "-p"} className="text-gray-100 text-base sm:text-lg md:text-xl font-light mb-6 max-w-2xl mx-auto animate-fade-in px-4 tracking-wide leading-relaxed drop-shadow-md">
                        {subheadline}
                    </p>
                    <a
                        href={googleReviews.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => pixelTrackers.trackCTA("hero", "Reseñas Google")}
                        className="inline-flex items-center gap-2 self-center rounded-full bg-black/40 border border-white/15 px-4 py-1.5 text-sm text-gray-100 hover:bg-black/60 transition-colors"
                    >
                        <span className="flex text-yellow-400" aria-hidden="true">
                            {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </span>
                        <span><strong>{googleReviews.rating}</strong> en Google · {googleReviews.count} reseñas · +500 egresados</span>
                    </a>
                </div>

                {/* Dynamic Segmentation Grid */}
                <div className="w-full max-w-5xl mb-8">
                    <UserSegmentsSection selectedId={selectedId} />
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-sm sm:max-w-none mx-auto mt-4">
                    <a href={ctaLink} target="_blank" rel="noopener noreferrer" onClick={handlePrimaryClick} className="w-full sm:w-auto btn-primary h-12 text-base shadow-xl hover:shadow-2xl text-center whitespace-nowrap">
                        {ctaText}
                    </a>
                    <a href={buildWhatsAppUrl("asesor", wa)} target="_blank" rel="noopener noreferrer" onClick={() => pixelTrackers.trackWhatsApp("hero", "Hablar con asesor")} className="w-full sm:w-auto btn-outline h-12 text-base text-center whitespace-nowrap">
                        Hablar con asesor
                    </a>
                </div>
            </div>
        </section>
    );
}
