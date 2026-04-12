import React from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { SearchResult } from "@/types/search";
import { BookOpen, Users, FileText, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchResultItemProps {
  item: SearchResult;
}

export default function SearchResultItem({ item }: SearchResultItemProps) {
  const t = useTranslations("Common");

  const getBadgeVisuals = (type: string) => {
    switch (type) {
      case "service":
        return { icon: <BookOpen size={14} />, color: "bg-blue-50 text-blue-600 border-blue-200", label: t("badgeService") || "Service" };
      case "team":
        return { icon: <Users size={14} />, color: "bg-green-50 text-green-600 border-green-200", label: t("badgeTeam") || "Team" };
      case "news":
        return { icon: <Globe size={14} />, color: "bg-purple-50 text-purple-600 border-purple-200", label: t("badgeNews") || "News" };
      case "page":
      default:
        return { icon: <FileText size={14} />, color: "bg-gray-50 text-gray-600 border-gray-200", label: t("badgePage") || "Page" };
    }
  };

  const badge = getBadgeVisuals(item.type);

  return (
    <div className="w-full py-6 border-b border-gray-100 last:border-b-0 flex flex-col gap-3 group">
      
      {/* Meta Layer */}
      <div className="flex items-center gap-2 mb-1">
        <span className={cn("flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full border", badge.color)}>
          {badge.icon}
          {badge.label}
        </span>
      </div>

      {/* Main Content */}
      <h3 className="text-[#3D2517] font-bold text-lg md:text-xl group-hover:text-accent-gold transition-colors ease-in-out">
        <Link href={item.href} className="block w-fit">
          {item.title}
        </Link>
      </h3>

      {item.snippet && (
        <p className="text-gray-600 text-sm leading-relaxed max-w-3xl">
          {item.snippet}
        </p>
      )}
      
      {/* Link Action */}
      <Link 
        href={item.href} 
        className="text-[#694432] text-xs font-semibold underline decoration-[#694432] decoration-from-font underline-offset-4 hover:text-accent-gold transition-colors inline-block w-fit mt-2"
      >
        {t("readMore") || "Read More"}
      </Link>
    </div>
  );
}
