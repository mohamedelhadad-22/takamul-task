"use client";

import React, { useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useAppDispatch, useAppSelector } from "@/hooks/useAppDispatch";
import { toggleSearch, closeSearch } from "@/store/slices/uiSlice";
import { setSearchQuery } from "@/store/slices/searchSlice";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";

interface SearchValues {
  query: string;
}

export default function NavbarSearch() {
  const t = useTranslations("Common");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isOpen = useAppSelector((state) => state.ui.isSearchOpen);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const validationSchema = Yup.object().shape({
    query: Yup.string().trim(),
  });

  const handleSubmit = (
    values: SearchValues,
    { setSubmitting, resetForm }: FormikHelpers<SearchValues>
  ) => {
    const trimmedQuery = values.query.trim();
    if (trimmedQuery) {
      dispatch(setSearchQuery(trimmedQuery));
      dispatch(closeSearch());
      router.push(`/search?q=${encodeURIComponent(trimmedQuery)}`);
      resetForm();
    }
    setSubmitting(false);
  };

  const handleClose = (resetForm: () => void) => {
    dispatch(closeSearch());
    resetForm();
  };

  return (
    <div className="hidden lg:flex relative items-center justify-end h-full">
      {/* Search Toggle Icon when Closed */}
      <button
        type="button"
        onClick={() => dispatch(toggleSearch())}
        className={cn(
          "absolute right-0 rtl:left-0 rtl:right-auto text-white/80 hover:text-accent-gold transition-all duration-300 cursor-pointer p-1",
          isOpen ? "opacity-0 scale-0 pointer-events-none" : "opacity-100 scale-100"
        )}
        aria-label="Open Search"
      >
        <Search size={18} strokeWidth={1.8} />
      </button>

      {/* Expanding Form when Opened */}
      <div 
        className={cn(
          "overflow-hidden transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1) flex items-center justify-end",
          isOpen ? "w-[260px] opacity-100" : "w-0 opacity-0 pointer-events-none"
        )}
      >
        <Formik
          initialValues={{ query: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          validateOnBlur={false}
          validateOnChange={false}
        >
          {({ isSubmitting, resetForm }) => (
            <Form className="w-[260px] relative shrink-0">
              <div className="flex items-center w-full h-[38px] border border-white/40 rounded-full overflow-hidden bg-black/20 focus-within:border-accent-gold focus-within:bg-black/40 transition-colors backdrop-blur-sm">
                
                <button 
                   type="submit" 
                   disabled={isSubmitting}
                   className="ps-3 text-white/70 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                   aria-label="Submit Search"
                >
                  <Search size={16} strokeWidth={1.8} />
                </button>
                
                <Field
                  innerRef={inputRef}
                  type="text"
                  name="query"
                  placeholder={t("searchPlaceholder")}
                  className="w-full h-full bg-transparent text-white text-sm px-3 outline-none placeholder:text-white/50 caret-accent-gold"
                  disabled={isSubmitting}
                  autoComplete="off"
                />
                
                <button
                  type="button"
                  onClick={() => handleClose(resetForm)}
                  className="pe-3 text-white/50 hover:text-accent-gold transition-colors cursor-pointer"
                  aria-label={t("close")}
                >
                  <X size={16} />
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
