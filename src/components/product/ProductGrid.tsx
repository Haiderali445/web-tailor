import { useState, useMemo } from "react";
import type { Product } from "@/types";
import ProductCard from "./ProductCard";
import ProductDetail from "./ProductDetail";

interface ProductGridProps {
  products: Product[];
  loading: boolean;
}

type SortOption = "latest" | "price-low" | "price-high" | "days";

export default function ProductGrid({ products, loading }: ProductGridProps) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("latest");

  // Client-side search and sorting logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query)
      );
    }

    // Sorting logic
    result.sort((a, b) => {
      if (sortBy === "latest") {
        const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return timeB - timeA;
      }
      if (sortBy === "price-low" || sortBy === "price-high") {
        const minPriceA = Math.min(...(a.sizes?.map((s) => s.price) || [0]));
        const minPriceB = Math.min(...(b.sizes?.map((s) => s.price) || [0]));
        return sortBy === "price-low" ? minPriceA - minPriceB : minPriceB - minPriceA;
      }
      if (sortBy === "days") {
        return (a.estimatedDays || 0) - (b.estimatedDays || 0);
      }
      return 0;
    });

    return result;
  }, [products, searchQuery, sortBy]);

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-10">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-3xl overflow-hidden ring-1 ring-rose-200/40 animate-pulse shadow-sm flex flex-col justify-between">
            <div>
              <div className="aspect-[4/5] bg-rose-50/30" />
              <div className="p-3.5 space-y-2">
                <div className="h-3.5 bg-rose-50/55 rounded w-3/4" />
                <div className="h-2.5 bg-rose-50/55 rounded w-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      {/* Compact Action Bar: Small Search + Unique Sort Dropdown */}
      <div className="mb-6 flex items-center justify-between gap-3 bg-white/70 backdrop-blur-sm p-2 rounded-2xl border border-rose-200/60 shadow-sm">
        {/* Compact Search Bar */}
        <div className="relative flex-1 max-w-[220px] sm:max-w-[260px]">
          <svg className="w-3.5 h-3.5 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search designs..."
            className="w-full bg-rose-50/40 border border-rose-200/50 rounded-xl pl-9 pr-3 py-1.5 text-xs text-rose-950 placeholder:text-rose-400/70 focus:outline-none focus:ring-1 focus:ring-rose-900 transition"
          />
        </div>

        {/* Unique Compact Sort Filter */}
        <div className="relative flex items-center gap-1.5 bg-rose-50/60 px-3 py-1.5 rounded-xl border border-rose-200/50 flex-shrink-0">
          <svg className="w-3.5 h-3.5 text-rose-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M7 8h10M10 12h4" />
          </svg>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-transparent text-[11px] sm:text-xs font-semibold text-rose-950 focus:outline-none cursor-pointer pr-1"
          >
            <option value="latest">Sort: Latest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="days">Completion Time</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-rose-100 p-8 shadow-sm">
          <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-rose-50 flex items-center justify-center border border-rose-100">
            <svg className="w-6 h-6 text-rose-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <p className="text-rose-950 text-sm font-semibold">No matching designs found</p>
          <p className="text-rose-900/50 text-xs mt-1">Try checking your spelling or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-10">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} onClick={() => setSelected(p)} />
          ))}
        </div>
      )}

      {selected && <ProductDetail product={selected} onClose={() => setSelected(null)} />}
    </>
  );
}