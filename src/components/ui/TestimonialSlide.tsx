import Image from "next/image";
import { ClientData } from "@/types/api";
import { getImageUrl } from "@/lib/api";

interface TestimonialSlideProps {
  testimonial: ClientData;
}

export default function TestimonialSlide({ testimonial }: TestimonialSlideProps) {
  const avatarObj = (testimonial.ClientPhoto || testimonial.Logo) as any;
  const avatarUrl = getImageUrl(avatarObj?.url || avatarObj?.data?.attributes?.url);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full h-full">
      <div className="w-full lg:w-[40%] flex justify-center lg:justify-start">
        <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] bg-[#694432] shrink-0">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={testimonial.Name}
              fill
              className="object-cover object-bottom"
              unoptimized
            />
          ) : null}
        </div>
      </div>

      <div className="w-full lg:w-[60%] flex flex-col justify-center text-center lg:text-start">
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-8 font-light">
          {testimonial.Testimonial}
        </p>
        <div>
          <h4 className="text-white font-bold text-xl mb-1">
            {testimonial.Name}
          </h4>
          <p className="text-gray-400 text-sm">
            {testimonial.Role}
          </p>
        </div>
      </div>
    </div>
  );
}
