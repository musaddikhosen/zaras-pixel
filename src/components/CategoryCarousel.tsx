import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/storeData';
import { SmartImage } from './SmartImage';

export function CategoryCarousel() {
  const activeCategories = [...CATEGORIES]
    .filter((c) => c.active)
    .sort((a, b) => a.order - b.order);

  return (
    <section aria-label="Home décor categories" className="w-full py-3 sm:py-5">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-8 gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar pb-1 snap-x snap-mandatory">
          {activeCategories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group shrink-0 w-[84px] sm:w-[108px] lg:w-auto flex flex-col items-center text-center snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5D02] rounded-xl"
            >
              <div className="w-[84px] h-[84px] sm:w-[108px] sm:h-[108px] lg:w-full lg:aspect-square rounded-2xl overflow-hidden bg-white border border-[#EEDBCD] shadow-[0_2px_8px_rgba(48,38,31,0.04)] group-hover:border-[#FD5D02] group-hover:shadow-md transition-all">
                <SmartImage
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="mt-1.5 sm:mt-2 text-[11.5px] sm:text-xs font-semibold text-[#30261F] group-hover:text-[#FD5D02] leading-tight line-clamp-2 transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
