"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { closeSearch } from "@/store/slices/uiSlice";
import { setSearchQuery } from "@/store/slices/searchSlice";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SearchOverlay() {
  const t = useTranslations("Common");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isOpen = useAppSelector((state) => state.ui.isSearchOpen);
  const [localQuery, setLocalQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localQuery.trim()) {
      dispatch(setSearchQuery(localQuery.trim()));
      dispatch(closeSearch());
      router.push(`/search?q=${encodeURIComponent(localQuery.trim())}`);
      setLocalQuery("");
    }
  };

  const handleClose = () => {
    dispatch(closeSearch());
    setLocalQuery("");
  };

  return (
    <div
      className={cn(
        "absolute top-full left-0 w-full bg-surface-dark/95 backdrop-blur-md border-b border-white/5 overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        isOpen ? "max-h-[100px] opacity-100" : "max-h-0 opacity-0",
      )}
      style={{ zIndex: 40 }}
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-[800px] mx-auto flex items-center gap-3 px-6 py-5"
      >
        <Search size={20} className="text-white/40 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="flex-1 bg-transparent text-white text-base placeholder:text-white/30 outline-none border-none caret-accent-gold"
        />
        <button
          type="button"
          onClick={handleClose}
          className="text-white/40 hover:text-white transition-colors cursor-pointer"
          aria-label={t("close")}
        >
          <X size={20} />
        </button>
      </form>
    </div>
  );
}
