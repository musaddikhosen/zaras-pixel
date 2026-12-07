import React from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_BY_ID } from '../data/storeData';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = wishlist
    .map((id) => PRODUCTS_BY_ID[id])
    .filter((p) => p && p.active);

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#30261F]">
              Saved Wishlist
            </h1>
            <p className="text-xs sm:text-sm text-[#786B60] tabular-nums">
              {savedProducts.length} saved décor {savedProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <Link to="/shop" className="text-xs sm:text-sm font-bold text-[#FD5D02] hover:underline">
            Explore More
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EEDBCD] p-8 sm:p-12 text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#FCEBDD] text-[#FD5D02] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-[#30261F]">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-[#786B60]">
              Tap the heart icon on any mirror, wooden shelf, lamp or vase to save your favorites
              here.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block px-7 py-3 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-sm font-bold transition-colors"
            >
              Discover Home Décor
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
