"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, SlidersHorizontal, RotateCcw, Check } from "lucide-react";
import { Category } from "@/types";

interface ProductFiltersProps {
  categories: Category[];
}

export function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "";
  const currentSort = searchParams.get("sort") || "newest";
  const currentMinPrice = searchParams.get("minPrice") || "";
  const currentMaxPrice = searchParams.get("maxPrice") || "";

  const [minPrice, setMinPrice] = useState(currentMinPrice);
  const [maxPrice, setMaxPrice] = useState(currentMaxPrice);

  useEffect(() => {
    setMinPrice(currentMinPrice);
    setMaxPrice(currentMaxPrice);
  }, [currentMinPrice, currentMaxPrice]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1"); // Reset to page 1 on filter change
    router.push(`/products?${params.toString()}`);
  };

  const handlePriceApply = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set("minPrice", minPrice);
    else params.delete("minPrice");

    if (maxPrice) params.set("maxPrice", maxPrice);
    else params.delete("maxPrice");

    params.set("page", "1");
    router.push(`/products?${params.toString()}`);
  };

  const handleReset = () => {
    router.push("/products");
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-6 text-slate-200">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-white text-base">
          <SlidersHorizontal className="w-4 h-4 text-violet-400" />
          <span>Filters</span>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-slate-400 hover:text-pink-400 flex items-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="font-semibold text-xs text-slate-300 uppercase tracking-wider mb-3">Sort By</h4>
        <select
          value={currentSort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
        >
          <option value="newest">Newest Arrivals</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-semibold text-xs text-slate-300 uppercase tracking-wider mb-3">Categories</h4>
        <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
          <button
            onClick={() => updateFilter("category", "")}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
              !currentCategory
                ? "bg-violet-600/20 text-violet-300 font-semibold border border-violet-500/30"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <span>All Categories</span>
            {!currentCategory && <Check className="w-3.5 h-3.5 text-violet-400" />}
          </button>

          {categories.map((cat) => {
            const isSelected = currentCategory === cat.slug || currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => updateFilter("category", cat.slug)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                  isSelected
                    ? "bg-violet-600/20 text-violet-300 font-semibold border border-violet-500/30"
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-violet-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="font-semibold text-xs text-slate-300 uppercase tracking-wider mb-3">Price Range (₹)</h4>
        <form onSubmit={handlePriceApply} className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Min Price</label>
              <input
                type="number"
                placeholder="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Max Price</label>
              <input
                type="number"
                placeholder="10000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-violet-400 border border-slate-700 font-semibold text-xs rounded-xl transition-all"
          >
            Apply Price Filter
          </button>
        </form>
      </div>
    </div>
  );
}
