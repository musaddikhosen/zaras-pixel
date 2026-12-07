import React, { useState } from 'react';
import { AlertCircle, Banknote, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS, PRODUCTS_BY_ID } from '../data/storeData';
import type { CheckoutFormValues } from '../types/store';
import { formatTaka, validateCheckoutForm, type CheckoutErrors } from '../utils/storeLogic';

export function CheckoutPage() {
  const { cart, cartSummary, placeDemoOrder } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutFormValues>({
    fullName: '',
    mobile: '',
    altMobile: '',
    email: '',
    division: 'Dhaka',
    district: 'Dhaka',
    upazila: '',
    fullAddress: '',
    instructions: '',
    paymentMethod: 'COD',
  });

  const [errors, setErrors] = useState<CheckoutErrors>({});

  const divisionNames = Object.keys(BANGLADESH_DIVISIONS);
  const districtOptions = BANGLADESH_DIVISIONS[form.division] ?? [];

  const updateField = <K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleDivisionChange = (nextDivision: string) => {
    const districts = BANGLADESH_DIVISIONS[nextDivision] ?? [];
    setForm((prev) => ({
      ...prev,
      division: nextDivision,
      district: districts[0] ?? '',
    }));
    setErrors((prev) => ({ ...prev, division: undefined, district: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const order = placeDemoOrder(form);
    navigate(`/order-success/${order.id}`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF7EF]">
        <BrandHeader />
        <main className="max-w-lg mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-3xl border border-[#EEDBCD] p-8">
            <h1 className="text-xl font-extrabold text-[#30261F]">No items in checkout</h1>
            <p className="mt-2 text-sm text-[#786B60]">
              Please add a home décor piece to your cart before proceeding to checkout.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block px-6 py-3 rounded-full bg-[#FD5D02] text-white text-sm font-bold"
            >
              Browse Décor
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="mb-4 sm:mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#30261F]">Checkout</h1>
          <p className="text-xs sm:text-sm text-[#786B60]">
            Frontend demonstration checkout — orders are stored locally in your browser.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Form Sections */}
          <div className="lg:col-span-7 space-y-5">
            {/* SECTION 01: Customer Information */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-[#30261F]">
                1. Customer Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Nafisa Rahman"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-mobile"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="checkout-mobile"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => updateField('mobile', e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.mobile && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-altMobile"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Alternative Mobile (Optional)
                  </label>
                  <input
                    id="checkout-altMobile"
                    type="tel"
                    value={form.altMobile}
                    onChange={(e) => updateField('altMobile', e.target.value)}
                    placeholder="018XXXXXXXX"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.altMobile && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.altMobile}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* SECTION 02: Delivery Address (Bangladesh) */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 space-y-4">
              <h2 className="text-base sm:text-lg font-extrabold text-[#30261F]">
                2. Delivery Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="checkout-division"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Division *
                  </label>
                  <select
                    id="checkout-division"
                    value={form.division}
                    onChange={(e) => handleDivisionChange(e.target.value)}
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  >
                    {divisionNames.map((div) => (
                      <option key={div} value={div}>
                        {div}
                      </option>
                    ))}
                  </select>
                  {errors.division && (
                    <p className="mt-1 text-xs text-red-600">{errors.division}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-district"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    District *
                  </label>
                  <select
                    id="checkout-district"
                    value={form.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  >
                    {districtOptions.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                  {errors.district && (
                    <p className="mt-1 text-xs text-red-600">{errors.district}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-upazila"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Upazila / Thana *
                  </label>
                  <input
                    id="checkout-upazila"
                    type="text"
                    required
                    value={form.upazila}
                    onChange={(e) => updateField('upazila', e.target.value)}
                    placeholder="e.g. Dhanmondi / Banani / Panchlaish"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.upazila && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.upazila}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-fullAddress"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Full Address *
                  </label>
                  <textarea
                    id="checkout-fullAddress"
                    rows={2}
                    required
                    value={form.fullAddress}
                    onChange={(e) => updateField('fullAddress', e.target.value)}
                    placeholder="House no., Road no., Block / Sector, Area"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                  {errors.fullAddress && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullAddress}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-instructions"
                    className="block text-xs font-bold text-[#30261F] mb-1"
                  >
                    Additional Delivery Instructions (Optional)
                  </label>
                  <input
                    id="checkout-instructions"
                    type="text"
                    value={form.instructions}
                    onChange={(e) => updateField('instructions', e.target.value)}
                    placeholder="e.g. Call before arrival, leave with security guard"
                    className="w-full text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FD5D02]"
                  />
                </div>
              </div>
            </section>

            {/* SECTION 03: Payment Method */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 space-y-3">
              <h2 className="text-base sm:text-lg font-extrabold text-[#30261F]">
                3. Payment Method
              </h2>

              <label className="flex items-start gap-3 p-3.5 rounded-xl border-2 border-[#FD5D02] bg-[#FCEBDD]/45 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={form.paymentMethod === 'COD'}
                  onChange={() => updateField('paymentMethod', 'COD')}
                  className="mt-1 accent-[#FD5D02]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-[#FD5D02]" />
                    <span className="text-sm font-bold text-[#30261F]">
                      Cash on Delivery (COD)
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#786B60]">
                    Pay in cash when your home décor order arrives at your doorstep.
                  </p>
                </div>
              </label>

              <div className="flex items-start gap-3 p-3.5 rounded-xl border border-[#EEDBCD] bg-[#FFF7EF] opacity-65">
                <input type="radio" disabled className="mt-1" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#786B60]" />
                    <span className="text-sm font-bold text-[#30261F]">
                      Online Payment (bKash / Card) — Unavailable in Frontend Demo
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#786B60]">
                    Online payment gateways are not connected in this frontend-only storefront.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* SECTION 04 & 05: Order Summary & Place Order */}
          <aside className="lg:col-span-5 bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 sticky top-24 space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-[#30261F]">
              4. Order Summary
            </h2>

            <div className="divide-y divide-[#EEDBCD] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => {
                const product = PRODUCTS_BY_ID[item.productId];
                if (!product) return null;
                const variantText = Object.values(item.selectedVariants).join(', ');
                return (
                  <div key={item.key} className="py-2.5 flex items-center gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#FFF7EF] border border-[#EEDBCD] shrink-0">
                      <SmartImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#30261F] line-clamp-1">
                        {product.name}
                      </p>
                      {variantText && (
                        <p className="text-[11px] text-[#786B60] truncate">{variantText}</p>
                      )}
                      <p className="text-xs text-[#786B60] tabular-nums">
                        Qty: {item.quantity} × {formatTaka(product.price)}
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm font-extrabold text-[#30261F] tabular-nums shrink-0">
                      {formatTaka(product.price * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#EEDBCD] space-y-2 text-sm tabular-nums">
              <div className="flex justify-between text-[#786B60]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#30261F]">
                  {formatTaka(cartSummary.subtotal)}
                </span>
              </div>
              {cartSummary.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({cartSummary.appliedCoupon})</span>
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
            </div>

            <div className="pt-3 border-t border-[#EEDBCD] flex items-center justify-between tabular-nums">
              <span className="text-base font-extrabold text-[#30261F]">Final Total</span>
              <span className="text-xl font-extrabold text-[#FD5D02]">
                {formatTaka(cartSummary.total)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Place Order
            </button>

            <p className="text-[11px] text-[#786B60] flex items-center justify-center gap-1.5 text-center">
              <Lock className="w-3.5 h-3.5 text-[#FD5D02]" />
              Frontend Demo Order — saved locally in browser storage
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
}
