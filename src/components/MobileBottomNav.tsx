import React from 'react';
import { Home, LayoutGrid, MessageCircle, ShoppingCart, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export function MobileBottomNav() {
  const location = useLocation();
  const { cartSummary, openChat } = useStore();

  // Hide general mobile bottom nav on Product Details pages where fixed purchase bar appears
  if (location.pathname.startsWith('/product/')) {
    return null;
  }

  const isHome = location.pathname === '/';
  const isCategory =
    location.pathname.startsWith('/category') ||
    location.pathname.startsWith('/collections') ||
    location.pathname === '/shop';
  const isCart = location.pathname === '/cart' || location.pathname === '/checkout';
  const isAccount = location.pathname === '/account' || location.pathname === '/wishlist';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-40"
    >
      <div className="bg-white/95 backdrop-blur-md border border-[#EEDBCD] rounded-full shadow-[0_8px_28px_rgba(48,38,31,0.14)] px-2 py-1.5 grid grid-cols-5 items-center">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
            isHome ? 'text-[#FD5D02]' : 'text-[#786B60]'
          }`}
        >
          <Home className="w-5 h-5" strokeWidth={isHome ? 2.4 : 1.9} />
          <span className={`text-[10px] mt-0.5 ${isHome ? 'font-bold' : 'font-medium'}`}>
            Home
          </span>
        </Link>

        <Link
          to="/category/mirrors"
          className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
            isCategory ? 'text-[#FD5D02]' : 'text-[#786B60]'
          }`}
        >
          <LayoutGrid className="w-5 h-5" strokeWidth={isCategory ? 2.4 : 1.9} />
          <span className={`text-[10px] mt-0.5 ${isCategory ? 'font-bold' : 'font-medium'}`}>
            Category
          </span>
        </Link>

        <Link
          to="/cart"
          className={`relative flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
            isCart ? 'text-[#FD5D02]' : 'text-[#786B60]'
          }`}
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5" strokeWidth={isCart ? 2.4 : 1.9} />
            {cartSummary.totalItems > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FD5D02] text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                {cartSummary.totalItems}
              </span>
            )}
          </div>
          <span className={`text-[10px] mt-0.5 ${isCart ? 'font-bold' : 'font-medium'}`}>
            Cart
          </span>
        </Link>

        <button
          type="button"
          onClick={openChat}
          className="flex flex-col items-center justify-center py-1 rounded-full text-[#786B60] hover:text-[#FD5D02] transition-colors cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" strokeWidth={1.9} />
          <span className="text-[10px] mt-0.5 font-medium">Live Chat</span>
        </button>

        <Link
          to="/account"
          className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
            isAccount ? 'text-[#FD5D02]' : 'text-[#786B60]'
          }`}
        >
          <User className="w-5 h-5" strokeWidth={isAccount ? 2.4 : 1.9} />
          <span className={`text-[10px] mt-0.5 ${isAccount ? 'font-bold' : 'font-medium'}`}>
            Account
          </span>
        </Link>
      </div>
    </nav>
  );
}
