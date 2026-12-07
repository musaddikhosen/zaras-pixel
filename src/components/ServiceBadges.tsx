import React from 'react';
import { Banknote, BadgePercent, RotateCcw, Truck } from 'lucide-react';

const TRUST_BADGES = [
  {
    id: 'cod',
    title: 'Cash On Delivery',
    icon: Banknote,
    accent: 'bg-[#FCEBDD] text-[#FD5D02]',
  },
  {
    id: 'returns',
    title: 'Easy Returns',
    icon: RotateCcw,
    accent: 'bg-[#FCEBDD] text-[#FD5D02]',
  },
  {
    id: 'delivery',
    title: 'Nationwide Delivery',
    icon: Truck,
    accent: 'bg-[#FCEBDD] text-[#FD5D02]',
  },
  {
    id: 'price',
    title: 'Best Price Guarantee',
    icon: BadgePercent,
    accent: 'bg-[#FCEBDD] text-[#FD5D02]',
  },
];

export function ServiceBadges() {
  return (
    <section aria-label="Service benefits" className="w-full py-2 sm:py-3">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className="bg-white rounded-xl sm:rounded-2xl border border-[#EEDBCD] px-1.5 py-2.5 sm:p-4 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-center sm:text-left shadow-[0_1px_6px_rgba(48,38,31,0.03)]"
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${badge.accent}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
                <span className="text-[10.5px] sm:text-sm font-semibold text-[#30261F] leading-tight">
                  {badge.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
