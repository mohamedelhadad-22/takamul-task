"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  useLinks?: boolean;
  basePath?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handlePageClick = (page: number) => {
    if (onPageChange) {
      onPageChange(page);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", page.toString());
      router.push(`${pathname}?${params.toString()}`, { scroll: true });
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-start md:justify-end mt-12 w-full">
      <div className="flex items-center gap-3">
        <button
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-1 px-1 text-gray-600 hover:text-[#3D2517] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous Page"
        >
          <ChevronLeft size={18} strokeWidth={1.5} className="rtl:rotate-180" />
        </button>

        <div className="flex items-center gap-3">
          {getPageNumbers().map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="w-[30px] h-[30px] flex items-center justify-center text-gray-700 text-sm border-[1.5px] border-gray-500 rounded-[6px] tracking-widest pb-1"
                >
                  ...
                </span>
              );
            }
            
            const isCurrent = page === currentPage;
            return (
              <button
                key={page}
                onClick={() => handlePageClick(page as number)}
                className={cn(
                  "flex flex-col items-center justify-start h-8 px-1 text-[15px] transition-all",
                  isCurrent 
                    ? "text-[#3D2517] font-medium" 
                    : "text-gray-600 hover:text-[#3D2517]"
                )}
              >
                <span>{page}</span>
                {isCurrent ? (
                  <span className="w-full h-[3px] bg-[#3D2517] rounded-full mt-1.5" />
                ) : (
                  <span className="w-full h-[3px] mt-1.5 opacity-0" />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-1 px-1 text-gray-600 hover:text-[#3D2517] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next Page"
        >
          <ChevronRight size={18} strokeWidth={1.5} className="rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
