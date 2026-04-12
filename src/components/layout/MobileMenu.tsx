"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { closeMobileMenu } from "@/store/slices/uiSlice";
import { NAV_LINKS, SERVICE_COLUMNS } from "@/data/navigation";
import { X, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import LanguageToggle from "@/components/ui/LanguageToggle";
import Button from "@/components/ui/Button";

export default function MobileMenu() {
  const t = useTranslations("Navbar");
  const tServices = useTranslations("Services");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const [showServices, setShowServices] = useState(false);

  const handleClose = () => {
    dispatch(closeMobileMenu());
    setShowServices(false);
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden",
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        onClick={handleClose}
      />

      <div
        className={cn(
          "fixed top-0 z-50 h-full w-[300px] bg-primary-dark transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] lg:hidden overflow-y-auto",
          locale === "ar" ? "right-0" : "left-0",
          isOpen
            ? "translate-x-0"
            : locale === "ar"
              ? "translate-x-full"
              : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <span className="text-white font-semibold text-lg">
            {tCommon("title")}
          </span>
          <button
            onClick={handleClose}
            className="text-white/70 hover:text-white transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="p-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <div key={link.key}>
              {link.hasDropdown ? (
                <>
                  <button
                    onClick={() => setShowServices(!showServices)}
                    className="w-full flex items-center justify-between text-white/90 hover:text-accent-gold py-3 text-[15px] font-medium transition-colors duration-200 cursor-pointer"
                  >
                    <span>{t(link.key)}</span>
                    {showServices ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-300",
                      showServices
                        ? "max-h-[600px] opacity-100"
                        : "max-h-0 opacity-0",
                    )}
                  >
                    <div className="pl-4 pb-2 flex flex-col gap-1 border-l border-white/10 ml-2">
                      {SERVICE_COLUMNS.flatMap((col) => col.items).map(
                        (service) =>
                          service.slug ? (
                            <Link
                              key={service.key}
                              href={`/services/${service.slug}`}
                              onClick={handleClose}
                              className="text-white/60 hover:text-accent-gold py-2 text-[13px] transition-colors duration-200 block"
                            >
                              {tServices(service.key)}
                            </Link>
                          ) : (
                            <span
                              key={service.key}
                              className="text-white/30 py-2 text-[13px] block cursor-default"
                            >
                              {tServices(service.key)}
                            </span>
                          ),
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={link.href}
                  onClick={handleClose}
                  className="text-white/90 hover:text-accent-gold py-3 text-[15px] font-medium transition-colors duration-200 block"
                >
                  {t(link.key)}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="p-5 border-t border-white/10 mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-white/50 text-sm">Language</span>
            <LanguageToggle />
          </div>
          <Button
            href="#"
            variant="outline"
            size="lg"
            className="w-full"
            onClick={handleClose}
          >
            {tCommon("bookAppointment")}
          </Button>
        </div>
      </div>
    </>
  );
}
