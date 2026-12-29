"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const SLIDE_SECONDS = 4;

type Slide = {
  label: string;
  title: string;
  text: string;
  href: string;
  button: string;
  background: string;
  /** Optional photo: import it from "@/assets/..." and set it here. */
  image?: StaticImageData;
};

const slides: Slide[] = [
  {
    label: "Techstream Group",
    title: "Engineering excellence across industries",
    text: "Chocolate processing equipment and heavy industrial machinery, all from one company.",
    href: "/products",
    button: "View All Products",
    background: "gradient-navy",
  },
  {
    label: "Chocolate Equipment",
    title: "From bean to bar, precision at every stage",
    text: "Tempering machines, enrobing lines, cooling tunnels, depositors and more.",
    href: "/products#chocolate-equipment",
    button: "View Chocolate Equipment",
    background: "gradient-steel",
  },
  {
    label: "Industrial Machinery",
    title: "Heavy industry. Precision built.",
    text: "Hydraulic presses, conveyors, crushers, dryers and more.",
    href: "/products#industrial-machinery",
    button: "View Industrial Machinery",
    background: "gradient-navy",
  },
];

const controlClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/25";

export function HeroCarousel() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla]);

  // Restarts on every slide change, so a manual change also gets the full time.
  useEffect(() => {
    if (!embla || !playing || hovered || focused) return;
    const timer = setTimeout(() => embla.scrollNext(), SLIDE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [embla, playing, hovered, focused, selected]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Techstream Group highlights"
      className="relative text-primary-foreground"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((s, i) => (
            <div
              key={s.label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              inert={i !== selected}
              className={`relative min-w-0 shrink-0 grow-0 basis-full ${s.background}`}
            >
              {s.image ? (
                <>
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="100vw"
                    priority={i === 0}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-primary/70" />
                </>
              ) : (
                <div className="absolute inset-0 bg-grid opacity-15" />
              )}
              <div className="container relative mx-auto flex min-h-[28rem] flex-col items-start justify-center px-4 pb-24 pt-16 md:min-h-[32rem] md:px-6">
                <div className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
                  {s.label}
                </div>
                <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold md:text-6xl">
                  {s.title}
                </h2>
                <p className="mt-5 max-w-2xl text-lg text-primary-foreground/80 md:text-xl">
                  {s.text}
                </p>
                <Link
                  href={s.href}
                  className="mt-8 inline-flex items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-background/90"
                >
                  {s.button} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
          <div className="flex">
            {slides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Show slide ${i + 1}: ${s.label}`}
                aria-current={i === selected}
                className="py-3 pr-2"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    i === selected ? "w-8 bg-primary-foreground" : "w-4 bg-primary-foreground/40"
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Pause slides" : "Play slides"}
              className={controlClass}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              aria-label="Previous slide"
              className={controlClass}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              aria-label="Next slide"
              className={controlClass}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
