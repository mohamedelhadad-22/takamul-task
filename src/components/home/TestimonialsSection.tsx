"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { MoveRight, MoveLeft } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Testimonial } from "@/types/testimonial";
import TestimonialSlide from "@/components/ui/TestimonialSlide";

const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    quoteKey: "quote1",
    nameKey: "name1",
    positionKey: "pos1",
  },
  {
    id: "t2",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    quoteKey: "quote2",
    nameKey: "name2",
    positionKey: "pos2",
  },
  {
    id: "t3",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    quoteKey: "quote3",
    nameKey: "name3",
    positionKey: "pos3",
  },
];

interface TestimonialsSectionProps {
  initialTestimonials?: Testimonial[];
}

export default function TestimonialsSection({
  initialTestimonials = MOCK_TESTIMONIALS,
}: TestimonialsSectionProps) {
  const t = useTranslations("Testimonials");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);

  useEffect(() => {
    if (initialTestimonials && initialTestimonials.length > 0) {
      setTestimonials(initialTestimonials);
    }
  }, [initialTestimonials]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    direction: dir,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-24 bg-primary-dark w-full relative">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            {t("title")}
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="flex-[0_0_100%] min-w-0">
                  <TestimonialSlide testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end gap-4 mt-12 lg:mt-0 lg:absolute lg:bottom-0 lg:end-0 z-10">
            <button
              onClick={scrollPrev}
              className="w-14 h-14 rounded-full flex items-center justify-center bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Previous Testimonial"
            >
              <MoveLeft strokeWidth={1.5} className="rtl:rotate-180" />
            </button>
            <button
              onClick={scrollNext}
              className="w-14 h-14 rounded-full flex items-center justify-center bg-white text-primary-dark hover:bg-gray-200 transition-colors"
              aria-label="Next Testimonial"
            >
              <MoveRight strokeWidth={1.5} className="rtl:rotate-180" />
            </button>
          </div>
          
        </div>
      </div>
    </section>
  );
}
