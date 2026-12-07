import React from 'react';
import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />
      <main className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-[#EEDBCD] p-8">
          <p className="text-4xl font-extrabold text-[#FD5D02]">404</p>
          <h1 className="mt-2 font-serif text-2xl font-bold text-[#30261F]">Page Not Found</h1>
          <p className="mt-2 text-sm text-[#786B60]">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/"
              className="px-6 py-2.5 rounded-full bg-[#FD5D02] text-white text-sm font-bold"
            >
              Go Home
            </Link>
            <Link
              to="/shop"
              className="px-6 py-2.5 rounded-full border border-[#EEDBCD] text-[#30261F] text-sm font-bold"
            >
              Shop Décor
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
