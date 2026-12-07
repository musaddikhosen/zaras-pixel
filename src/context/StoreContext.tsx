import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, PRODUCTS_BY_ID, STORE_SETTINGS } from '../data/storeData';
import type {
  CartItem,
  CheckoutFormValues,
  DemoOrder,
  ProductReview,
} from '../types/store';
import {
  buildCartItemKey,
  clampQuantity,
  computeCartSummary,
  generateDemoOrderNumber,
  type CartSummaryResult,
} from '../utils/storeLogic';

interface ToastState {
  id: number;
  message: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  couponCode: string;
  orders: DemoOrder[];
  customReviews: Record<string, ProductReview[]>;
  cartSummary: CartSummaryResult;
  isChatOpen: boolean;
  toast: ToastState | null;
  setCouponCode: (code: string) => void;
  addToCart: (productId: string, quantity?: number, selectedVariants?: Record<string, string>) => void;
  updateCartQuantity: (itemKey: string, quantity: number) => void;
  removeFromCart: (itemKey: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeDemoOrder: (customer: CheckoutFormValues) => DemoOrder;
  getOrderById: (id: string) => DemoOrder | undefined;
  addDemoReview: (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => void;
  getReviewsForProduct: (productId: string) => ProductReview[];
  openChat: () => void;
  closeChat: () => void;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'zaras_enterprise_cart_v1';
const WISHLIST_KEY = 'zaras_enterprise_wishlist_v1';
const COUPON_KEY = 'zaras_enterprise_coupon_v1';
const ORDERS_KEY = 'zaras_enterprise_orders_v1';
const REVIEWS_KEY = 'zaras_enterprise_reviews_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota failures
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(WISHLIST_KEY, []));
  const [couponCode, setCouponCodeState] = useState<string>(() => readStorage<string>(COUPON_KEY, ''));
  const [orders, setOrders] = useState<DemoOrder[]>(() => readStorage<DemoOrder[]>(ORDERS_KEY, []));
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() =>
    readStorage<Record<string, ProductReview[]>>(REVIEWS_KEY, {}),
  );
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    writeStorage(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(COUPON_KEY, couponCode);
  }, [couponCode]);

  useEffect(() => {
    writeStorage(ORDERS_KEY, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(REVIEWS_KEY, customReviews);
  }, [customReviews]);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2600);
  }, []);

  const setCouponCode = useCallback((code: string) => {
    setCouponCodeState(code);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, selectedVariants: Record<string, string> = {}) => {
      const product = PRODUCTS_BY_ID[productId];
      if (!product || product.stock <= 0) return;

      const resolvedVariants: Record<string, string> = { ...selectedVariants };
      for (const group of product.variants) {
        if (!resolvedVariants[group.name] && group.options.length > 0) {
          resolvedVariants[group.name] = group.options[0];
        }
      }

      const key = buildCartItemKey(productId, resolvedVariants);

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          const nextQty = clampQuantity(existing.quantity + quantity, product.stock);
          return prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item));
        }
        return [
          ...prev,
          {
            key,
            productId,
            quantity: clampQuantity(quantity, product.stock),
            selectedVariants: resolvedVariants,
          },
        ];
      });

      showToast(`Added "${product.name}" to cart`);
    },
    [showToast],
  );

  const updateCartQuantity = useCallback((itemKey: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.key !== itemKey) return item;
        const product = PRODUCTS_BY_ID[item.productId];
        const maxStock = product?.stock ?? 99;
        return { ...item, quantity: clampQuantity(quantity, maxStock) };
      }),
    );
  }, []);

  const removeFromCart = useCallback(
    (itemKey: string) => {
      setCart((prev) => prev.filter((item) => item.key !== itemKey));
      showToast('Item removed from cart');
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCodeState('');
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS_BY_ID[productId];
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const cartSummary = useMemo(
    () =>
      computeCartSummary(cart, PRODUCTS_BY_ID, couponCode, {
        standardDeliveryFee: STORE_SETTINGS.standardDeliveryFee,
        freeDeliveryThreshold: STORE_SETTINGS.freeDeliveryThreshold,
        demoCouponCode: STORE_SETTINGS.demoCouponCode,
        demoCouponPercent: STORE_SETTINGS.demoCouponPercent,
      }),
    [cart, couponCode],
  );

  const placeDemoOrder = useCallback(
    (customer: CheckoutFormValues): DemoOrder => {
      const orderNumber = generateDemoOrderNumber();
      const orderId = orderNumber.toLowerCase();
      const items = cart
        .map((item) => {
          const product = PRODUCTS_BY_ID[item.productId];
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            slug: product.slug,
            image: product.mainImage,
            price: product.price,
            quantity: item.quantity,
            selectedVariants: item.selectedVariants,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      const newOrder: DemoOrder = {
        id: orderId,
        orderNumber,
        createdAt: new Date().toISOString(),
        customer,
        items,
        subtotal: cartSummary.subtotal,
        discountAmount: cartSummary.discountAmount,
        appliedCoupon: cartSummary.appliedCoupon,
        deliveryCharge: cartSummary.deliveryCharge,
        total: cartSummary.total,
        paymentMethod: 'Cash on Delivery (COD)',
        status: 'Demo Order Placed',
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setCouponCodeState('');
      return newOrder;
    },
    [cart, cartSummary],
  );

  const getOrderById = useCallback(
    (id: string) => orders.find((order) => order.id === id || order.orderNumber === id),
    [orders],
  );

  const addDemoReview = useCallback(
    (productId: string, review: Omit<ProductReview, 'id' | 'date'>) => {
      const entry: ProductReview = {
        ...review,
        id: `demo-rev-${Date.now()}`,
        date: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        isDemoUserSubmission: true,
      };
      setCustomReviews((prev) => ({
        ...prev,
        [productId]: [entry, ...(prev[productId] ?? [])],
      }));
      showToast('Demo review added locally');
    },
    [showToast],
  );

  const getReviewsForProduct = useCallback(
    (productId: string) => {
      const base = PRODUCTS.find((p) => p.id === productId)?.reviews ?? [];
      const custom = customReviews[productId] ?? [];
      return [...custom, ...base];
    },
    [customReviews],
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    couponCode,
    orders,
    customReviews,
    cartSummary,
    isChatOpen,
    toast,
    setCouponCode,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    placeDemoOrder,
    getOrderById,
    addDemoReview,
    getReviewsForProduct,
    openChat: () => setIsChatOpen(true),
    closeChat: () => setIsChatOpen(false),
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
