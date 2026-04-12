"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { ServiceFilterType } from "@/types/service";
import { cn } from "@/lib/utils";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface SidebarFilterProps {
  activeFilter: ServiceFilterType;
  onFilterChange?: (filter: ServiceFilterType) => void;
}

export default function SidebarFilter({
  activeFilter,
}: SidebarFilterProps) {
  const t = useTranslations("ServicesPage");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilterClick = (filter: ServiceFilterType) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("filter", filter);
    params.set("page", "1"); // reset page on filter change
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="w-full bg-[#FAFAFA] flex flex-col p-6 lg:p-8 rounded-lg border border-gray-100 gap-4">
      
      <button
        onClick={() => handleFilterClick("team")}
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
        onClick={() => handleFilterClick("services")}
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
