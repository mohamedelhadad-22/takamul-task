import Image from "next/image";
import { useTranslations } from "next-intl";
import { Testimonial } from "@/types/testimonial";

interface TestimonialSlideProps {
  testimonial: Testimonial;
}

export default function TestimonialSlide({ testimonial }: TestimonialSlideProps) {
  const t = useTranslations("Testimonials");

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full h-full">
      <div className="w-full lg:w-[40%] flex justify-center lg:justify-start">
        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-[#694432] shrink-0">
          <Image
            src={testimonial.imageUrl}
            alt={t(`names.${testimonial.nameKey}` as any)}
            fill
            className="object-cover object-bottom"
          />
        </div>
      </div>

      <div className="w-full lg:w-[60%] flex flex-col justify-center text-center lg:text-start">
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 font-light">
          {t(`quotes.${testimonial.quoteKey}` as any)}
        </p>
        <div>
          <h4 className="text-white font-bold text-xl mb-1">
            {t(`names.${testimonial.nameKey}` as any)}
          </h4>
          <p className="text-gray-400 text-sm">
            {t(`positions.${testimonial.positionKey}` as any)}
          </p>
        </div>
      </div>
    </div>
  );
}
