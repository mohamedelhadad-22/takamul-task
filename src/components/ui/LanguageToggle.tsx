"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const switchLanguage = (newLocale: "en" | "ar") => {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }
    
    // next-intl automatically handles the NEXT_LOCALE cookie when replacing routes!
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
      setIsOpen(false);
    });
  };

  const languages = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" }
  ];

  const currentLang = languages.find(l => l.code === locale) || languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className={cn(
          "flex items-center gap-1.5 text-sm font-medium hover:text-accent-gold transition-colors duration-250 cursor-pointer disabled:opacity-50",
          isOpen ? "text-accent-gold" : "text-white/90"
        )}
        aria-label="Toggle language menu"
        aria-expanded={isOpen}
      >
        <span>{currentLang.code === "en" ? "En" : "عربي"}</span>
        <ChevronDown 
          size={14} 
          className={cn("transition-transform duration-300", isOpen && "rotate-180")} 
        />
      </button>

      {/* Dropdown Menu */}
      <div 
        className={cn(
          "absolute top-full right-0 rtl:right-auto rtl:left-0 mt-4 w-36 bg-surface-dark/95 backdrop-blur-md border border-white/10 rounded-lg shadow-xl overflow-hidden transition-all duration-300 origin-top-right rtl:origin-top-left z-50",
          isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <div className="flex flex-col py-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => switchLanguage(lang.code as "en" | "ar")}
              disabled={isPending}
              className={cn(
                "w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors text-start cursor-pointer hover:bg-white/5",
                locale === lang.code ? "text-accent-gold font-semibold" : "text-white/80"
              )}
            >
              <span>{lang.label}</span>
              {locale === lang.code && <Check size={14} className="text-accent-gold" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
