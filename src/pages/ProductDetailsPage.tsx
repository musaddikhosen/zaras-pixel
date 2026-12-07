import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Banknote,
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  RotateCcw,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Star,
  Store,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';
import { ZarasMark } from '../components/ZarasLogo';
import { useStore } from '../context/StoreContext';
import {
  CATEGORIES,
  PRODUCTS,
  STORE_POLICIES,
  STORE_SETTINGS,
} from '../data/storeData';
import { clampQuantity, formatTaka, getRelatedProducts } from '../utils/storeLogic';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    cartSummary,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openChat,
    showToast,
    getReviewsForProduct,
    addDemoReview,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug && p.active),
    [slug],
  );

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Demo review submission state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const touchStartX = useRef<number | null>(null);
  const similarRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
    setQuantity(1);
    setDescriptionExpanded(false);
    if (product) {
      const defaults: Record<string, string> = {};
      for (const group of product.variants) {
        if (group.options.length > 0) {
          defaults[group.name] = group.options[0];
        }
      }
      setSelectedVariants(defaults);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FFF7EF]">
        <BrandHeader />
        <main className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-[#30261F]">Product Not Found</h1>
          <p className="mt-2 text-sm text-[#786B60]">
            The home décor piece you requested may have been moved or is unavailable.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-6 py-2.5 rounded-full bg-[#FD5D02] text-white text-sm font-semibold"
          >
            Explore All Décor
          </Link>
        </main>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const wishlisted = isWishlisted(product.id);
  const reviews = getReviewsForProduct(product.id);
  const relatedProducts = getRelatedProducts(product, PRODUCTS, 6);

  const totalBreakdownCount = Object.values(product.ratingBreakdown).reduce((a, b) => a + b, 0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        setActiveImageIndex((prev) => (prev + 1) % product.images.length);
      } else {
        setActiveImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
      }
    }
    touchStartX.current = null;
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url: shareUrl });
        return;
      } catch {
        // fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Product link copied to clipboard');
    } catch {
      showToast('Ready to share this décor item');
    }
  };

  const handleAddToCart = () => {
    addToCart(product.id, quantity, selectedVariants);
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity, selectedVariants);
    navigate('/checkout');
  };

  const scrollToSimilar = () => {
    similarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewAuthor.trim().length < 2 || reviewComment.trim().length < 4) {
      showToast('Please enter your name and review comment');
      return;
    }
    addDemoReview(product.id, {
      author: reviewAuthor.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="min-h-screen bg-[#FFF7EF] pb-24 lg:pb-8">
      <BrandHeader />

      <main className="max-w-7xl mx-auto sm:px-6 lg:px-8 sm:py-6">
        {/* Desktop Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="hidden sm:flex items-center gap-2 text-xs text-[#786B60] mb-4"
        >
          <Link to="/" className="hover:text-[#FD5D02]">
            Home
          </Link>
          <span>/</span>
          {category && (
            <>
              <Link to={`/category/${category.slug}`} className="hover:text-[#FD5D02]">
                {category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-[#30261F] font-semibold truncate">{product.name}</span>
        </nav>

        {/* UPPER PRODUCT SECTION (Matches Ref 03 on Mobile, 2-Column Split on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8 items-start">
          {/* LEFT: Gallery Column */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div
              className="relative w-full aspect-square sm:rounded-2xl overflow-hidden bg-white border-b sm:border border-[#EEDBCD]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom product image"
                className="w-full h-full block cursor-zoom-in focus:outline-none"
              >
                <SmartImage
                  src={product.images[activeImageIndex] ?? product.mainImage}
                  alt={`${product.name} view ${activeImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Floating Back Button matching Ref 03 */}
              <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Go back"
                className="absolute top-3 left-3 w-10 h-10 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-sm text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Desktop Gallery Arrows + Zoom cue */}
              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex(
                        (prev) => (prev - 1 + product.images.length) % product.images.length,
                      )
                    }
                    aria-label="Previous image"
                    className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#30261F] shadow items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev + 1) % product.images.length)
                    }
                    aria-label="Next image"
                    className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#30261F] shadow items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-size image viewer"
                className="hidden sm:flex absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-[#30261F] shadow items-center justify-center cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              {/* Bottom Overlay Controls matching Ref 03: Rating Badge | Heart | View Similar */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 pointer-events-none">
                <div className="pointer-events-auto inline-flex items-center gap-1.5 bg-white/88 backdrop-blur-sm border border-[#EEDBCD] px-3 py-1.5 rounded-full text-xs font-bold text-[#30261F] shadow-sm tabular-nums">
                  <span>{product.rating.toFixed(1)}</span>
                  <Star className="w-3.5 h-3.5 text-[#FD5D02] fill-[#FD5D02]" />
                  <span className="text-[#786B60] font-normal">|</span>
                  <span>{product.soldCount}</span>
                </div>

                <div className="pointer-events-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    aria-pressed={wishlisted}
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[#EEDBCD] shadow-sm flex items-center justify-center text-[#FD5D02] hover:scale-105 transition-transform cursor-pointer"
                  >
                    <Heart
                      className="w-5 h-5"
                      fill={wishlisted ? '#FD5D02' : 'none'}
                      strokeWidth={2.2}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={scrollToSimilar}
                    className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-white border border-[#EEDBCD] px-3.5 py-2 rounded-full text-xs font-bold text-[#30261F] shadow-sm cursor-pointer"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#FD5D02]" />
                    View Similar
                  </button>
                </div>
              </div>
            </div>

            {/* Pagination Dots (matches Ref 03) + Desktop Thumbnails */}
            <div className="flex items-center justify-center gap-1.5 py-3">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? 'w-5 bg-[#FD5D02]'
                      : 'w-2 bg-[#EEDBCD] hover:bg-[#786B60]'
                  }`}
                />
              ))}
            </div>

            <div className="hidden sm:grid grid-cols-5 gap-2.5">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === activeImageIndex
                      ? 'border-[#FD5D02] shadow-sm'
                      : 'border-[#EEDBCD] opacity-75 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Details, Variants, Purchase Controls, Policies, Description, Reviews */}
          <div className="lg:col-span-6 px-3.5 sm:px-0 space-y-5">
            {/* SECTION 02: Title + Share + Metadata */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
              <div className="flex items-start justify-between gap-3">
                <h1 className="text-lg sm:text-2xl font-extrabold text-[#30261F] leading-snug">
                  {product.name}
                </h1>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share product"
                  className="p-2 rounded-full hover:bg-[#FCEBDD] text-[#30261F] shrink-0 transition-colors cursor-pointer"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#786B60] tabular-nums">
                <span>{product.reviewCount + (reviews.length - product.reviews.length)} Reviews</span>
                <span aria-hidden="true" className="text-[#EEDBCD]">
                  |
                </span>
                <span>Sold {product.soldCount}</span>
                <span aria-hidden="true" className="text-[#EEDBCD]">
                  |
                </span>
                <span className={product.stock > 0 ? 'text-[#30261F] font-semibold' : 'text-red-600 font-semibold'}>
                  {product.stock > 0 ? `Stock ${product.stock}` : 'Out of Stock'}
                </span>
              </div>

              {/* SECTION 03: Price & Discount */}
              <div className="mt-3.5 flex flex-wrap items-baseline gap-2.5 tabular-nums">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#FD5D02]">
                  {formatTaka(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm sm:text-base text-[#786B60] line-through">
                    {formatTaka(product.originalPrice)}
                  </span>
                )}
                {product.discountPercent > 0 && (
                  <span className="text-sm sm:text-base font-bold text-[#E94D00]">
                    ({product.discountPercent}% OFF)
                  </span>
                )}
              </div>

              {/* SECTION 04: Product Variants */}
              {product.variants.length > 0 && (
                <div className="mt-5 space-y-3.5 pt-4 border-t border-[#EEDBCD]">
                  {product.variants.map((group) => (
                    <div key={group.name}>
                      <span className="block text-xs font-bold text-[#30261F] mb-2">
                        {group.name}:{' '}
                        <span className="font-semibold text-[#FD5D02]">
                          {selectedVariants[group.name]}
                        </span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {group.options.map((option) => {
                          const isSelected = selectedVariants[group.name] === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({ ...prev, [group.name]: option }))
                              }
                              className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#FD5D02] bg-[#FCEBDD] text-[#E94D00]'
                                  : 'border-[#EEDBCD] bg-white text-[#30261F] hover:border-[#FD5D02]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SECTION 05: Quantity Selector (Matches Ref 03/04) */}
              <div className="mt-5 pt-4 border-t border-[#EEDBCD] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-[#30261F]">Quantity</span>
                  <div className="inline-flex items-center rounded-xl border border-[#EEDBCD] bg-[#FFF7EF] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q - 1, product.stock))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 flex items-center justify-center text-[#30261F] disabled:opacity-35 hover:bg-[#FCEBDD] transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span
                      data-testid="pdp-quantity"
                      className="w-11 text-center text-sm font-bold text-[#30261F] tabular-nums"
                    >
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => clampQuantity(q + 1, product.stock))}
                      disabled={quantity >= product.stock}
                      aria-label="Increase quantity"
                      className="w-10 h-10 flex items-center justify-center text-[#FD5D02] disabled:opacity-35 hover:bg-[#FCEBDD] transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-[#786B60] tabular-nums">
                  Total:{' '}
                  <strong className="text-base text-[#30261F]">
                    {formatTaka(product.price * quantity)}
                  </strong>
                </div>
              </div>

              {/* SECTION 06 (Desktop): Purchase Actions */}
              <div className="hidden lg:grid grid-cols-12 gap-3 mt-5 pt-4 border-t border-[#EEDBCD]">
                <button
                  type="button"
                  onClick={openChat}
                  className="col-span-2 py-3 rounded-xl border border-[#EEDBCD] bg-[#FFF7EF] hover:border-[#FD5D02] text-[#30261F] flex flex-col items-center justify-center text-xs font-semibold gap-0.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#FD5D02]" />
                  Chat
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={product.stock <= 0}
                  className="col-span-5 py-3 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className="col-span-5 py-3 px-4 rounded-xl bg-[#FD5D02] hover:bg-[#E94D00] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </section>

            {/* SECTION 07: Delivery, Return & Payment Information (Matches Ref 04) */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-5 space-y-2.5 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#30261F]">
                <RotateCcw className="w-4 h-4 text-[#786B60] shrink-0" />
                <span>
                  <strong>Return :</strong> {STORE_POLICIES.returnPolicy}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#30261F]">
                <RefreshCw className="w-4 h-4 text-[#786B60] shrink-0" />
                <span>
                  <strong>Exchange :</strong> {STORE_POLICIES.exchangePolicy}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#30261F]">
                <Truck className="w-4 h-4 text-[#786B60] shrink-0" />
                <span>
                  <strong>Delivery :</strong> {STORE_POLICIES.deliveryInfo}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#30261F]">
                <Banknote className="w-4 h-4 text-[#786B60] shrink-0" />
                <span>
                  <strong>Payment :</strong> {STORE_POLICIES.paymentInfo}
                </span>
              </div>
            </section>

            {/* SECTION 08: Brand / Shop Information Card (Matches Ref 04) */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-3.5 sm:p-4 flex items-center justify-between gap-3 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
              <div className="flex items-center gap-3">
                <div className="w-[68px] h-[46px] rounded-xl overflow-hidden bg-[#FFF6EC] border border-[#EEDBCD] flex items-center justify-center shrink-0">
                  <ZarasMark className="w-full h-full rounded-none" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FD5D02]">
                    <Store className="w-3.5 h-3.5" />
                    <span>Official Store</span>
                  </div>
                  <p className="text-sm sm:text-base font-extrabold text-[#30261F]">
                    {STORE_SETTINGS.brandName}
                  </p>
                </div>
              </div>
              <Link
                to="/shop"
                className="px-4 py-1.5 rounded-full border border-[#FD5D02] text-[#FD5D02] hover:bg-[#FD5D02] hover:text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                Visit Store
              </Link>
            </section>

            {/* SECTION 09: Product Description Card with Floating See More Button (Matches Ref 04) */}
            <section className="relative pb-4">
              <div className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 pb-8 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
                <h2 className="text-base sm:text-lg font-extrabold text-[#30261F] mb-2.5">
                  Product Description
                </h2>

                <div
                  className={`relative text-sm text-[#30261F]/90 leading-relaxed space-y-3 ${
                    descriptionExpanded ? '' : 'max-h-36 overflow-hidden'
                  }`}
                >
                  <p>{product.description}</p>
                  {product.highlights.length > 0 && (
                    <div>
                      <p className="font-bold text-[#30261F] mb-1">Key Features:</p>
                      <ul className="list-disc pl-5 space-y-1 text-[#30261F]/85">
                        {product.highlights.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-[#786B60]">
                    <strong className="text-[#30261F]">Care Instructions:</strong>{' '}
                    {product.careInstructions}
                  </p>

                  {!descriptionExpanded && (
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none" />
                  )}
                </div>
              </div>

              <div className="flex justify-center -mt-4 relative z-10">
                <button
                  type="button"
                  onClick={() => setDescriptionExpanded((prev) => !prev)}
                  aria-expanded={descriptionExpanded}
                  className="px-7 py-2 rounded-full bg-[#FD5D02] hover:bg-[#E94D00] text-white text-xs sm:text-sm font-bold shadow-md transition-colors cursor-pointer"
                >
                  {descriptionExpanded ? 'See Less' : 'See More'}
                </button>
              </div>
            </section>

            {/* SECTION 10: Product Specifications */}
            {product.specifications.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
                <h2 className="text-base sm:text-lg font-extrabold text-[#30261F] mb-3">
                  Specifications
                </h2>
                <dl className="divide-y divide-[#EEDBCD]/70 text-xs sm:text-sm">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="py-2.5 grid grid-cols-3 gap-3">
                      <dt className="font-semibold text-[#786B60]">{spec.label}</dt>
                      <dd className="col-span-2 font-medium text-[#30261F]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* SECTION 11: Rating & Reviews Summary (Matches Ref 04) */}
            <section className="bg-white rounded-2xl border border-[#EEDBCD] p-4 sm:p-6 shadow-[0_2px_10px_rgba(48,38,31,0.03)]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 text-center sm:text-left sm:border-r sm:border-[#EEDBCD] sm:pr-4">
                  <h2 className="text-sm sm:text-base font-bold text-[#30261F]">
                    Rating &amp; Reviews
                  </h2>
                  <div className="mt-1 flex items-center justify-center sm:justify-start gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold text-[#30261F] tabular-nums">
                      {product.rating.toFixed(1)}
                    </span>
                    <Star className="w-8 h-8 text-[#FD5D02] fill-[#FD5D02]" />
                  </div>
                  <p className="mt-1 text-xs text-[#786B60]">Sample Buyer Rating Summary</p>
                </div>

                <div className="sm:col-span-7 space-y-1.5">
                  {([5, 4, 3, 2, 1] as const).map((starLevel) => {
                    const count = product.ratingBreakdown[starLevel];
                    const pct = totalBreakdownCount > 0 ? (count / totalBreakdownCount) * 100 : 0;
                    return (
                      <div key={starLevel} className="flex items-center gap-2.5 text-xs tabular-nums">
                        <span className="w-7 font-bold text-[#30261F] flex items-center gap-0.5 shrink-0">
                          {starLevel} <Star className="w-3 h-3 fill-[#30261F] text-[#30261F]" />
                        </span>
                        <div className="flex-1 h-2.5 rounded-full bg-[#FCEBDD] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#FD5D02]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-6 text-right font-semibold text-[#786B60]">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* SECTION 12: Customer Reviews List + Demo Submission Form */}
              <div className="mt-6 pt-5 border-t border-[#EEDBCD]">
                <h3 className="text-base font-extrabold text-[#30261F] mb-3">
                  Product Reviews ({reviews.length})
                </h3>

                {reviews.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#786B60] py-2">
                    No written sample reviews yet for this item. Add a frontend demo review below.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((rev) => (
                      <article
                        key={rev.id}
                        className="rounded-xl bg-[#FFF7EF] border border-[#EEDBCD] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold text-[#30261F]">
                            {rev.author}{' '}
                            {rev.isDemoUserSubmission && (
                              <span className="text-[11px] font-medium text-[#FD5D02]">
                                · Local Demo Review
                              </span>
                            )}
                          </span>
                          <span className="text-[11px] text-[#786B60]">{rev.date}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-3.5 h-3.5 ${
                                idx < rev.rating
                                  ? 'text-[#FD5D02] fill-[#FD5D02]'
                                  : 'text-[#EEDBCD]'
                              }`}
                            />
                          ))}
                        </div>
                        {rev.title && (
                          <p className="mt-1.5 text-xs sm:text-sm font-bold text-[#30261F]">
                            {rev.title}
                          </p>
                        )}
                        <p className="mt-1 text-xs sm:text-sm text-[#30261F]/85 leading-relaxed">
                          {rev.comment}
                        </p>
                        {rev.image && (
                          <div className="mt-2.5 w-16 h-16 rounded-lg overflow-hidden border border-[#EEDBCD]">
                            <SmartImage
                              src={rev.image}
                              alt="Customer review décor photo"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                )}

                {/* Honest Frontend Demo Review Form */}
                <form
                  onSubmit={handleSubmitReview}
                  className="mt-5 pt-4 border-t border-[#EEDBCD] space-y-3"
                >
                  <p className="text-xs font-bold text-[#30261F]">
                    Write a Demo Review (saved locally in browser)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={reviewAuthor}
                      onChange={(e) => setReviewAuthor(e.target.value)}
                      placeholder="Your name"
                      className="text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3 py-2 focus:outline-none focus:border-[#FD5D02]"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      aria-label="Review star rating"
                      className="text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3 py-2 focus:outline-none focus:border-[#FD5D02]"
                    >
                      <option value={5}>5 Stars — Excellent</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Good</option>
                      <option value={2}>2 Stars — Fair</option>
                      <option value={1}>1 Star — Needs Work</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share how this décor piece looks in your space..."
                    className="w-full text-xs sm:text-sm bg-[#FFF7EF] border border-[#EEDBCD] rounded-xl px-3 py-2 focus:outline-none focus:border-[#FD5D02]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-[#30261F] hover:bg-[#FD5D02] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Submit Demo Review
                  </button>
                </form>
              </div>
            </section>
          </div>
        </div>

        {/* REFERENCE IMAGE 05: Similar & Recommended For You */}
        <section
          ref={similarRef}
          aria-labelledby="similar-heading"
          className="mt-8 px-3.5 sm:px-0"
        >
          <h2
            id="similar-heading"
            className="text-lg sm:text-2xl font-extrabold text-[#30261F] mb-3.5"
          >
            Similar &amp; Recommended For You
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </main>

      {/* MOBILE FIXED BOTTOM PURCHASE BAR (Matches Reference Images 03, 04 & 05) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#EEDBCD] px-2.5 py-2 shadow-[0_-4px_20px_rgba(48,38,31,0.08)]">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <Link
            to="/cart"
            className="relative flex flex-col items-center justify-center px-2.5 py-1 text-[#FD5D02] shrink-0"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartSummary.totalItems > 0 && (
              <span className="absolute top-0 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FD5D02] text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                {cartSummary.totalItems}
              </span>
            )}
            <span className="text-[10px] font-semibold text-[#30261F] mt-0.5">Cart</span>
          </Link>

          <span aria-hidden="true" className="h-7 w-px bg-[#EEDBCD]" />

          <button
            type="button"
            onClick={openChat}
            className="flex flex-col items-center justify-center px-2 py-1 text-[#FD5D02] shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-[10px] font-semibold text-[#30261F] mt-0.5">Chat</span>
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:opacity-50 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 shrink-0" />
            Buy Now
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#FD5D02] hover:bg-[#E94D00] disabled:opacity-50 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Lightbox Image Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product image viewer"
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-2xl w-full aspect-square rounded-2xl overflow-hidden bg-white">
            <SmartImage
              src={product.images[activeImageIndex] ?? product.mainImage}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
