import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Slider1 from "../assets/slider1.png";
import Slider2 from "../assets/slider2.jpg";

interface Slide {
    src: string;
    alt: string;
}

const SLIDES: Slide[] = [
    {
        src: Slider1,
        alt: "Welcome to Lyceum of San Pedro",
    },
    {
        src: Slider2,
        alt: "Excellence in education",
    },
    {
        src: "https://placehold.co/1600x700/1e3a8a/eab308?text=Enroll+Now",
        alt: "Enroll now",
    },
];

const AUTOPLAY_INTERVAL = 5000; // ms

export default function ImageSlider() {
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const goTo = useCallback((index: number) => {
        setCurrent((index + SLIDES.length) % SLIDES.length);
    }, []);

    const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
    const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

    // Auto-play, paused on hover/focus and reset whenever the slide changes
    useEffect(() => {
        if (isPaused) return;

        timeoutRef.current = setTimeout(goNext, AUTOPLAY_INTERVAL);
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, [current, isPaused, goNext]);

    return (
        <div
            className="relative w-full overflow-hidden bg-gray-100"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            role="region"
            aria-label="Image slideshow"
        >
            {/* Aspect-ratio box keeps the slider responsive without layout shift */}
            <div className="relative aspect-[16/7] w-full sm:aspect-[16/6] lg:aspect-[16/5]">
                {SLIDES.map((slide, index) => (
                    <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
                            index === current ? "opacity-100" : "opacity-0"
                        }`}
                        aria-hidden={index !== current}
                    />
                ))}

                {/* Subtle gradient at the bottom so dots stay readable on bright images */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

                {/* Prev / Next arrows */}
                <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-blue-900 shadow-md transition-all hover:bg-white hover:scale-110 sm:left-5"
                >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                </button>
                <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 text-blue-900 shadow-md transition-all hover:bg-white hover:scale-110 sm:right-5"
                >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
                </button>

                {/* Dot indicators */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
                    {SLIDES.map((slide, index) => (
                        <button
                            key={slide.src}
                            type="button"
                            onClick={() => goTo(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={index === current}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                index === current
                                    ? "w-6 bg-yellow-500"
                                    : "w-2 bg-white/70 hover:bg-white"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}