"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import {
  toggleMobileMenu,
  toggleSearch,
  setServicesDropdown,
} from "@/store/slices/uiSlice";
import { useScrolled } from "@/hooks/useScrolled";
import { NAV_LINKS } from "@/data/navigation";
import { Search, Menu, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import LanguageToggle from "@/components/ui/LanguageToggle";
import ServicesDropdown from "@/components/layout/ServicesDropdown";
import SearchOverlay from "@/components/layout/SearchOverlay";
import MobileMenu from "@/components/layout/MobileMenu";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const tCommon = useTranslations("Common");
  const dispatch = useAppDispatch();
  const scrolled = useScrolled(50);

  const isServicesOpen = useAppSelector(
    (state) => state.ui.isServicesDropdownOpen,
  );

  const handleServicesToggle = useCallback(() => {
    dispatch(setServicesDropdown(!isServicesOpen));
  }, [dispatch, isServicesOpen]);

  const handleServicesClose = useCallback(() => {
    dispatch(setServicesDropdown(false));
  }, [dispatch]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
          scrolled
            ? "bg-surface-dark/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-white/5"
            : "bg-transparent",
        )}
        id="main-navbar"
      >
        <div className="relative max-w-[1400px] mx-auto">
          {/* Main Bar */}
          <div
            className={cn(
              "flex items-center justify-between px-6 lg:px-10 transition-[height] duration-500",
              scrolled ? "h-[60px]" : "h-[72px]",
            )}
          >
            {/* Logo */}
            <Logo />

            {/* Center: Navigation Links (Desktop) */}
            <ul className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  {link.hasDropdown ? (
                    <button
                      onClick={handleServicesToggle}
                      className={cn(
                        "nav-link flex items-center gap-1 cursor-pointer",
                        isServicesOpen && "text-accent-gold",
                      )}
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                    >
                      <span>{t(link.key)}</span>
                      <ChevronDown
                        size={14}
                        className={cn(
                          "transition-transform duration-200",
                          isServicesOpen && "rotate-180",
                        )}
                      />
                    </button>
                  ) : (
                    <Link href={link.href} className="nav-link">
                      {t(link.key)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Right: Actions */}
            <div className="flex items-center gap-5">
              {/* Search Icon (Desktop) */}
              <button
                onClick={() => dispatch(toggleSearch())}
                className="hidden lg:flex text-white/80 hover:text-accent-gold transition-colors duration-200 cursor-pointer"
                aria-label="Search"
                id="search-toggle"
              >
                <Search size={18} strokeWidth={1.8} />
              </button>

              {/* Language Toggle (Desktop) */}
              <div className="hidden lg:flex">
                <LanguageToggle />
              </div>

              {/* Book Appointment Button */}
              <Button
                href="#"
                variant="outline"
                size="md"
                className="hidden lg:inline-flex"
                id="book-appointment-btn"
              >
                {tCommon("bookAppointment")}
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => dispatch(toggleMobileMenu())}
                className="lg:hidden text-white hover:text-accent-gold transition-colors cursor-pointer"
                aria-label="Open menu"
                id="mobile-menu-toggle"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Services Dropdown (Desktop) — contained within max-w-[1400px] */}
          <ServicesDropdown
            isOpen={isServicesOpen}
            onClose={handleServicesClose}
          />

          {/* Search Overlay — contained within max-w-[1400px] */}
          <SearchOverlay />
        </div>
      </nav>

      {/* Mobile Menu (Drawer) */}
      <MobileMenu />
    </>
  );
}
