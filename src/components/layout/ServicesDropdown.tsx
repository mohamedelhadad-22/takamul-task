"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SERVICE_COLUMNS } from "@/data/navigation";
import { useRef, useEffect } from "react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ServicesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ServicesDropdown({
  isOpen,
  onClose,
}: ServicesDropdownProps) {
  const t = useTranslations("Services");
  const locale = useLocale();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "absolute top-full left-0 w-full bg-primary-brown overflow-hidden rounded-b-xl transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]",
        isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0",
      )}
      style={{ zIndex: 40 }}
    >
      <div
        className={cn(
          "max-w-[1200px] mx-auto grid grid-cols-4 gap-x-12 gap-y-0 px-8 py-8",
          locale === "ar" ? "text-right" : "text-left",
        )}
      >
        {SERVICE_COLUMNS.map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-4">
            {column.items.map((service) =>
              service.slug ? (
                <Link
                  key={service.key}
                  href={`/services/${service.slug}`}
                  onClick={onClose}
                  className="text-white/80 text-[13px] leading-relaxed hover:text-white transition-colors duration-200 block"
                >
                  {t(service.key)}
                </Link>
              ) : (
                <span
                  key={service.key}
                  className="text-white/40 text-[13px] leading-relaxed block cursor-default"
                >
                  {t(service.key)}
                </span>
              )
            )}
          </div>
        ))}
      </div>

      <div className="w-full bg-black/20 py-4 flex justify-center border-t border-white/5">
        <Button
          href="/services"
          onClick={onClose}
          variant="outline"
          size="sm"
          className="group px-6 text-sm hover:bg-accent-gold hover:border-accent-gold hover:text-white transition-all duration-300"
        >
          {t("viewAll")}
          <span className="inline-block ms-1.5 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180">
            &rarr;
          </span>
        </Button>
      </div>
    </div>
  );
}
