import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { HeroBannerSlider } from '../components/HeroBannerSlider';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { ServiceBadges } from '../components/ServiceBadges';
import { SmartImage } from '../components/SmartImage';
import {
  CAMPAIGN_BANNER,
  COLLECTIONS,
  PRODUCTS,
  STORE_SETTINGS,
} from '../data/storeData';

export function HomePage() {
  const featuredRowCollections = COLLECTIONS.filter((c) => c.featuredInRow);
  const moreCollections = COLLECTIONS.filter((c) => !c.featuredInRow);

  const bestSellers = PRODUCTS.filter((p) => p.active && p.badge === 'Best Seller').slice(0, 8);
  const newArrivals = PRODUCTS.filter((p) => p.active && p.badge === 'New Arrival').slice(0, 8);

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      {/* SECTION 01: Top Brand Header */}
      <BrandHeader compactOnMobileHome />

      {/* SECTION 02: Brand Hero Introduction (Ref 01 orange hero composition + prominent search bar) */}
      <section className="relative bg-gradient-to-b from-[#FD5D02] via-[#F45500] to-[#E94D00] text-white overflow-hidden">
        {/* Subtle decorative interior silhouette pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_#ffffff_0%,_transparent_60%)]"
        />
        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 pb-5 sm:py-8 lg:py-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[11px] sm:text-xs font-semibold tracking-wide text-white/90">
              {STORE_SETTINGS.tagline}
            </p>
            <h1 className="mt-1 font-serif text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight text-white text-balance">
              {STORE_SETTINGS.heroHeadline}
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm lg:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
              {STORE_SETTINGS.heroSubheadline}
            </p>

            {/* Mobile prominent hero search bar (matches Ref 01) */}
            <div className="mt-3.5 sm:mt-5 max-w-xl mx-auto">
              <SearchBar size="hero" />
            </div>

            <div className="mt-3 sm:mt-4 flex items-center justify-center gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-white bg-white/18 hover:bg-white/25 border border-white/30 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full transition-colors whitespace-nowrap"
              >
                Explore Collection
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* SECTION 03: Horizontal Home Décor Category Carousel */}
        <CategoryCarousel />

        {/* SECTION 04: Main Promotional Hero Poster Slider */}
        <HeroBannerSlider />

        {/* SECTION 05: Service Benefits / Trust Badges */}
        <ServiceBadges />

        {/* SECTION 06: Wide Promotional Campaign Banner */}
        <section aria-label="Featured Campaign" className="w-full py-2.5 sm:py-4">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <Link
              to={CAMPAIGN_BANNER.destinationUrl}
              className="group relative block rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EEDBCD] shadow-sm aspect-[16/7] sm:aspect-[21/6] bg-[#F5E5D5]"
            >
              <SmartImage
                src={CAMPAIGN_BANNER.image}
                alt={CAMPAIGN_BANNER.headline}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#30261F]/80 via-[#30261F]/45 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-4 sm:p-8 lg:p-12 max-w-lg">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#FCEBDD]">
                  Zaras Living Edit
                </span>
                <h2 className="mt-1 font-serif text-lg sm:text-3xl lg:text-4xl font-bold text-white leading-tight text-balance">
                  {CAMPAIGN_BANNER.headline}
                </h2>
                <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-white/90 line-clamp-2">
                  {CAMPAIGN_BANNER.description}
                </p>
                <span className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 self-start px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#FD5D02] group-hover:bg-[#E94D00] text-white text-xs sm:text-sm font-semibold transition-colors">
                  {CAMPAIGN_BANNER.ctaText}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* SECTION 07: Side-by-Side Editorial Collection Banners (Matches Ref 01) */}
        <section aria-label="Signature Collections" className="w-full py-2.5 sm:py-4">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
              {featuredRowCollections.map((collection) => (
                <Link
                  key={collection.id}
                  to={`/collections/${collection.slug}`}
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EEDBCD] bg-white shadow-sm aspect-[4/3] sm:aspect-[16/10]"
                >
                  <SmartImage
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#30261F]/85 via-[#30261F]/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-6 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs font-medium text-[#FCEBDD] truncate">
                        {collection.subtitle}
                      </p>
                      <h3 className="font-serif text-sm sm:text-2xl font-bold text-white leading-tight line-clamp-2">
                        {collection.name}
                      </h3>
                      <span className="hidden sm:inline-block mt-1.5 text-xs font-semibold text-white/90 group-hover:text-[#FD5D02] transition-colors">
                        {collection.ctaText}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 text-[#FD5D02] flex items-center justify-center shrink-0 group-hover:bg-[#FD5D02] group-hover:text-white transition-colors"
                    >
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 08: Best Sellers */}
        <section aria-labelledby="best-sellers-heading" className="w-full py-4 sm:py-7">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-3 sm:mb-5">
              <div>
                <h2
                  id="best-sellers-heading"
                  className="text-lg sm:text-2xl font-extrabold text-[#30261F] tracking-tight"
                >
                  Best Sellers
                </h2>
                <p className="text-xs sm:text-sm text-[#786B60]">
                  Most loved home accents across Bangladeshi interiors
                </p>
              </div>
              <Link
                to="/shop?sort=bestselling"
                className="text-xs sm:text-sm font-bold text-[#FD5D02] hover:text-[#E94D00] flex items-center gap-1 whitespace-nowrap"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 09: New Arrivals */}
        <section aria-labelledby="new-arrivals-heading" className="w-full py-4 sm:py-7">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-3 sm:mb-5">
              <div>
                <h2
                  id="new-arrivals-heading"
                  className="text-lg sm:text-2xl font-extrabold text-[#30261F] tracking-tight"
                >
                  New Arrivals
                </h2>
                <p className="text-xs sm:text-sm text-[#786B60]">
                  Freshly curated mirrors, lamps, ceramics &amp; timber craft
                </p>
              </div>
              <Link
                to="/shop?sort=newest"
                className="text-xs sm:text-sm font-bold text-[#FD5D02] hover:text-[#E94D00] flex items-center gap-1 whitespace-nowrap"
              >
                Explore New <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: More Collections */}
        <section aria-labelledby="more-collections-heading" className="w-full py-4 sm:py-7">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="mb-3 sm:mb-5">
              <h2
                id="more-collections-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#30261F] tracking-tight"
              >
                More Collections
              </h2>
              <p className="text-xs sm:text-sm text-[#786B60]">
                Curated room edits tailored to your personal interior style
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {moreCollections.map((col) => (
                <Link
                  key={col.id}
                  to={`/collections/${col.slug}`}
                  className="group relative rounded-2xl overflow-hidden border border-[#EEDBCD] bg-white aspect-[4/5] sm:aspect-[4/4] shadow-sm"
                >
                  <SmartImage
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#30261F]/85 via-[#30261F]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FCEBDD]">
                      {col.subtitle}
                    </span>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                      {col.name}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-white/95 group-hover:text-[#FD5D02] transition-colors">
                      {col.ctaText}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
