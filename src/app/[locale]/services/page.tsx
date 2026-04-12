import React from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ChevronLeft } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SidebarFilter from "@/components/services/SidebarFilter";
import ServiceItem from "@/components/services/ServiceItem";
import Pagination from "@/components/ui/Pagination";
import TeamCard from "@/components/ui/TeamCard";
import { getServicesList, getTeamsData } from "@/lib/api";

export default async function ServicesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = await getTranslations({ locale, namespace: "ServicesPage" });

  const activeFilter = sp.filter === "team" ? "team" : "services";
  const currentPage = parseInt((sp.page as string) || "1", 10);

  // Fetch data
  const teamsData = activeFilter === "team" ? await getTeamsData(locale) : [];
  const servicesRes = activeFilter === "services" ? await getServicesList(locale, currentPage) : { data: [], meta: null };
  const currentList = servicesRes.data;
  const totalPages = servicesRes.meta?.pagination?.pageCount || 1;

  return (
    <div className="w-full bg-white min-h-screen border-t border-gray-100">
      <PageHeader title={t("headerTitle")} />

      <div className="container mx-auto px-4 md:px-8 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="w-full lg:w-1/4">
            <SidebarFilter activeFilter={activeFilter} />
          </div>

          <div className="w-full lg:w-3/4 flex flex-col items-start min-h-[500px]">
            <Link
              href="/"
              className="flex items-center gap-2 text-primary-dark font-medium text-sm hover:text-accent-gold transition-colors mb-8 cursor-pointer"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
              {t("back")}
            </Link>

            {activeFilter === "team" ? (
              <div className="w-full flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-t border-t-gray-200 pt-8">
                {teamsData.map((member: any) => (
                  <TeamCard key={member.id} member={member} />
                ))}
                {teamsData.length === 0 && (
                  <p className="py-8 text-center text-gray-500 w-full col-span-full">
                    {t("noResults") || "No team members found."}
                  </p>
                )}
              </div>
            ) : (
              <div className="w-full flex-grow border-t border-t-gray-200">
                {currentList.map((item: any, index: number) => (
                  <ServiceItem key={item.id} item={item} index={index} />
                ))}
                {currentList.length === 0 && (
                  <p className="py-8 text-center text-gray-500">
                    {t("noResults") || "No services found."}
                  </p>
                )}
              </div>
            )}

            {activeFilter === "services" && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                useLinks
                basePath="/services"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
