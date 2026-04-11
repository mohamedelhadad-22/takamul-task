"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import PageHeader from "@/components/layout/PageHeader";
import SidebarFilter from "@/components/services/SidebarFilter";
import ServiceItem from "@/components/services/ServiceItem";
import Pagination from "@/components/ui/Pagination";
import { ServiceFilterType, ServiceItemType } from "@/types/service";

const MOCK_SERVICES: ServiceItemType[] = [
  { id: 1, titleKey: "item1", link: "#" },
  { id: 2, titleKey: "item2", link: "#" },
  { id: 3, titleKey: "item3", link: "#" },
];

const MOCK_TEAM_SERVICES: ServiceItemType[] = [
  { id: 4, titleKey: "item4", link: "#" },
  { id: 5, titleKey: "item5", link: "#" },
];

export default function ServicesPage() {
  const t = useTranslations("ServicesPage");
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState<ServiceFilterType>("services");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 999;

  const currentList = activeFilter === "services" ? MOCK_SERVICES : MOCK_TEAM_SERVICES;

  const handleFilterChange = (filter: ServiceFilterType) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white min-h-screen">
      <PageHeader title={t("headerTitle")} />

      <div className="container mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          <div className="w-full lg:w-1/4">
            <SidebarFilter 
              activeFilter={activeFilter} 
              onFilterChange={handleFilterChange} 
            />
          </div>

            <button 
              onClick={() => router.back()} 
              className="flex items-center gap-2 text-primary-dark font-medium text-sm hover:text-accent-gold transition-colors mb-8"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
              {t("back")}
            </button>

            <div className="w-full flex-grow border-t border-t-gray-200">
               {currentList.map((item, index) => (
                 <ServiceItem key={item.id} item={item} index={index} />
               ))}
               {currentList.length === 0 && (
                 <p className="py-8 text-center text-gray-500">No results found.</p>
               )}
            </div>

            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              onPageChange={handlePageChange} 
            />
            
          </div>
        </div>
      </div>
    </div>
  );
}
