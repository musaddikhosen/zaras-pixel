import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { COLLECTIONS, PRODUCTS_BY_ID } from '../data/storeData';

export function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const collection = COLLECTIONS.find((c) => c.slug === slug);

  if (!collection) {
    return (
      <div className="min-h-screen bg-[#FFF7EF]">
        <BrandHeader />
        <main className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-[#30261F]">Collection Not Found</h1>
          <p className="mt-2 text-sm text-[#786B60]">
            The collection you requested does not exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block px-6 py-2.5 rounded-full bg-[#FD5D02] text-white text-sm font-semibold"
          >
            Back to Home
          </Link>
        </main>
      </div>
    );
  }

  const products = collection.productIds
    .map((id) => PRODUCTS_BY_ID[id])
    .filter((p) => p && p.active);

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EEDBCD] bg-[#30261F] aspect-[16/9] sm:aspect-[21/7] mb-6">
          <SmartImage
            src={collection.image}
            alt={collection.name}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#30261F]/90 via-[#30261F]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FCEBDD]">
              {collection.subtitle}
            </span>
            <h1 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-white leading-tight">
              {collection.name}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed">
              {collection.description}
            </p>
          </div>
        </section>

        {/* Other Collections Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={`/collections/${col.slug}`}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                col.id === collection.id
                  ? 'bg-[#FD5D02] text-white border-[#FD5D02]'
                  : 'bg-white text-[#30261F] border-[#EEDBCD] hover:border-[#FD5D02]'
              }`}
            >
              {col.name}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}
