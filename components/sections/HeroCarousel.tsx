"use client";

import * as React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Sparkles, ArrowDownRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/content";

export function HeroCarousel() {
  const autoplayRef = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  // direction: "rtl" makes the carousel visually glide left-to-right on autoplay
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: "rtl" },
    [autoplayRef.current]
  );

  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = React.useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  return (
    <section id="home" className="relative w-full overflow-hidden">
      <div ref={emblaRef} dir="rtl" className="overflow-hidden">
        <div className="flex">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.image}
              dir="ltr"
              className="relative min-w-0 flex-[0_0_100%]"
            >
              <div className="relative h-[78vh] min-h-[540px] max-h-[760px] w-full sm:h-[74vh] sm:min-h-[500px]">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={`object-cover ${slide.imagePosition}`}
                />
                {/* Rich gradient overlay for readability in both light and dark modes */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B190E]/92 via-[#0B190E]/45 to-[#0B190E]/15 sm:bg-gradient-to-r sm:from-[#0B190E]/90 sm:via-[#0B190E]/55 sm:to-[#0B190E]/25" />
                <div className="absolute inset-0 hidden bg-gradient-to-t from-[#0B190E]/80 via-transparent to-[#0B190E]/20 sm:block" />

                {/* Text Content */}
                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-14 pt-20 sm:items-center sm:px-6 sm:py-0 lg:px-8">
                  <div className="max-w-2xl space-y-5 text-white">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#E0B84A]/50 bg-[#0F1A12]/70 px-4 py-1.5 text-xs font-semibold text-[#F6D56B] backdrop-blur-sm sm:text-sm">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{slide.badge}</span>
                    </div>

                    <h1 className="text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-5xl">
                      {slide.title}
                    </h1>

                    <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                      {slide.subtitle}
                    </p>

                    {/* Price Badge */}
                    <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md">
                      <span className="rounded-lg bg-[#C62828] px-2.5 py-1 text-xs font-bold text-white">
                        ২ কেজি প্যাকেট
                      </span>
                      <span className="text-lg font-bold text-[#F6D56B] sm:text-xl">
                        মাত্র ₹৩৫৫
                      </span>
                      <span className="text-xs text-white/85 sm:text-sm">
                        · বোরো মৌসুম · ১০০% আসল বীজ
                      </span>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href="#specs"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2E7D32] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#256628] sm:text-base"
                      >
                        বিস্তারিত জানুন
                        <ArrowDownRight className="h-4 w-4" />
                      </a>
                      <a
                        href="#contact"
                        className="inline-flex min-h-[46px] items-center rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 sm:text-base"
                      >
                        যোগাযোগ করুন
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={scrollPrev}
        aria-label="পূর্ববর্তী ছবি"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/65 sm:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="পরবর্তী ছবি"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-all hover:bg-black/65 sm:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dot Indicators */}
      <div
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
        role="tablist"
        aria-label="স্লাইড নির্বাচন করুন"
      >
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={selectedIndex === idx}
            aria-label={`স্লাইড ${idx + 1}`}
            onClick={() => scrollTo(idx)}
            className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
              selectedIndex === idx
                ? "w-8 bg-[#F6D56B]"
                : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
