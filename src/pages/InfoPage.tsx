import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { STORE_POLICIES, STORE_SETTINGS } from '../data/storeData';

const INFO_CONTENT: Record<string, { title: string; body: string[] }> = {
  about: {
    title: 'About Zaras Enterprise',
    body: [
      'Zaras Enterprise is a curated home décor and interior lifestyle storefront dedicated to bringing warmth, natural textures and thoughtful craftsmanship to Bangladeshi homes.',
      'From solid oak arch mirrors and walnut floating shelves to matte ceramic vases, ambient lighting and tabletop organizers, every piece is selected to make everyday rooms feel serene and personal.',
    ],
  },
  contact: {
    title: 'Contact Customer Support',
    body: [
      `Phone (Editable Placeholder): ${STORE_SETTINGS.contactPhone}`,
      `Email (Editable Placeholder): ${STORE_SETTINGS.contactEmail}`,
      'WhatsApp Support: Accessible directly through the Chat button on product pages or the mobile navigation bar.',
    ],
  },
  returns: {
    title: 'Return & Exchange Policy (Sample)',
    body: [
      `Return Window: ${STORE_POLICIES.returnPolicy}`,
      `Exchange Window: ${STORE_POLICIES.exchangePolicy}`,
      STORE_POLICIES.returnNote,
    ],
  },
  delivery: {
    title: 'Delivery Information',
    body: [
      STORE_POLICIES.deliveryInfo,
      `Standard Delivery Fee: ৳${STORE_SETTINGS.standardDeliveryFee} across Bangladesh.`,
      `Free Delivery Threshold: Orders totaling ৳${STORE_SETTINGS.freeDeliveryThreshold.toLocaleString('en-US')} or more qualify for free standard delivery.`,
      `Payment Method: ${STORE_POLICIES.paymentInfo}.`,
    ],
  },
  privacy: {
    title: 'Privacy Policy (Demo Storefront)',
    body: [
      'This frontend demonstration stores your cart, wishlist, and sample checkout orders locally in your browser via localStorage.',
      'No personal data is transmitted to any external server or database in this frontend-only build.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Sample)',
    body: [
      'All product listings, prices in Bangladeshi Taka (৳), stock counts, and reviews displayed on this storefront are sample demonstration content.',
      'Replace placeholder contact details and business policies in src/data/storeData.ts before going live.',
    ],
  },
};

export function InfoPage() {
  const { slug } = useParams<{ slug: string }>();
  const entry = (slug && INFO_CONTENT[slug]) || INFO_CONTENT.about;

  return (
    <div className="min-h-screen bg-[#FFF7EF]">
      <BrandHeader />
      <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="bg-white rounded-3xl border border-[#EEDBCD] p-6 sm:p-8 space-y-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#30261F]">
            {entry.title}
          </h1>
          <div className="space-y-3 text-sm sm:text-base text-[#30261F]/85 leading-relaxed">
            {entry.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div className="pt-4">
            <Link
              to="/shop"
              className="inline-block px-6 py-2.5 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-sm font-bold transition-colors"
            >
              Explore Home Décor
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
