import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  X
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { formatPrice, formatVolume, localizeProduct, UI_COPY } from '../data/i18n';
import { useStore } from '../context/StoreContext';
import { EvaporationCurve } from './EvaporationCurve';

export const ProductSensoryModal: React.FC = () => {
  const {
    activeProduct,
    closeProductModal,
    openProductModal,
    addToCart,
    toggleWishlist,
    isWishlisted,
    lang
  } = useStore();

  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setImgIndex(0);
    setQty(1);
  }, [activeProduct?.id]);

  useEffect(() => {
    if (!activeProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProductModal();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProduct, closeProductModal]);

  if (!activeProduct) return null;

  const t = UI_COPY[lang];
  const loc = localizeProduct(activeProduct, lang);

  const companion = activeProduct.companionSlug
    ? PRODUCTS.find((p) => p.slug === activeProduct.companionSlug) ?? null
    : null;

  const wishlisted = isWishlisted(activeProduct.id);
  const images = activeProduct.images;

  const nextImage = () => setImgIndex((i) => (i + 1) % images.length);
  const prevImage = () => setImgIndex((i) => (i - 1 + images.length) % images.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      if (dx < 0) nextImage();
      else prevImage();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-espresso/60 dark:bg-black/75 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sensory-modal-title"
      onClick={closeProductModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-5xl max-h-[92dvh] rounded-t-[30px] sm:rounded-[32px] bg-alabaster dark:bg-pine border hairline-border shadow-2xl overflow-hidden flex flex-col animate-soft-reveal"
      >
        {/* Top Modal Bar */}
        <div className="px-5 sm:px-7 py-4 border-b hairline-border flex items-center justify-between gap-3 shrink-0 bg-alabaster/95 dark:bg-pine/95">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-1 rounded-full bg-sage/12 dark:bg-amberbrass/15 font-mono text-[10px] uppercase tracking-[0.18em] text-sage dark:text-amberbrass shrink-0">
              {t.modal.sensorySheet} · {t.hero.chShort} {activeProduct.chapter}
            </span>
            <span className="font-mono text-[11px] text-umber dark:text-lichen truncate" dir="ltr">
              SKU: {activeProduct.sku}
            </span>
          </div>

          <button
            type="button"
            onClick={closeProductModal}
            aria-label="Close sensory sheet"
            className="h-11 w-11 rounded-full border hairline-border bg-linen dark:bg-cedar flex items-center justify-center text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7 pb-safe">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Gallery Column */}
            <div className="lg:col-span-5 space-y-3">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                dir="ltr"
                className="relative aspect-[4/4.4] rounded-[24px] overflow-hidden bg-limestone dark:bg-moss border hairline-border"
              >
                <img
                  key={images[imgIndex]}
                  src={images[imgIndex]}
                  alt={`${loc.displayName} ${imgIndex + 1}`}
                  className="w-full h-full object-cover animate-soft-reveal"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-alabaster/85 dark:bg-cedar/85 backdrop-blur-md flex items-center justify-center text-espresso dark:text-parchment shadow-sm"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-alabaster/85 dark:bg-cedar/85 backdrop-blur-md flex items-center justify-center text-espresso dark:text-parchment shadow-sm"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-cedar/75 text-parchment font-mono text-[10px]">
                  {imgIndex + 1} / {images.length}
                </span>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setImgIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                      idx === imgIndex
                        ? 'border-sage dark:border-amberbrass scale-[1.02]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Dossier Column */}
            <div className="lg:col-span-7 space-y-5">
              {/* Title & Price */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta dark:text-amberbrass">
                    {loc.productType} · {loc.audience}
                  </p>
                  <h2
                    id="sensory-modal-title"
                    className="font-serif text-3xl sm:text-4xl font-medium text-espresso dark:text-parchment mt-0.5"
                  >
                    {loc.displayName}
                  </h2>
                  <p className="font-serif italic text-base text-umber dark:text-lichen mt-0.5">
                    “{loc.tagline}”
                  </p>
                </div>

                <div className="text-end">
                  <p className="font-mono text-2xl font-semibold text-espresso dark:text-parchment">
                    {formatPrice(activeProduct.price, lang)}
                  </p>
                  <p className="font-mono text-[11px] text-sage dark:text-sage-glow inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    {t.modal.inStock} · {formatVolume(activeProduct.volume, lang)}
                  </p>
                </div>
              </div>

              {/* 60ml / 100ml Format Switcher */}
              {companion && (
                <div className="rounded-2xl border hairline-border bg-linen dark:bg-cedar p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen mb-2">
                    {t.modal.selectFormat}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[activeProduct, companion]
                      .sort((a) => (a.volume === '60ml' ? -1 : 1))
                      .map((variant) => {
                        const selected = variant.id === activeProduct.id;
                        const locVar = localizeProduct(variant, lang);
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => openProductModal(variant)}
                            className={`min-h-[48px] px-3.5 py-2 rounded-xl border text-start transition-all ${
                              selected
                                ? 'bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar border-transparent shadow-sm'
                                : 'bg-alabaster dark:bg-pine text-espresso dark:text-parchment hairline-border hover:border-sage dark:hover:border-amberbrass'
                            }`}
                          >
                            <span className="block text-xs font-semibold">
                              {formatVolume(variant.volume, lang)} · {locVar.productType}
                            </span>
                            <span className="block font-mono text-[11px] opacity-85">
                              {formatPrice(variant.price, lang)}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              )}

              {/* Story */}
              <p className="text-sm sm:text-[15px] leading-relaxed text-umber dark:text-lichen">
                {loc.description}
              </p>

              {/* Interactive 0-12h Evaporation Curve */}
              <EvaporationCurve product={activeProduct} />

              {/* Olfactory Pyramid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border hairline-border bg-linen/70 dark:bg-cedar/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta dark:text-amberbrass mb-1.5">
                    {t.modal.topNotes}
                  </p>
                  <p className="text-xs sm:text-sm text-espresso dark:text-parchment leading-relaxed">
                    {loc.notes.top.join('، ')}
                  </p>
                </div>
                <div className="rounded-2xl border hairline-border bg-linen/70 dark:bg-cedar/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage dark:text-sage-glow mb-1.5">
                    {t.modal.heartNotes}
                  </p>
                  <p className="text-xs sm:text-sm text-espresso dark:text-parchment leading-relaxed">
                    {loc.notes.heart.join('، ')}
                  </p>
                </div>
                <div className="rounded-2xl border hairline-border bg-linen/70 dark:bg-cedar/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen mb-1.5">
                    {t.modal.baseNotes}
                  </p>
                  <p className="text-xs sm:text-sm text-espresso dark:text-parchment leading-relaxed">
                    {loc.notes.base.join('، ')}
                  </p>
                </div>
              </div>

              {/* Quantity & Add to Bag Bar */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border hairline-border bg-linen dark:bg-cedar p-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="h-10 w-10 rounded-full flex items-center justify-center text-espresso dark:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/10"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center font-mono text-sm font-semibold text-espresso dark:text-parchment">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="h-10 w-10 rounded-full flex items-center justify-center text-espresso dark:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/10"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(activeProduct.id, qty);
                    closeProductModal();
                  }}
                  className="flex-1 min-w-[200px] min-h-[48px] px-6 py-3 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center justify-center gap-2 hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {t.modal.addToBag} · {formatPrice(activeProduct.price * qty, lang)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.id)}
                  aria-label={t.wishlist.title}
                  className={`h-12 w-12 rounded-full border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'bg-terracotta text-alabaster border-terracotta dark:bg-amberbrass dark:text-cedar dark:border-amberbrass'
                      : 'hairline-border bg-linen dark:bg-cedar text-espresso dark:text-parchment'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Shipping Info */}
              <div className="rounded-2xl bg-linen/60 dark:bg-cedar/60 border hairline-border p-3.5 flex items-start gap-3 text-xs text-umber dark:text-lichen">
                <Truck className="w-4 h-4 text-sage dark:text-amberbrass shrink-0 mt-0.5" />
                <p>{t.shippingNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
