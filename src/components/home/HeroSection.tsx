"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Button from "@/components/ui/Button";
import { HeroSlide } from "@/types/hero";
import { cn } from "@/lib/utils";

// Dummy data representing API response from CMS
const SLIDES_MOCK: HeroSlide[] = [
  {
    id: "slide-1",
    type: "image",
    backgroundUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    frontImageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    titleKey: "title",
    descriptionKey: "description",
    buttonLink: "#",
  },
  {
    id: "slide-2",
    type: "image",
    backgroundUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    frontImageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    titleKey: "title2",
    descriptionKey: "description2",
    buttonLink: "#",
  },
  {
    id: "slide-3",
    type: "image",
    backgroundUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    frontImageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    titleKey: "title3",
    descriptionKey: "description3",
    buttonLink: "#",
  }
];

export default function HeroSection() {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  // Setup Embla Carousel with Autoplay Plugin
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: dir }, 
    [Autoplay({ delay: 6000, stopOnInteraction: false })],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  // Use a right arrow for extra reusability if needed, though design only shows left arrow
  // Actually, left arrow in LTR goes left, in RTL we can reverse logic.

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="relative w-full h-[800px] flex items-center overflow-hidden bg-black">
      {/* Floating Map Marker Icon "A" - Stays static on top of slider */}
      <div className="absolute top-[35%] start-[55%] z-20 transform -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 pointer-events-none">
        <div className="relative flex items-center justify-center w-10 h-10 bg-accent-gold rounded-full shadow-[0_4px_20px_rgba(201,169,110,0.5)]">
          <span className="text-primary-dark font-bold text-lg leading-none pt-1">
            A
          </span>
          <div className="absolute -bottom-2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-accent-gold" />
        </div>
      </div>

      {/* Embla Viewport */}
      <div className="overflow-hidden w-full h-full" ref={emblaRef}>
        <div className="flex h-full w-full">
          {SLIDES_MOCK.map((slide, index) => (
            <div
              key={slide.id}
              className="relative flex-[0_0_100%] min-w-0 h-full flex items-center"
            >
              {/* Slide Background (Image or Video) */}
              <div className="absolute inset-0 z-0">
                {slide.type === "video" ? (
                  <video
                    src={slide.backgroundUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <Image
                    src={slide.backgroundUrl}
                    alt={`Slide ${index}`}
                    fill
                    priority={index === 0}
                    className="object-cover object-center"
                  />
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[rgba(59,36,20,0.9)] to-black/60" />
              </div>

              {/* Slide Content */}
              <div className="container mx-auto px-4 md:px-8 relative z-10 w-full h-full flex flex-col lg:flex-row items-center justify-between mt-20">
                <div className="flex w-full lg:w-1/2 gap-8 items-start">
                  {/* Left Controls (Dots & Navigation) */}
                  <div className="flex flex-col items-center mt-[10px] gap-12 invisible lg:visible w-0 lg:w-auto">
                     {/* Space preservation placeholder to avoid layout shift */}
                     <div className="w-8" />
                  </div>

                  {/* Text Content */}
                  <div className="flex flex-col items-start gap-6 pt-2">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                      {t(slide.titleKey as any)}
                    </h1>
                    <p className="text-white text-base md:text-lg max-w-lg leading-relaxed text-shadow-sm font-medium">
                      {t(slide.descriptionKey as any)}
                    </p>
                    <Button
                      variant="white"
                      size="lg"
                      href={slide.buttonLink}
                      className="mt-4 px-8 py-3 rounded-lg text-primary-dark font-semibold text-lg"
                    >
                      {t("readMore")}
                    </Button>
                  </div>
                </div>

                {/* Right Featured Image */}
                {slide.frontImageUrl && (
                  <div className="w-full lg:w-1/2 flex justify-end items-center mt-12 lg:mt-0 relative">
                    <div className="relative w-[340px] h-[360px] md:w-[400px] md:h-[420px] lg:w-[460px] lg:h-[480px]">
                      <div className="absolute inset-0 bg-[#694432] z-0" />
                      <Image
                        src={slide.frontImageUrl}
                        alt="Featured Object"
                        fill
                        className="object-cover object-bottom z-10"
                        sizes="(max-width: 768px) 340px, (max-width: 1024px) 400px, 460px"
                        priority={index === 0}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Slider Controls (Absolute on top of active slide) */}
      <div className="absolute start-4 lg:start-8 top-1/2 -translate-y-1/2 mt-10 z-20">
        <div className="flex flex-col items-center gap-12">
          {/* We handle RTL in the icon via tailwind */}
          <button
            onClick={scrollPrev}
            className="text-white hover:text-accent-gold transition-colors p-2"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={28} className="rtl:rotate-180" />
          </button>
          
          <div className="flex flex-col gap-3">
            {SLIDES_MOCK.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  index === selectedIndex
                    ? "bg-white"
                    : "border-2 border-white/70 hover:border-white hover:bg-white/30"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
