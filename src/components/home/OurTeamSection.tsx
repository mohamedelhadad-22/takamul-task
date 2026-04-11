"use client";

import React, { useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import TeamCard from "@/components/ui/TeamCard";
import { TeamMember } from "@/types/team";

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    nameKey: "name1",
    positionKey: "pos1",
    whatsappUrl: "#",
    phoneUrl: "#",
    emailUrl: "#",
  },
  {
    id: "m2",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    nameKey: "name2",
    positionKey: "pos2",
    whatsappUrl: "#",
    phoneUrl: "#",
    emailUrl: "#",
  },
  {
    id: "m3",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    nameKey: "name3",
    positionKey: "pos3",
    whatsappUrl: "#",
    phoneUrl: "#",
    emailUrl: "#",
  },
  {
    id: "m4",
    imageUrl: "/assets/2e2cf1b6f441c6f28c3b0e1e0eb4863eb80b7401.png",
    nameKey: "name4",
    positionKey: "pos4",
    whatsappUrl: "#",
    phoneUrl: "#",
    emailUrl: "#",
  },
];

export default function OurTeamSection() {
  const t = useTranslations("OurTeam");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";


  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, direction: dir, align: "start" },
    [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section className="py-24 bg-[#F8F8F8] w-full relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            {t("title")}
          </h2>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            {t("description")}
          </p>
        </div>


        <div className="relative max-w-6xl mx-auto">
          

          <button
            onClick={scrollPrev}
            className="absolute top-1/2 -translate-y-1/2 -start-4 lg:-start-12 z-10 p-2 text-primary-dark hover:text-accent-gold transition-colors"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={32} className="rtl:rotate-180" />
          </button>
          
          <button
            onClick={scrollNext}
            className="absolute top-1/2 -translate-y-1/2 -end-4 lg:-end-12 z-10 p-2 text-primary-dark hover:text-accent-gold transition-colors"
            aria-label="Next Slide"
          >
            <ChevronRight size={32} className="rtl:rotate-180" />
          </button>


          <div className="overflow-hidden px-2" ref={emblaRef}>
            <div className="flex -ml-4 rtl:-ml-0 rtl:-mr-4">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.id}

                  className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 rtl:pl-0 rtl:pr-4"
                >
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
