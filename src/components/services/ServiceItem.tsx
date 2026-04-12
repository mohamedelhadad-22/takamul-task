import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ServiceData } from "@/types/api";

interface ServiceItemProps {
  item: ServiceData;
  index: number;
}

export default function ServiceItem({ item, index }: ServiceItemProps) {
  const t = useTranslations("ServicesPage");
  
  return (
    <div className="w-full py-8 border-b border-gray-200 last:border-b-0 flex flex-col gap-3">
      <h3 className="text-[#3D2517] font-semibold text-sm md:text-base decoration-gray-300">
        {item.Title}
      </h3>
      
      <Link 
        href={`/services/${item.Slug}`} 
        className="text-[#694432] text-xs font-semibold underline decoration-[#694432] decoration-from-font underline-offset-4 hover:text-accent-gold transition-colors inline-block w-fit mt-1"
      >
        {t("readMore")}
      </Link>
    </div>
  );
}
