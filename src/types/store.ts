export interface Category {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  image: string;
  description: string;
  active: boolean;
  order: number;
}

export interface ProductVariantGroup {
  name: string;
  options: string[];
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title?: string;
  comment: string;
  image?: string;
  isDemoUserSubmission?: boolean;
}

export interface RatingBreakdown {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  mainImage: string;
  images: string[];
  price: number;
  originalPrice: number;
  discountPercent: number;
  description: string;
  highlights: string[];
  careInstructions: string;
  specifications: ProductSpecification[];
  variants: ProductVariantGroup[];
  stock: number;
  soldCount: number;
  rating: number;
  reviewCount: number;
  ratingBreakdown: RatingBreakdown;
  reviews: ProductReview[];
  tags: string[];
  relatedIds: string[];
  badge?: 'Best Seller' | 'New Arrival' | null;
  material: string;
  color: string;
  productType: string;
  active: boolean;
  createdOrder: number;
}

export interface Banner {
  id: string;
  desktopImage: string;
  mobileImage: string;
  headline: string;
  description: string;
  ctaText: string;
  destinationUrl: string;
  order: number;
  active: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  productIds: string[];
  featuredInRow?: boolean;
}

export interface StorePolicies {
  returnPolicy: string;
  exchangePolicy: string;
  deliveryInfo: string;
  paymentInfo: string;
  returnNote: string;
}

export interface StoreSettings {
  brandName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  footerDescription: string;
  contactPhone: string;
  whatsappPlaceholder: string;
  contactEmail: string;
  facebookUrl: string;
  instagramUrl: string;
  pinterestUrl: string;
  standardDeliveryFee: number;
  freeDeliveryThreshold: number;
  demoCouponCode: string;
  demoCouponPercent: number;
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selectedVariants: Record<string, string>;
}

export interface CheckoutFormValues {
  fullName: string;
  mobile: string;
  altMobile: string;
  email: string;
  division: string;
  district: string;
  upazila: string;
  fullAddress: string;
  instructions: string;
  paymentMethod: 'COD';
}

export interface DemoOrderItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  selectedVariants: Record<string, string>;
}

export interface DemoOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: CheckoutFormValues;
  items: DemoOrderItem[];
  subtotal: number;
  discountAmount: number;
  appliedCoupon: string | null;
  deliveryCharge: number;
  total: number;
  paymentMethod: string;
  status: string;
}

export type SortOption =
  | 'recommended'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'bestselling'
  | 'rating';

export interface ProductFilterState {
  categoryId?: string;
  searchQuery?: string;
  minPrice?: number;
  maxPrice?: number;
  material?: string;
  color?: string;
  productType?: string;
  inStockOnly?: boolean;
}
