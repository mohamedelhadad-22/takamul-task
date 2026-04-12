import React from "react";
import { getTranslations } from "next-intl/server";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageHeader from "@/components/layout/PageHeader";
import { getServiceBySlug } from "@/lib/api";
import { notFound } from "next/navigation";
import ServiceBlocksRender from "@/components/services/ServiceBlocksRender";

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "ServicesPage" });

  const data = await getServiceBySlug(locale, slug);

  if (!data) {
    notFound();
  }

  return (
    <div className="w-full bg-white min-h-screen flex flex-col">
      <PageHeader title={data.Title} />

      <div className="relative w-full flex-grow overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('/assets/5c7c1c2a8a36a3db7f0fdeb25f04a053079380b3.png')] bg-cover bg-top bg-no-repeat pointer-events-none"></div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 py-16 lg:py-24 max-w-[1200px]">
          <Link
            href="/services"
            className="flex items-center gap-2 text-primary-dark font-semibold text-sm hover:text-accent-gold transition-colors mb-12 cursor-pointer w-fit"
          >
            <ChevronLeft
              size={16}
              className="rtl:rotate-180"
              strokeWidth={2.5}
            />
            {t("back")}
          </Link>

          <div className="flex flex-col">
            <h1 className="text-primary-dark font-bold md:text-4xl lg:text-5xl mb-8 text-[42px]">
              {data.Title}
            </h1>

            {data.Description && (
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-12">
                {data.Description}
              </p>
            )}

            {data.Content && (
              <ServiceBlocksRender content={data.Content} />
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
}
