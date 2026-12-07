import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import type { ProductFilterState, SortOption } from '../types/store';
import { filterAndSortProducts, formatTaka } from '../utils/storeLogic';

const PAGE_SIZE = 12;

export function CategoryPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const initialSort = (searchParams.get('sort') as SortOption) || 'recommended';

  const activeCategory = useMemo(
    () => (slug ? CATEGORIES.find((c) => c.slug === slug) : undefined),
    [slug],
  );

  const isAllShop = !slug || slug === 'all';

  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  useEffect(() => {
    setSelectedMaterial('all');
    setSelectedColor('all');
    setSelectedType('all');
    setMaxPrice(6000);
    setInStockOnly(false);
    setVisibleCount(PAGE_SIZE);
  }, [slug]);

  useEffect(() => {
    const paramSort = searchParams.get('sort') as SortOption | null;
    if (paramSort) setSortBy(paramSort);
  }, [searchParams]);

  const baseCategoryProducts = useMemo(() => {
    if (isAllShop) return PRODUCTS.filter((p) => p.active);
    if (!activeCategory) return [];
    return PRODUCTS.filter((p) => p.active && p.categoryId === activeCategory.id);
  }, [activeCategory, isAllShop]);

  const materialOptions = useMemo(
    () => Array.from(new Set(baseCategoryProducts.map((p) => p.material))).sort(),
    [baseCategoryProducts],
  );
  const colorOptions = useMemo(
    () => Array.from(new Set(baseCategoryProducts.map((p) => p.color))).sort(),
    [baseCategoryProducts],
  );
  const typeOptions = useMemo(
    () => Array.from(new Set(baseCategoryProducts.map((p) => p.productType))).sort(),
    [baseCategoryProducts],
  );

  const filteredProducts = useMemo(() => {
    const filters: ProductFilterState = {
      categoryId: isAllShop ? 'all' : activeCategory?.id ?? '__none__',
      material: selectedMaterial,
      color: selectedColor,
      productType: selectedType,
      maxPrice,
      inStockOnly,
    };
    return filterAndSortProducts(PRODUCTS, filters, sortBy);
  }, [
    isAllShop,
    activeCategory,
    selectedMaterial,
    selectedColor,
    selectedType,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSelectedMaterial('all');
    setSelectedColor('all');
    setSelectedType('all');
    setMaxPrice(6000);
    setInStockOnly(false);
  };

  if (!isAllShop && !activeCategory) {
    return (
      <div className="min-h-screen bg-[#FFF7EF]">
        <BrandHeader />
        <main className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-[#30261F]">Category Not Found</h1>
          <p className="mt-2 text-sm text-[#786B60]">
            The décor category you are looking for could not be found.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-6 py-2.5 rounded-full bg-[#FD5D02] text-white text-sm font-semibold hover:bg-[#E94D00]"
          >
            Browse All Décor
          </Link>
        </main>
      </div>
    );
  }

  const FilterControls = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-[#30261F]">Filters</h3>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-semibold text-[#FD5D02] hover:underline cursor-pointer"
        >
          Reset All
        </button>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between text-xs font-semibold text-[#30261F] mb-2">
          <span>Max Price</span>
          <span className="text-[#FD5D02] tabular-nums">{formatTaka(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={1000}
          max={6000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#FD5D02] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#786B60] tabular-nums mt-1">
          <span>৳1,000</span>
          <span>৳6,000</span>
        </div>
      </div>

      {/* Product Type */}
      {typeOptions.length > 0 && (
        <div>
          <label
            htmlFor="filter-type"
            className="block text-xs font-semibold text-[#30261F] mb-1.5"
          >
            Product Type
          </label>
          <select
            id="filter-type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-lg px-2.5 py-2 text-[#30261F] focus:outline-none focus:border-[#FD5D02]"
          >
            <option value="all">All Types</option>
            {typeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Material */}
      {materialOptions.length > 0 && (
        <div>
          <label
            htmlFor="filter-material"
            className="block text-xs font-semibold text-[#30261F] mb-1.5"
          >
            Material
          </label>
          <select
            id="filter-material"
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
            className="w-full text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-lg px-2.5 py-2 text-[#30261F] focus:outline-none focus:border-[#FD5D02]"
          >
            <option value="all">All Materials</option>
            {materialOptions.map((mat) => (
              <option key={mat} value={mat}>
                {mat}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Color */}
      {colorOptions.length > 0 && (
        <div>
          <label
            htmlFor="filter-color"
            className="block text-xs font-semibold text-[#30261F] mb-1.5"
          >
            Color / Tone
          </label>
          <select
            id="filter-color"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-full text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-lg px-2.5 py-2 text-[#30261F] focus:outline-none focus:border-[#FD5D02]"
          >
            <option value="all">All Tones</option>
            {colorOptions.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Availability */}
      <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#30261F] cursor-pointer">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="w-4 h-4 accent-[#FD5D02] rounded"
        />
        In Stock Only
      </label>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      {/* Horizontal Category Selector Bar matching Reference Image 02 */}
      <div className="bg-white/95 border-b border-[#EEDBCD] sticky top-14 sm:top-16 z-30">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5">
          <nav
            aria-label="Category selector"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
          >
            <Link
              to="/shop"
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                isAllShop
                  ? 'bg-[#FD5D02] text-white shadow-sm'
                  : 'text-[#30261F] hover:bg-[#FCEBDD]'
              }`}
            >
              For You
            </Link>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory?.id === cat.id;
              return (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#FD5D02] text-white shadow-sm'
                      : 'text-[#30261F] hover:bg-[#FCEBDD]'
                  }`}
                >
                  {cat.shortName}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Category Intro Card */}
        <section className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-5 mb-4 sm:mb-6 flex items-center gap-3.5 sm:gap-5 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-[#FCEBDD] shrink-0 border border-[#EEDBCD]">
            <SmartImage
              src={activeCategory?.image ?? CATEGORIES[0].image}
              alt={activeCategory?.name ?? 'All Home Décor'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="font-serif text-xl sm:text-3xl font-bold text-[#30261F]">
                {activeCategory?.name ?? 'All Home Décor'}
              </h1>
              <span className="text-xs font-semibold text-[#786B60] tabular-nums">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#786B60] line-clamp-2">
              {activeCategory?.description ??
                'Explore every curated home décor piece from Zaras Enterprise—mirrors, wooden accents, wall art, lamps, vases and organizers.'}
            </p>
          </div>
        </section>

        {/* Mobile Filter & Sort Controls */}
        <div className="flex items-center justify-between gap-2.5 mb-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#EEDBCD] text-xs font-semibold text-[#30261F] hover:border-[#FD5D02] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#FD5D02]" />
            Filters
          </button>

          <p className="hidden lg:block text-sm text-[#786B60]">
            Showing <strong className="text-[#30261F] tabular-nums">{visibleProducts.length}</strong> of{' '}
            <strong className="text-[#30261F] tabular-nums">{filteredProducts.length}</strong> items
          </p>

          <div className="flex items-center gap-2 ml-auto">
            <label htmlFor="sort-select" className="text-xs font-semibold text-[#786B60]">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs sm:text-sm font-semibold bg-white border border-[#EEDBCD] rounded-xl px-3 py-2 text-[#30261F] focus:outline-none focus:border-[#FD5D02] cursor-pointer"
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

        {/* Desktop Sidebar + Product Grid */}
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl border border-[#EEDBCD] p-5 sticky top-36">
              <FilterControls />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {visibleProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#EEDBCD] p-8 text-center">
                <p className="text-base font-bold text-[#30261F]">
                  No décor items match your selected filters.
                </p>
                <p className="mt-1 text-sm text-[#786B60]">
                  Try adjusting the price range or clearing your material/color filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2 rounded-full bg-[#FD5D02] text-white text-sm font-semibold hover:bg-[#E94D00] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
                  {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-7 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="px-7 py-2.5 rounded-full bg-white border border-[#FD5D02] text-[#FD5D02] hover:bg-[#FD5D02] hover:text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      Load More Products
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
          className="fixed inset-0 z-50 bg-black/45 flex items-end lg:hidden"
        >
          <div className="w-full bg-white rounded-t-3xl border-t border-[#EEDBCD] p-5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EEDBCD]">
              <h2 className="text-base font-bold text-[#30261F]">Filter Products</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-full hover:bg-[#FCEBDD] cursor-pointer"
              >
                <X className="w-5 h-5 text-[#30261F]" />
              </button>
            </div>
            <FilterControls />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full py-3 rounded-full bg-[#FD5D02] text-white font-bold text-sm cursor-pointer"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
