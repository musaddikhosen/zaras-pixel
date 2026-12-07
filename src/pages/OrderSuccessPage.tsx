import React from 'react';
import { CheckCircle2, Home, MapPin, Package, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { SmartImage } from '../components/SmartImage';
import { useStore } from '../context/StoreContext';
import { formatTaka } from '../utils/storeLogic';

export function OrderSuccessPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrderById } = useStore();
  const order = id ? getOrderById(id) : undefined;

  if (!order) {
    return (
      <div className="min-h-screen bg-[#FFF7EF]">
        <BrandHeader />
        <main className="max-w-lg mx-auto px-4 py-16 text-center">
          <div className="bg-white rounded-3xl border border-[#EEDBCD] p-8">
            <h1 className="text-xl font-extrabold text-[#30261F]">Order Record Not Found</h1>
            <p className="mt-2 text-sm text-[#786B60]">
              We could not locate this demo order in your browser&apos;s local storage.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block px-6 py-3 rounded-full bg-[#FD5D02] text-white text-sm font-bold"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />

      <main className="max-w-3xl mx-auto px-3 sm:px-6 py-6 sm:py-10">
        <div className="bg-white rounded-3xl border border-[#EEDBCD] p-5 sm:p-8 shadow-sm">
          <div className="text-center pb-6 border-b border-[#EEDBCD]">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#30261F]">
              Your Order Has Been Placed!
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#786B60]">
              Frontend demonstration confirmation — saved locally in your browser (not transmitted to
              a remote server).
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FCEBDD] text-[#E94D00] text-xs sm:text-sm font-extrabold tabular-nums">
              <Package className="w-4 h-4" />
              Order Number: {order.orderNumber}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-[#EEDBCD] text-xs sm:text-sm">
            <div className="space-y-1.5">
              <h2 className="font-extrabold text-[#30261F] flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#FD5D02]" />
                Customer Details
              </h2>
              <p className="font-semibold text-[#30261F]">{order.customer.fullName}</p>
              <p className="text-[#786B60]">{order.customer.mobile}</p>
              {order.customer.email && <p className="text-[#786B60]">{order.customer.email}</p>}
              <p className="text-[#30261F]">
                <strong>Payment:</strong> {order.paymentMethod}
              </p>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-extrabold text-[#30261F] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FD5D02]" />
                Delivery Address
              </h2>
              <p className="text-[#30261F]">{order.customer.fullAddress}</p>
              <p className="text-[#786B60]">
                {order.customer.upazila}, {order.customer.district}, {order.customer.division}
              </p>
              {order.customer.instructions && (
                <p className="text-xs text-[#786B60]">Note: {order.customer.instructions}</p>
              )}
            </div>
          </div>

          <div className="py-5 border-b border-[#EEDBCD]">
            <h2 className="text-sm font-extrabold text-[#30261F] mb-3">Purchased Items</h2>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={`${item.productId}-${idx}`} className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#FFF7EF] border border-[#EEDBCD] shrink-0">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#30261F] line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#786B60] tabular-nums">
                      Qty {item.quantity} × {formatTaka(item.price)}
                    </p>
                  </div>
                  <span className="text-sm font-extrabold text-[#30261F] tabular-nums">
                    {formatTaka(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="py-4 space-y-1.5 text-sm tabular-nums">
            <div className="flex justify-between text-[#786B60]">
              <span>Subtotal</span>
              <span>{formatTaka(order.subtotal)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount ({order.appliedCoupon})</span>
                <span>-{formatTaka(order.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#786B60]">
              <span>Delivery</span>
              <span>{order.deliveryCharge === 0 ? 'Free' : formatTaka(order.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EEDBCD] text-base font-extrabold text-[#30261F]">
              <span>Total Payable (COD)</span>
              <span className="text-[#FD5D02]">{formatTaka(order.total)}</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-sm font-bold transition-colors"
            >
              <Home className="w-4 h-4" />
              Continue Shopping
            </Link>
            <Link
              to="/account"
              className="px-6 py-3 rounded-full border border-[#EEDBCD] bg-[#FFF7EF] hover:border-[#FD5D02] text-[#30261F] text-sm font-bold transition-colors"
            >
              View Demo Orders
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
