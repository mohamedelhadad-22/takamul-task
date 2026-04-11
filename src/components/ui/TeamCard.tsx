import Image from "next/image";
import { useTranslations } from "next-intl";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { TeamMember } from "@/types/team";

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  const t = useTranslations("OurTeam");

  return (
    <div className="flex flex-col items-center justify-center p-4 cursor-pointer group/card">
      <div className="relative w-full max-w-[320px] aspect-[4/3] bg-[#694432] mb-5 group overflow-hidden">
        <Image
          src={member.imageUrl}
          alt={t(`memberNames.${member.nameKey}` as any)}
          fill
          className="object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
        />
      </div>


      <h3 className="text-primary-dark font-bold text-xl md:text-2xl mb-1 text-center">
        {t(`memberNames.${member.nameKey}` as any)}
      </h3>
      <p className="text-gray-400 text-xs md:text-sm font-bold uppercase tracking-[0.1em] text-center mb-4">
        {t(`positions.${member.positionKey}` as any)}
      </p>


      <div className="flex items-center gap-4 text-primary-dark">
        {member.whatsappUrl && (
          <a
            href={member.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-gold transition-colors"
            aria-label="WhatsApp"
          >

            <MessageCircle size={20} strokeWidth={1.5} />
          </a>
        )}
        {member.phoneUrl && (
          <a
            href={member.phoneUrl}
            className="hover:text-accent-gold transition-colors"
            aria-label="Phone"
          >
            <Phone size={20} strokeWidth={1.5} />
          </a>
        )}
        {member.emailUrl && (
          <a
            href={member.emailUrl}
            className="hover:text-accent-gold transition-colors"
            aria-label="Email"
          >
            <Mail size={20} strokeWidth={1.5} />
          </a>
        )}
      </div>
    </div>
  );
}
