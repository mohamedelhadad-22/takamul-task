"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import PageHeader from "@/components/layout/PageHeader";
import SidebarFilter from "@/components/services/SidebarFilter";
import ServiceItem from "@/components/services/ServiceItem";
import Pagination from "@/components/ui/Pagination";
import TeamCard from "@/components/ui/TeamCard";
import { ServiceFilterType, ServiceItemType } from "@/types/service";
import { TeamMember } from "@/types/team";

const MOCK_SERVICES: ServiceItemType[] = [
  { id: 1, titleKey: "item1", link: "/services/legal-consultation" },
  { id: 2, titleKey: "item2", link: "/services/legal-consultation" },
  { id: 3, titleKey: "item3", link: "/services/legal-consultation" },
];

const MOCK_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    imageUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    nameKey: "name1",
    positionKey: "pos1",
  },
  {
    id: "m2",
    imageUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    nameKey: "name2",
    positionKey: "pos2",
  },
  {
    id: "m3",
    imageUrl: "/assets/43dec344438e46d54ce4c7044facbd2f7368c3ad.jpg",
    nameKey: "name3",
    positionKey: "pos3",
  },
];

export default function ServicesPage() {
  const t = useTranslations("ServicesPage");
  const router = useRouter();
  const searchParams = useSearchParams();

  const filterParam = searchParams.get("filter") as ServiceFilterType;
  const activeFilter = filterParam === "team" ? "team" : "services";
  
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 999;

  const currentList =
    activeFilter === "services" ? MOCK_SERVICES : [];

  const handleFilterChange = (filter: ServiceFilterType) => {
    router.push(`/services?filter=${filter}`, { scroll: false });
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

          <div className="w-full lg:w-3/4 flex flex-col items-start min-h-[500px]">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-primary-dark font-medium text-sm hover:text-accent-gold transition-colors mb-8 cursor-pointer"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
              {t("back")}
            </button>

            {activeFilter === "team" ? (
            <div className="w-full flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-t-gray-200 pt-8">
              {MOCK_TEAM_MEMBERS.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="w-full flex-grow border-t border-t-gray-200">
              {currentList.map((item, index) => (
                <ServiceItem key={item.id} item={item} index={index} />
              ))}
              {currentList.length === 0 && (
                <p className="py-8 text-center text-gray-500">
                  No results found.
                </p>
              )}
            </div>
          )}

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
