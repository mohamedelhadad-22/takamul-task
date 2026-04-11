"use client";

import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import PageHeader from "@/components/layout/PageHeader";
import ServiceContentBlock from "@/components/services/ServiceContentBlock";
import { fetchServiceDetails } from "@/lib/mockApi";
import { ServiceDetailsData } from "@/types/service";

export default function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  const locale = useLocale();
  const router = useRouter();
  const t = useTranslations("ServicesPage");

  const [data, setData] = useState<ServiceDetailsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const res = await fetchServiceDetails(id, locale);
      setData(res);
      setLoading(false);
    };

    loadData();
  }, [id, locale]);

  if (loading) {
    return (
      <div className="w-full min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-solid border-accent-gold border-t-transparent animate-spin"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="w-full min-h-screen bg-white flex flex-col items-center justify-center gap-6">
        <h2 className="text-2xl font-bold text-primary-dark">
          Service Not Found
        </h2>
        <button
          onClick={() => router.back()}
          className="text-accent-gold hover:underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="w-full bg-white min-h-screen flex flex-col">
      <PageHeader title={data.title} />

      <div className="relative w-full flex-grow overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.03] bg-[url('/assets/5c7c1c2a8a36a3db7f0fdeb25f04a053079380b3.png')] bg-cover bg-top bg-no-repeat pointer-events-none"></div>

        <div className="relative z-10 container mx-auto px-4 md:px-8 py-16 lg:py-24 max-w-[1200px]">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary-dark font-semibold text-sm hover:text-accent-gold transition-colors mb-12 cursor-pointer w-fit"
          >
            <ChevronLeft
              size={16}
              className="rtl:rotate-180"
              strokeWidth={2.5}
            />
            {t("back")}
          </button>

          <div className="flex flex-col">
            <h1 className="text-primary-dark font-bold md:text-4xl lg:text-5xl mb-8 text-[42px]">
              {data.title}
            </h1>

            {data.headerIntro && (
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-12">
                {data.headerIntro}
              </p>
            )}

            {data.sections && data.sections.length > 0 && (
              <div className="flex flex-col">
                {data.sections.map((section, idx) => (
                  <ServiceContentBlock
                    key={`sf-section-${idx}`}
                    section={section}
                  />
                ))}
              </div>
            )}

            {data.footerIntro && (
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-6">
                {data.footerIntro}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
