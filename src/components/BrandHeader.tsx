import React from 'react';
import { Heart, ShoppingBag, User } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { SearchBar } from './SearchBar';
import { ZarasLogo } from './ZarasLogo';

interface BrandHeaderProps {
  compactOnMobileHome?: boolean;
}

export function BrandHeader({ compactOnMobileHome = false }: BrandHeaderProps) {
  const { cartSummary, wishlist } = useStore();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const currentQuery = location.pathname === '/search' ? (searchParams.get('q') ?? '') : '';

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FD5D02] text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2.5 sm:gap-5 h-14 sm:h-16">
          {/* Logo Zone */}
          <Link
            to="/"
            aria-label="Zaras Enterprise Home"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
          >
            <ZarasLogo variant="white" layout="horizontal" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-white/95 shrink-0"
          >
            <Link
              to="/category/mirrors"
              className="hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
            >
              Mirrors
            </Link>
            <Link
              to="/category/wooden-decor"
              className="hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
            >
              Wooden Décor
            </Link>
            <Link
              to="/category/wall-art"
              className="hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
            >
              Wall Art
            </Link>
            <Link
              to="/category/lighting"
              className="hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
            >
              Lighting
            </Link>
            <Link
              to="/category/vases-planters"
              className="hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
            >
              Vases
            </Link>
          </nav>

          {/* Search Bar (shown on all inner pages; Homepage uses its dedicated prominent hero search bar) */}
          {!compactOnMobileHome && (
            <div className="flex-1 max-w-md lg:max-w-sm">
              <SearchBar initialQuery={currentQuery} size="compact" placeholder="Search home décor..." />
            </div>
          )}

          {/* Right Quick Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className={`${
                compactOnMobileHome ? 'flex' : 'hidden sm:flex'
              } relative p-2 rounded-full hover:bg-white/15 transition-colors`}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-white text-[#FD5D02] text-[10px] font-extrabold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping Cart (${cartSummary.totalItems} items)`}
              className="hidden sm:flex relative p-2 rounded-full hover:bg-white/15 transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartSummary.totalItems > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-white text-[#FD5D02] text-[10px] font-extrabold flex items-center justify-center tabular-nums">
                  {cartSummary.totalItems}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Customer Account"
              className="hidden sm:flex p-2 rounded-full hover:bg-white/15 transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
