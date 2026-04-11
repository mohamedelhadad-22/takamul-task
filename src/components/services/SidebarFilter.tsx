import React from "react";
import { useTranslations } from "next-intl";
import { ServiceFilterType } from "@/types/service";
import { cn } from "@/lib/utils";

interface SidebarFilterProps {
  activeFilter: ServiceFilterType;
  onFilterChange: (filter: ServiceFilterType) => void;
}

export default function SidebarFilter({
  activeFilter,
  onFilterChange,
}: SidebarFilterProps) {
  const t = useTranslations("ServicesPage");

  return (
    <div className="w-full bg-[#FAFAFA] flex flex-col p-6 lg:p-8 rounded-lg border border-gray-100 gap-4">
      
      <button
        onClick={() => onFilterChange("team")}
        className={cn(
          "w-full text-start text-base transition-colors duration-200 focus:outline-none cursor-pointer",
          activeFilter === "team"
            ? "text-[#3D2517] font-bold"
            : "text-[#3D2517]/70 font-normal hover:text-[#3D2517]"
        )}
      >
        {t("filters.team")}
      </button>

      <button
        onClick={() => onFilterChange("services")}
        className={cn(
          "w-full text-start text-base transition-colors duration-200 focus:outline-none cursor-pointer",
          activeFilter === "services"
            ? "text-[#3D2517] font-bold"
            : "text-[#3D2517]/70 font-normal hover:text-[#3D2517]"
        )}
      >
        {t("filters.services")}
      </button>

    </div>
  );
}
