"use client";

import { useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { useTransition } from "react";

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const toggleLanguage = () => {
    const newLocale = locale === "en" ? "ar" : "en";
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <button
      onClick={toggleLanguage}
      disabled={isPending}
      className="flex items-center gap-1 text-white text-sm font-medium hover:text-accent-gold transition-colors duration-250 cursor-pointer disabled:opacity-50"
      aria-label="Toggle language"
    >
      <span>{locale === "en" ? "En" : "عربي"}</span>
      <ChevronDown size={14} className="opacity-70" />
    </button>
  );
}
