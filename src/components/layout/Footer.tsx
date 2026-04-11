import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const t = useTranslations("Footer");

  return (
    <footer className={cn("w-full bg-[#40271D] pt-16 pb-8 border-t border-[#40271D]", className)}>
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row justify-end items-center gap-10 lg:gap-20">
          <NewsletterForm />
          
          <div className="flex items-center gap-6 mt-6 lg:mt-0">
            <span className="text-white text-sm tracking-wide">
              {t("contacts")}
            </span>
            <div className="flex items-center gap-4 text-white hover:text-accent-gold transition-colors">
              <a href="#" aria-label="Twitter" className="opacity-90 hover:opacity-100 relative top-[1px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="opacity-90 hover:opacity-100 flex items-center">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Google Plus" className="flex items-center font-bold text-lg leading-none opacity-90 hover:opacity-100">
                G+
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/20 my-10" />

        {/* Bottom Row */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrapjustify-center lg:justify-start gap-6 lg:gap-10 text-white/90 text-sm">
            <Link href="#" className="hover:text-accent-gold transition-colors block">
              {t("links.about")}
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors block">
              {t("links.strategy")}
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors block">
              {t("links.advantages")}
            </Link>
            <Link href="#" className="hover:text-accent-gold transition-colors block">
              {t("links.social")}
            </Link>
            <Link href="/services" className="hover:text-accent-gold transition-colors block">
              {t("links.services")}
            </Link>
          </div>
          
          <div className="text-white/80 text-sm text-center">
            {t("copyright")}
          </div>
        </div>

      </div>
    </footer>
  );
}
