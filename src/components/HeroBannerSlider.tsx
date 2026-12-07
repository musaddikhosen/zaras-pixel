import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BANNERS } from '../data/storeData';
import { SmartImage } from './SmartImage';

export function HeroBannerSlider() {
  const banners = [...BANNERS].filter((b) => b.active).sort((a, b) => a.order - b.order);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  useEffect(() => {
    if (isPaused || banners.length <= 1) return;
    const timer = window.setInterval(nextSlide, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide, banners.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  if (banners.length === 0) return null;

  const peekBanner = banners[(activeIndex + 1) % banners.length];

  return (
    <section
      aria-label="Featured Home Décor Campaigns"
      className="w-full py-2 sm:py-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Mobile shows main banner + peeking next banner just like Reference 01 */}
        <div
          className="relative flex items-stretch gap-2.5 sm:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Main Active Carousel Frame */}
          <div className="relative flex-1 min-w-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EEDBCD] bg-[#F5E5D5] shadow-sm aspect-[16/10] sm:aspect-[16/7] lg:aspect-[21/8]">
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {banners.map((banner) => (
                <Link
                  key={banner.id}
                  to={banner.destinationUrl}
                  className="relative w-full h-full shrink-0 block group focus:outline-none"
                >
                  <SmartImage
                    src={banner.desktopImage}
                    alt={banner.headline}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#30261F]/78 via-[#30261F]/35 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end sm:justify-center p-4 pb-10 sm:p-8 sm:pb-10 lg:p-12 max-w-xl">
                    <h2 className="font-serif text-lg sm:text-3xl lg:text-4xl font-bold text-white leading-tight drop-shadow-sm text-balance">
                      {banner.headline}
                    </h2>
                    <p className="hidden sm:block mt-2 text-sm lg:text-base text-white/90 max-w-md line-clamp-2">
                      {banner.description}
                    </p>
                    <span className="mt-2 sm:mt-4 inline-flex items-center self-start px-3.5 sm:px-5 py-1 sm:py-2 rounded-full bg-[#FD5D02] text-white text-[11px] sm:text-sm font-semibold shadow-sm group-hover:bg-[#E94D00] transition-colors">
                      {banner.ctaText}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Prev / Next Controls */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous promotional banner"
              className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#30261F] shadow-md items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next promotional banner"
              className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#30261F] shadow-md items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Pagination Dots */}
            <div className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {banners.map((banner, idx) => (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${banner.headline}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-5 bg-[#FD5D02]' : 'w-2 bg-white/70 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Next Banner Peek Card matching Reference 01 */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label={`Next campaign: ${peekBanner.headline}`}
            className="sm:hidden w-[62px] shrink-0 rounded-2xl overflow-hidden border border-[#EEDBCD] relative bg-[#F5E5D5] cursor-pointer"
          >
            <SmartImage
              src={peekBanner.mobileImage}
              alt={peekBanner.headline}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#30261F]/40 flex items-center justify-center p-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-white text-center leading-tight">
                Next
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
