"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ChevronLeft } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Button from "@/components/ui/Button";
import { SliderItem } from "@/types/api";
import { getImageUrl } from "@/lib/api";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  slides: SliderItem[];
}

export default function HeroSection({ slides }: HeroSectionProps) {
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: dir },
    [Autoplay({ delay: 6000, stopOnInteraction: false })],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  if (!slides || slides.length === 0) return null;

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[800px] flex items-center overflow-hidden bg-black">
      <div className="overflow-hidden w-full h-full" ref={emblaRef}>
        <div className="flex h-full w-full">
          {slides.map((slide, index) => {
            const mediaObj = slide.MediaFile as any;
            const mediaUrl = mediaObj?.url || mediaObj?.data?.attributes?.url;
            const fullImageUrl = getImageUrl(mediaUrl);
            return (
              <div
                key={`slide-${slide.id}`}
                className="relative flex-[0_0_100%] min-w-0 h-full flex items-center"
              >
                <div className="absolute inset-0 z-0 bg-[url('/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-gradient-to-r from-[rgba(59,36,20,0.9)] to-black/60" />
                </div>
                <div className="container mx-auto px-5 md:px-8 relative z-10 w-full h-full flex items-center justify-center lg:justify-between pt-20">
                  <div className="flex w-full lg:w-1/2 gap-4 lg:gap-8 items-start">
                    <div className="hidden lg:flex flex-col items-center mt-[10px] gap-12">
                      <div className="w-8" />
                    </div>

                    <div className="flex flex-col items-start gap-4 md:gap-6 pt-2">
                      <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                        {slide.Title}
                      </h1>
                      <p className="text-white/90 text-sm md:text-base lg:text-lg max-w-lg leading-relaxed font-medium">
                        {slide.Description}
                      </p>

                      {slide.ButtonText && (
                        <Button
                          variant="white"
                          size="lg"
                          href={slide.ButtonLink || "#"}
                          className="mt-2 md:mt-4 px-6 md:px-8 py-3 rounded-lg text-primary-dark font-semibold text-base lg:text-lg"
                        >
                          {slide.ButtonText}
                        </Button>
                      )}
                    </div>
                  </div>

                  {fullImageUrl && (
                    <div className="hidden lg:flex w-1/2 justify-end items-center relative">
                      <div className="relative w-[374px] h-[374px]">
                        <div className="absolute inset-0 bg-[#694432] z-0" />
                        <Image
                          src={fullImageUrl!}
                          alt={slide.Title}
                          fill
                          className="object-cover object-bottom z-10"
                          sizes="374px"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute start-3 md:start-4 lg:start-8 top-1/2 -translate-y-1/2 mt-10 z-20 hidden md:block">
        <div className="flex flex-col items-center gap-12">
          <button
            onClick={scrollPrev}
            className="text-white hover:text-accent-gold transition-colors p-2"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={28} className="rtl:rotate-180" />
          </button>

          <div className="flex flex-col gap-3">
            {slides.map((_, index) => (
              <button
                key={`dot-${index}`}
                onClick={() => scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={cn(
                  "w-2.5 h-2.5 rounded-full transition-all duration-300",
                  index === selectedIndex
                    ? "bg-white"
                    : "border-2 border-white/70 hover:border-white hover:bg-white/30",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2.5 md:hidden">
        {slides.map((_, index) => (
          <button
            key={`dot-mobile-${index}`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === selectedIndex
                ? "bg-white w-6"
                : "bg-white/40",
            )}
          />
        ))}
      </div>
    </section>
  );
}

