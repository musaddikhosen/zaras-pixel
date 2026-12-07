import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_BY_ID, STORE_SETTINGS } from '../data/storeData';
import { formatTaka } from '../utils/storeLogic';

export function CartPage() {
  const {
    cart,
    couponCode,
    cartSummary,
    setCouponCode,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const [couponInput, setCouponInput] = useState(couponCode);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponCode(couponInput.trim());
  };

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#30261F]">
            Shopping Cart
          </h1>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-bold text-[#FD5D02] hover:underline"
          >
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EEDBCD] p-8 sm:p-12 text-center max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FCEBDD] text-[#FD5D02] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-[#30261F]">Your cart is currently empty</h2>
            <p className="mt-2 text-sm text-[#786B60]">
              Explore handcrafted mirrors, wooden shelves, lamps, and vases to elevate your home.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-sm font-bold transition-colors"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-3">
              {cart.map((item) => {
                const product = PRODUCTS_BY_ID[item.productId];
                if (!product) return null;
                const variantText = Object.entries(item.selectedVariants)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(' · ');

                return (
                  <article
                    key={item.key}
                    className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-4 flex gap-3.5 sm:gap-4 shadow-[0_2px_8px_rgba(48,38,31,0.03)]"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="w-22 h-22 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#FFF7EF] border border-[#EEDBCD] shrink-0"
                    >
                      <SmartImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${product.slug}`}
                            className="text-sm sm:text-base font-bold text-[#30261F] hover:text-[#FD5D02] line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          {variantText && (
                            <p className="mt-0.5 text-xs text-[#786B60]">{variantText}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1.5 rounded-lg text-[#786B60] hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-xl border border-[#EEDBCD] bg-[#FFF7EF]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#30261F] disabled:opacity-35 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs sm:text-sm font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            disabled={item.quantity >= product.stock}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#FD5D02] disabled:opacity-35 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <p className="text-xs text-[#786B60]">
                            {formatTaka(product.price)} × {item.quantity}
                          </p>
                          <p className="text-sm sm:text-base font-extrabold text-[#FD5D02]">
                            {formatTaka(product.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 sticky top-24 shadow-sm space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-[#30261F]">
                Order Summary
              </h2>

              {/* Demo Coupon Box */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label
                  htmlFor="coupon-input"
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#30261F]"
                >
                  <Tag className="w-3.5 h-3.5 text-[#FD5D02]" />
                  Demo Coupon Code (Try{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setCouponInput(STORE_SETTINGS.demoCouponCode);
                      setCouponCode(STORE_SETTINGS.demoCouponCode);
                    }}
                    className="font-extrabold text-[#FD5D02] underline cursor-pointer"
                  >
                    {STORE_SETTINGS.demoCouponCode}
                  </button>
                  )
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3 py-2 focus:outline-none focus:border-[#FD5D02]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#30261F] hover:bg-[#FD5D02] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {cartSummary.couponMessage && (
                  <p
                    className={`text-xs font-medium ${
                      cartSummary.couponValid ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {cartSummary.couponMessage}
                  </p>
                )}
              </form>

              <div className="pt-3 border-t border-[#EEDBCD] space-y-2 text-sm tabular-nums">
                <div className="flex justify-between text-[#786B60]">
                  <span>Subtotal ({cartSummary.totalItems} items)</span>
                  <span className="font-semibold text-[#30261F]">
                    {formatTaka(cartSummary.subtotal)}
                  </span>
                </div>
                {cartSummary.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Demo Discount ({cartSummary.appliedCoupon})</span>
                    <span className="font-semibold">
                      -{formatTaka(cartSummary.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#786B60]">
                  <span>Delivery Charge</span>
                  <span className="font-semibold text-[#30261F]">
                    {cartSummary.deliveryCharge === 0
                      ? 'Free'
                      : formatTaka(cartSummary.deliveryCharge)}
                  </span>
                </div>
                <p className="text-[11px] text-[#786B60]">
                  Free delivery on orders of {formatTaka(STORE_SETTINGS.freeDeliveryThreshold)} or
                  more.
                </p>
              </div>

              <div className="pt-3 border-t border-[#EEDBCD] flex items-center justify-between tabular-nums">
                <span className="text-base font-extrabold text-[#30261F]">Total Amount</span>
                <span className="text-xl font-extrabold text-[#FD5D02]">
                  {formatTaka(cartSummary.total)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="w-full py-3.5 px-6 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
