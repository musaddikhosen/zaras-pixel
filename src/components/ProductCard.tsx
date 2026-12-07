import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { formatTaka } from '../utils/storeLogic';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isWishlisted, toggleWishlist } = useStore();
  const wishlisted = isWishlisted(product.id);

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group bg-white rounded-xl border border-[#EEDBCD] overflow-hidden shadow-[0_2px_10px_rgba(48,38,31,0.03)] hover:shadow-[0_10px_24px_rgba(48,38,31,0.08)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        className="flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD5D02]"
      >
        <div className="relative aspect-square w-full bg-[#FFF7EF] overflow-hidden">
          <SmartImage
            src={product.mainImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />

          {product.badge && (
            <span className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm text-[#30261F] text-[10px] font-semibold tracking-wide px-2 py-0.5 rounded-md border border-[#EEDBCD]">
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={handleWishlistClick}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-white/92 backdrop-blur-sm border border-[#EEDBCD]/80 shadow-sm flex items-center justify-center text-[#FD5D02] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Heart
              className="w-[18px] h-[18px]"
              fill={wishlisted ? '#FD5D02' : 'none'}
              strokeWidth={2.1}
            />
          </button>
        </div>

        <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 justify-between gap-1.5">
          <h3 className="text-[13px] sm:text-sm font-semibold text-[#30261F] leading-snug line-clamp-2 group-hover:text-[#E94D00] transition-colors">
            {product.name}
          </h3>

          <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 tabular-nums pt-0.5">
            <span className="text-[15px] sm:text-base font-extrabold text-[#FD5D02]">
              {formatTaka(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[11px] sm:text-xs text-[#786B60] line-through">
                {formatTaka(product.originalPrice)}
              </span>
            )}
            {product.discountPercent > 0 && (
              <span className="text-[11px] sm:text-xs font-bold text-[#E94D00]">
                ({product.discountPercent}% OFF)
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
