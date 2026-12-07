import React from 'react';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_SETTINGS } from '../data/storeData';
import { ZarasLogo } from './ZarasLogo';

export function Footer() {
  return (
    <footer className="bg-[#30261F] text-[#F5E5D5] pt-12 pb-24 md:pb-10 mt-12 border-t border-[#EEDBCD]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4">
            <ZarasLogo variant="white" layout="horizontal" />
            <p className="text-sm text-[#F5E5D5]/80 leading-relaxed max-w-xs">
              {STORE_SETTINGS.footerDescription}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={STORE_SETTINGS.facebookUrl}
                aria-label="Zaras Enterprise Facebook (Editable Placeholder)"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FD5D02] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={STORE_SETTINGS.instagramUrl}
                aria-label="Zaras Enterprise Instagram (Editable Placeholder)"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FD5D02] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STORE_SETTINGS.whatsappPlaceholder}
                target="_blank"
                rel="noreferrer"
                aria-label="Zaras Enterprise WhatsApp (Editable Placeholder)"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#FD5D02] text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">
              Useful Links
            </h3>
            <ul className="space-y-2 text-sm text-[#F5E5D5]/80">
              <li>
                <Link to="/" className="hover:text-[#FD5D02] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#FD5D02] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/category/mirrors" className="hover:text-[#FD5D02] transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/info/about" className="hover:text-[#FD5D02] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/info/contact" className="hover:text-[#FD5D02] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">
              Policies &amp; Care
            </h3>
            <ul className="space-y-2 text-sm text-[#F5E5D5]/80">
              <li>
                <Link to="/info/returns" className="hover:text-[#FD5D02] transition-colors">
                  Return &amp; Exchange Policy
                </Link>
              </li>
              <li>
                <Link to="/info/delivery" className="hover:text-[#FD5D02] transition-colors">
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link to="/info/privacy" className="hover:text-[#FD5D02] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/info/terms" className="hover:text-[#FD5D02] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support (Editable Placeholders) */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3.5">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5E5D5]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#FD5D02] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{STORE_SETTINGS.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#FD5D02] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>WhatsApp: +880 1XXX-XXXXXX (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#FD5D02] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all">{STORE_SETTINGS.contactEmail}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FD5D02] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Nationwide Delivery · Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#F5E5D5]/65">
          <p>© 2026 Zaras Enterprise. All Rights Reserved.</p>
          <p>Curated Home Décor · Frontend Storefront Demo</p>
        </div>
      </div>
    </footer>
  );
}
