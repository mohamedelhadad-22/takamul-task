"use client";

import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import SearchResultItem from "@/components/search/SearchResultItem";
import { fetchGlobalSearch } from "@/lib/mockApi";
import { SearchResult } from "@/types/search";

export default function SearchResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const locale = useLocale();
  const t = useTranslations("Common");
  
  // Note: we use React.use() to unwrap async searchParams in Next.js 15
  const params = React.use(searchParams);
  const rawQuery = params?.q;
  const initialQuery = typeof rawQuery === "string" ? rawQuery : "";

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    // If the query changed from URL
    if (initialQuery !== query) {
      setQuery(initialQuery);
    }
  }, [initialQuery, query]);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      if (!query || query.trim() === "") {
        setResults([]);
        setLoading(false);
        setHasSearched(false);
        return;
      }
      
      try {
        const data = await fetchGlobalSearch(query, locale);
        setResults(data);
      } catch (error) {
        console.error("Search API Error:", error);
        setResults([]);
      } finally {
        setLoading(false);
        setHasSearched(true);
      }
    };

    fetchResults();
  }, [query, locale]);

  return (
    <div className="w-full bg-[#FAFAFA] min-h-screen">
      <PageHeader title={query ? `${t("searchResults") || "Search Results"}: "${query}"` : (t("search") || "Search")} />

      <div className="container mx-auto px-4 md:px-8 py-16 lg:py-24 max-w-[1000px]">
        {/* State 1: Loading */}
        {loading && (
          <div className="w-full flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 rounded-full border-4 border-solid border-[#40271D] border-t-transparent animate-spin"></div>
            <p className="text-gray-500 font-medium">{t("loadingSearch") || "Searching..."}</p>
          </div>
        )}

        {/* State 2: Empty Input entirely */}
        {!loading && !hasSearched && (
          <div className="w-full flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 rounded-full bg-[#f3efe8] flex items-center justify-center mb-4">
              <Search size={32} className="text-[#8B6145]" />
            </div>
            <h2 className="text-2xl font-bold text-[#3D2517] mb-2">{t("startSearching") || "Start Searching"}</h2>
            <p className="text-gray-500 text-center max-w-md">
              {t("enterKeyword") || "Please type a keyword in the search bar above to explore our services and team members."}
            </p>
          </div>
        )}

        {/* State 3: No Results Found */}
        {!loading && hasSearched && results.length === 0 && (
          <div className="w-full flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
              <Search size={32} className="text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-[#3D2517] mb-2">{t("noResults") || "No Results Found"}</h2>
            <p className="text-gray-500 text-center max-w-md">
              {t("noResultsDesc") || `We couldn't find anything matching "${query}". Try adjusting your keywords.`}
            </p>
          </div>
        )}

        {/* State 4: Results Populated */}
        {!loading && hasSearched && results.length > 0 && (
          <div className="w-full bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-100">
            <div className="mb-8 border-b border-gray-100 pb-4">
              <p className="text-gray-500 font-medium">
                {t("found") || "Found"} <span className="text-[#3D2517] font-bold mx-1">{results.length}</span> {t("results") || "results"}
              </p>
            </div>
            
            <div className="flex flex-col">
              {results.map((result, idx) => (
                <SearchResultItem key={`search-res-${result.id}-${idx}`} item={result} />
              ))}
            </div>

            {/* In a real scenario, integrate Pagination Component here */}
            {/* <div className="mt-10"> <Pagination totalPages={5} /> </div> */}
          </div>
        )}
      </div>
    </div>
  );
}
