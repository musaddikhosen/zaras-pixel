import type {
  CartItem,
  CheckoutFormValues,
  Product,
  ProductFilterState,
  SortOption,
} from '../types/store';

export function formatTaka(amount: number): string {
  const rounded = Math.round(amount);
  return `৳${rounded.toLocaleString('en-US')}`;
}

export function clampQuantity(quantity: number, stock: number): number {
  const safeStock = Math.max(1, stock);
  if (!Number.isFinite(quantity) || quantity < 1) {
    return 1;
  }
  return Math.min(Math.floor(quantity), safeStock);
}

export function buildCartItemKey(
  productId: string,
  selectedVariants: Record<string, string>,
): string {
  const variantSignature = Object.entries(selectedVariants)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, val]) => `${key}:${val}`)
    .join('|');
  return variantSignature ? `${productId}__${variantSignature}` : productId;
}

export interface CartSummaryResult {
  subtotal: number;
  discountAmount: number;
  deliveryCharge: number;
  total: number;
  appliedCoupon: string | null;
  couponMessage: string | null;
  couponValid: boolean;
  totalItems: number;
}

export function computeCartSummary(
  items: CartItem[],
  productsById: Record<string, Product>,
  couponInput: string,
  options: {
    standardDeliveryFee?: number;
    freeDeliveryThreshold?: number;
    demoCouponCode?: string;
    demoCouponPercent?: number;
  } = {},
): CartSummaryResult {
  const standardDeliveryFee = options.standardDeliveryFee ?? 120;
  const freeDeliveryThreshold = options.freeDeliveryThreshold ?? 5000;
  const demoCouponCode = (options.demoCouponCode ?? 'SAVE10').toUpperCase();
  const demoCouponPercent = options.demoCouponPercent ?? 10;

  let subtotal = 0;
  let totalItems = 0;

  for (const item of items) {
    const product = productsById[item.productId];
    if (!product) continue;
    const qty = Math.max(1, item.quantity);
    subtotal += product.price * qty;
    totalItems += qty;
  }

  const normalizedCoupon = couponInput.trim().toUpperCase();
  let appliedCoupon: string | null = null;
  let discountAmount = 0;
  let couponMessage: string | null = null;
  let couponValid = false;

  if (normalizedCoupon.length > 0) {
    if (normalizedCoupon === demoCouponCode && subtotal > 0) {
      appliedCoupon = demoCouponCode;
      discountAmount = Math.round((subtotal * demoCouponPercent) / 100);
      couponMessage = `${demoCouponCode} applied (${demoCouponPercent}% demo discount)`;
      couponValid = true;
    } else if (subtotal > 0) {
      couponMessage = `Invalid coupon code. Try "${demoCouponCode}" for ${demoCouponPercent}% off.`;
      couponValid = false;
    }
  }

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const deliveryCharge =
    subtotal === 0 ? 0 : afterDiscount >= freeDeliveryThreshold ? 0 : standardDeliveryFee;
  const total = afterDiscount + deliveryCharge;

  return {
    subtotal,
    discountAmount,
    deliveryCharge,
    total,
    appliedCoupon,
    couponMessage,
    couponValid,
    totalItems,
  };
}

export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilterState,
  sortBy: SortOption = 'recommended',
): Product[] {
  const query = (filters.searchQuery ?? '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (!product.active) return false;
    if (filters.categoryId && filters.categoryId !== 'all' && product.categoryId !== filters.categoryId) {
      return false;
    }
    if (filters.inStockOnly && product.stock <= 0) {
      return false;
    }
    if (typeof filters.minPrice === 'number' && product.price < filters.minPrice) {
      return false;
    }
    if (typeof filters.maxPrice === 'number' && product.price > filters.maxPrice) {
      return false;
    }
    if (filters.material && filters.material !== 'all' && product.material !== filters.material) {
      return false;
    }
    if (filters.color && filters.color !== 'all' && product.color !== filters.color) {
      return false;
    }
    if (filters.productType && filters.productType !== 'all' && product.productType !== filters.productType) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [
        product.name,
        product.description,
        product.material,
        product.color,
        product.productType,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'newest':
      sorted.sort((a, b) => b.createdOrder - a.createdOrder);
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'bestselling':
      sorted.sort((a, b) => b.soldCount - a.soldCount);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'recommended':
    default:
      sorted.sort((a, b) => {
        const scoreA = (a.badge === 'Best Seller' ? 20 : 0) + a.rating * 10 + a.soldCount * 0.2;
        const scoreB = (b.badge === 'Best Seller' ? 20 : 0) + b.rating * 10 + b.soldCount * 0.2;
        return scoreB - scoreA;
      });
      break;
  }

  return sorted;
}

export function getRelatedProducts(product: Product, allProducts: Product[], limit = 6): Product[] {
  const active = allProducts.filter((p) => p.active && p.id !== product.id);
  const explicitSet = new Set(product.relatedIds);

  const scored = active.map((candidate) => {
    let score = 0;
    if (explicitSet.has(candidate.id)) score += 50;
    if (candidate.categoryId === product.categoryId) score += 25;
    const sharedTags = candidate.tags.filter((t) => product.tags.includes(t)).length;
    score += sharedTags * 8;
    if (candidate.material === product.material) score += 4;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score || b.candidate.soldCount - a.candidate.soldCount);
  return scored.slice(0, limit).map((item) => item.candidate);
}

export type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export function validateCheckoutForm(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const normalizedPhone = values.mobile.replace(/[\s-]/g, '');
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(normalizedPhone)) {
    errors.mobile = 'Enter a valid 11-digit Bangladeshi mobile number (e.g. 017XXXXXXXX).';
  }

  if (values.altMobile.trim().length > 0) {
    const normalizedAlt = values.altMobile.replace(/[\s-]/g, '');
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(normalizedAlt)) {
      errors.altMobile = 'Enter a valid alternative mobile number.';
    }
  }

  if (values.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.division.trim()) {
    errors.division = 'Please select a division.';
  }
  if (!values.district.trim()) {
    errors.district = 'Please select a district.';
  }
  if (values.upazila.trim().length < 2) {
    errors.upazila = 'Please enter your Upazila / Thana.';
  }
  if (values.fullAddress.trim().length < 6) {
    errors.fullAddress = 'Please enter house, road, and area details.';
  }

  return errors;
}

export function generateDemoOrderNumber(): string {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `ZE-2026-${randomDigits}`;
}
