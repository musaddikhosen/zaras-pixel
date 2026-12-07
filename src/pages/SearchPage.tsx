import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import type { SortOption } from '../types/store';
import { filterAndSortProducts } from '../utils/storeLogic';

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  const results = useMemo(
    () =>
      filterAndSortProducts(
        PRODUCTS,
        {
          searchQuery: query,
          categoryId: selectedCategory,
        },
        sortBy,
      ),
    [query, selectedCategory, sortBy],
  );

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-lg sm:text-2xl font-extrabold text-[#30261F]">
                {query ? `Search results for "${query}"` : 'Browse All Home Décor'}
              </h1>
              <p className="text-xs sm:text-sm text-[#786B60] mt-0.5 tabular-nums">
                {results.length} matching {results.length === 1 ? 'product' : 'products'} found
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="search-sort" className="text-xs font-semibold text-[#786B60]">
                Sort:
              </label>
              <select
                id="search-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs sm:text-sm font-semibold bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3 py-2 text-[#30261F] focus:outline-none focus:border-[#FD5D02]"
              >
                <option value="recommended">Recommended</option>
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="bestselling">Best Selling</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#FD5D02] text-white'
                  : 'bg-[#FFF7EF] border border-[#EEDBCD] text-[#30261F]'
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#FD5D02] text-white'
                    : 'bg-[#FFF7EF] border border-[#EEDBCD] text-[#30261F]'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#EEDBCD] p-10 text-center max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#FCEBDD] text-[#FD5D02] flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-[#30261F]">No matching décor found</h2>
            <p className="mt-1.5 text-sm text-[#786B60]">
              Try searching for &ldquo;mirror&rdquo;, &ldquo;wooden shelf&rdquo;, &ldquo;lamp&rdquo;,
              &ldquo;vase&rdquo;, or &ldquo;tray&rdquo;.
            </p>
            <Link
              to="/shop"
              className="mt-5 inline-block px-6 py-2.5 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-sm font-bold"
            >
              Explore Full Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
