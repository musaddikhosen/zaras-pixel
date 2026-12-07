import React from 'react';
import { ChevronRight, Heart, MessageCircle, Package, ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { useStore } from '../context/StoreContext';
import { formatTaka } from '../utils/storeLogic';

export function AccountPage() {
  const { orders, wishlist, cartSummary, openChat } = useStore();

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-4xl mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5">
        {/* Profile Header Card */}
        <section className="bg-white rounded-2xl border border-[#EEDBCD] p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-full bg-[#FCEBDD] text-[#FD5D02] flex items-center justify-center shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#30261F]">
                Guest Shopper Account
              </h1>
              <p className="text-xs sm:text-sm text-[#786B60]">
                Frontend demo profile · Cart, wishlist &amp; demo orders stored locally
              </p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-3 gap-2.5 sm:gap-4">
          <Link
            to="/wishlist"
            className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-4 text-center hover:border-[#FD5D02] transition-colors"
          >
            <Heart className="w-5 h-5 text-[#FD5D02] mx-auto mb-1" />
            <p className="text-lg font-extrabold text-[#30261F] tabular-nums">{wishlist.length}</p>
            <p className="text-xs text-[#786B60]">Wishlist</p>
          </Link>
          <Link
            to="/cart"
            className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-4 text-center hover:border-[#FD5D02] transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-[#FD5D02] mx-auto mb-1" />
            <p className="text-lg font-extrabold text-[#30261F] tabular-nums">
              {cartSummary.totalItems}
            </p>
            <p className="text-xs text-[#786B60]">In Cart</p>
          </Link>
          <div className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-4 text-center">
            <Package className="w-5 h-5 text-[#FD5D02] mx-auto mb-1" />
            <p className="text-lg font-extrabold text-[#30261F] tabular-nums">{orders.length}</p>
            <p className="text-xs text-[#786B60]">Demo Orders</p>
          </div>
        </section>

        {/* Recent Demo Orders */}
        <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-extrabold text-[#30261F] mb-3">
            Recent Demo Orders
          </h2>
          {orders.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-sm text-[#786B60]">You haven&apos;t placed any demo orders yet.</p>
              <Link
                to="/shop"
                className="mt-3 inline-block px-5 py-2 rounded-full bg-[#FD5D02] text-white text-xs font-bold"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#EEDBCD]">
              {orders.map((ord) => (
                <Link
                  key={ord.id}
                  to={`/order-success/${ord.id}`}
                  className="py-3 flex items-center justify-between gap-3 hover:bg-[#FFF7EF] px-2 rounded-xl transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-[#30261F] tabular-nums">
                      {ord.orderNumber}
                    </p>
                    <p className="text-xs text-[#786B60]">
                      {ord.items.length} item(s) · {ord.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-[#FD5D02] tabular-nums">
                      {formatTaka(ord.total)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#786B60]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Help & Store Links */}
        <section className="bg-white rounded-2xl border border-[#EEDBCD] divide-y divide-[#EEDBCD]">
          <button
            type="button"
            onClick={openChat}
            className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#30261F] hover:bg-[#FFF7EF] cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#FD5D02]" />
              Live Support &amp; WhatsApp Desk
            </span>
            <ChevronRight className="w-4 h-4 text-[#786B60]" />
          </button>
          <Link
            to="/info/returns"
            className="px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#30261F] hover:bg-[#FFF7EF]"
          >
            <span>Return &amp; Exchange Policy (Sample)</span>
            <ChevronRight className="w-4 h-4 text-[#786B60]" />
          </Link>
          <Link
            to="/info/delivery"
            className="px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#30261F] hover:bg-[#FFF7EF]"
          >
            <span>Nationwide Delivery Information</span>
            <ChevronRight className="w-4 h-4 text-[#786B60]" />
          </Link>
        </section>
      </main>
    </div>
  );
}
