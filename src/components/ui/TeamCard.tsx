import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { TeamMemberData } from "@/types/api";
import { getImageUrl } from "@/lib/api";

interface TeamCardProps {
  member: TeamMemberData;
}

export default function TeamCard({ member }: TeamCardProps) {
  const imageObj = member.Image as any;
  const imageUrl = getImageUrl(imageObj?.url || imageObj?.data?.attributes?.url);

  return (
    <div className="flex flex-col items-center justify-center p-4 cursor-pointer group/card">
      <div className="relative w-full max-w-[320px] aspect-[4/3] bg-[#694432] mb-5 group overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={member.Name}
            fill
            className="object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
        ) : null}
      </div>

      <h3 className="text-primary-dark font-bold text-xl md:text-2xl mb-1 text-center">
        {member.Name}
      </h3>
      <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-[0.1em] text-center mb-4">
        {member.Role}
      </p>

      <div className="flex items-center gap-4 text-primary-dark">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-gold transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} strokeWidth={1.5} />
          </a>
      </div>
    </div>
  );
}
