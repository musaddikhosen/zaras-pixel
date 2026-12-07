import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCartItemKey,
  clampQuantity,
  computeCartSummary,
  filterAndSortProducts,
  formatTaka,
  validateCheckoutForm,
} from './storeLogic';
import type { CheckoutFormValues, Product } from '../types/store';

const sampleProducts: Record<string, Product> = {
  p1: {
    id: 'p1',
    name: 'Modern Arch Wall Mirror',
    slug: 'modern-arch-wall-mirror',
    categoryId: 'cat-mirrors',
    mainImage: '/img/a.jpg',
    images: ['/img/a.jpg'],
    price: 2450,
    originalPrice: 3200,
    discountPercent: 23,
    description: 'Solid oak frame arch mirror.',
    highlights: ['Oak frame'],
    careInstructions: 'Wipe dry.',
    specifications: [],
    variants: [],
    stock: 5,
    soldCount: 40,
    rating: 4.9,
    reviewCount: 24,
    ratingBreakdown: { 5: 20, 4: 4, 3: 0, 2: 0, 1: 0 },
    reviews: [],
    tags: ['mirror', 'oak'],
    relatedIds: ['p2'],
    badge: 'Best Seller',
    material: 'Solid Oak',
    color: 'Natural Oak',
    productType: 'Wall Mirror',
    active: true,
    createdOrder: 10,
  },
  p2: {
    id: 'p2',
    name: 'Walnut Floating Shelf',
    slug: 'walnut-floating-shelf',
    categoryId: 'cat-wood',
    mainImage: '/img/b.jpg',
    images: ['/img/b.jpg'],
    price: 1650,
    originalPrice: 2100,
    discountPercent: 21,
    description: 'Handcrafted walnut wall shelf.',
    highlights: ['Walnut'],
    careInstructions: 'Dust softly.',
    specifications: [],
    variants: [],
    stock: 0,
    soldCount: 15,
    rating: 4.6,
    reviewCount: 9,
    ratingBreakdown: { 5: 6, 4: 2, 3: 1, 2: 0, 1: 0 },
    reviews: [],
    tags: ['wood', 'shelf'],
    relatedIds: ['p1'],
    badge: 'New Arrival',
    material: 'Walnut Wood',
    color: 'Walnut',
    productType: 'Wall Shelf',
    active: true,
    createdOrder: 20,
  },
};

test('formatTaka formats Bangladeshi Taka amounts cleanly', () => {
  assert.equal(formatTaka(2450), '৳2,450');
  assert.equal(formatTaka(0), '৳0');
});

test('clampQuantity respects minimum 1 and stock limit', () => {
  assert.equal(clampQuantity(0, 5), 1);
  assert.equal(clampQuantity(-3, 5), 1);
  assert.equal(clampQuantity(3, 5), 3);
  assert.equal(clampQuantity(12, 5), 5);
});

test('computeCartSummary calculates SAVE10 coupon and free delivery threshold', () => {
  const items = [
    { key: buildCartItemKey('p1', { Finish: 'Oak' }), productId: 'p1', quantity: 2, selectedVariants: { Finish: 'Oak' } },
  ];
  // 2 * 2450 = 4900; 10% off = 490 -> 4410 (< 5000), so delivery = 120, total = 4530
  const withCoupon = computeCartSummary(items, sampleProducts, 'save10');
  assert.equal(withCoupon.subtotal, 4900);
  assert.equal(withCoupon.discountAmount, 490);
  assert.equal(withCoupon.deliveryCharge, 120);
  assert.equal(withCoupon.total, 4530);
  assert.equal(withCoupon.couponValid, true);

  // Quantity 3 -> 7350; without coupon >= 5000 -> free delivery (0)
  const itemsFreeDelivery = [{ key: 'p1', productId: 'p1', quantity: 3, selectedVariants: {} }];
  const freeSummary = computeCartSummary(itemsFreeDelivery, sampleProducts, '');
  assert.equal(freeSummary.deliveryCharge, 0);
  assert.equal(freeSummary.total, 7350);
});

test('filterAndSortProducts filters by query, stock, and sorts by price', () => {
  const all = Object.values(sampleProducts);
  const inStockOnly = filterAndSortProducts(all, { inStockOnly: true }, 'recommended');
  assert.equal(inStockOnly.length, 1);
  assert.equal(inStockOnly[0].id, 'p1');

  const queryMatch = filterAndSortProducts(all, { searchQuery: 'walnut' }, 'recommended');
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'p2');

  const priceAsc = filterAndSortProducts(all, {}, 'price-asc');
  assert.deepEqual(
    priceAsc.map((p) => p.id),
    ['p2', 'p1'],
  );
});

test('validateCheckoutForm enforces required Bangladeshi fields and phone format', () => {
  const invalid: CheckoutFormValues = {
    fullName: 'A',
    mobile: '12345',
    altMobile: '',
    email: 'bad-email',
    division: '',
    district: '',
    upazila: '',
    fullAddress: '12',
    instructions: '',
    paymentMethod: 'COD',
  };
  const errors = validateCheckoutForm(invalid);
  assert.ok(errors.fullName);
  assert.ok(errors.mobile);
  assert.ok(errors.email);
  assert.ok(errors.division);
  assert.ok(errors.district);
  assert.ok(errors.upazila);
  assert.ok(errors.fullAddress);

  const valid: CheckoutFormValues = {
    fullName: 'Nafisa Rahman',
    mobile: '01712345678',
    altMobile: '',
    email: 'nafisa@example.com',
    division: 'Dhaka',
    district: 'Dhaka',
    upazila: 'Banani',
    fullAddress: 'House 24, Road 11, Banani',
    instructions: 'Call before arrival',
    paymentMethod: 'COD',
  };
  assert.deepEqual(validateCheckoutForm(valid), {});
});
