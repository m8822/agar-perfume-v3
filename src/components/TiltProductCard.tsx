import React, { useRef, useState } from 'react';
import { ArrowUpRight, Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, formatVolume, localizeProduct, UI_COPY } from '../data/i18n';
import type { Product } from '../types/catalog';

interface TiltProductCardProps {
  product: Product;
}

export const TiltProductCard: React.FC<TiltProductCardProps> = ({ product }) => {
  const { openProductModal, addToCart, toggleWishlist, isWishlisted, theme, lang } = useStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const t = UI_COPY[lang];
  const loc = localizeProduct(product, lang);
  const wishlisted = isWishlisted(product.id);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 9;
    setTilt({ rx, ry, gx: px * 100, gy: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const auraColor = theme === 'dark' ? product.auraDark : product.auraLight;

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: tilt.active
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-3px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: tilt.active
          ? 'transform 80ms ease-out'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
      }}
      className="group relative rounded-[28px] border hairline-border bg-alabaster dark:bg-pine overflow-hidden flex flex-col shadow-glass hover:shadow-botanical dark:hover:shadow-botanical-dark will-change-transform"
    >
      {/* Dynamic Ambient Scent Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, ${auraColor}, transparent 70%)`
        }}
      />

      {/* Image Frame */}
      <div className="relative aspect-[4/4.3] overflow-hidden bg-limestone dark:bg-moss">
        <button
          type="button"
          onClick={() => openProductModal(product)}
          className="block w-full h-full focus:outline-none"
          aria-label={loc.displayName}
        >
          <img
            src={product.primaryImage}
            alt={`${loc.displayName} ${formatVolume(product.volume, lang)}`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
          />
        </button>

        {/* Top Start Format Pill */}
        <div className="absolute top-3.5 start-3.5 flex items-center gap-1.5">
          <span className="px-3 py-1 rounded-full backdrop-blur-md bg-alabaster/90 dark:bg-cedar/85 border border-espresso/10 dark:border-parchment/15 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso dark:text-parchment">
            {formatVolume(product.volume, lang)}
          </span>
          <span className="px-2.5 py-1 rounded-full backdrop-blur-md bg-espresso/70 dark:bg-pine/85 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster">
            {loc.audience}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={loc.displayName}
          className={`absolute top-3 end-3 h-11 w-11 rounded-full backdrop-blur-md flex items-center justify-center transition-colors border ${
            wishlisted
              ? 'bg-terracotta text-alabaster border-terracotta dark:bg-amberbrass dark:text-cedar dark:border-amberbrass'
              : 'bg-alabaster/85 dark:bg-cedar/80 text-espresso dark:text-parchment border-espresso/10 dark:border-parchment/15 hover:border-terracotta dark:hover:border-amberbrass'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Bottom Longevity Tag */}
        <div className="absolute bottom-3 start-3.5 end-3.5 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full backdrop-blur-md bg-cedar/70 text-parchment font-mono text-[10px] tracking-[0.12em] truncate">
            {loc.productType}
          </span>
          <span className="px-2.5 py-1 rounded-full backdrop-blur-md bg-cedar/70 text-parchment font-mono text-[10px] shrink-0">
            {loc.evaporation.longevityLabel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage dark:text-amberbrass">
              {t.hero.chShort} {product.chapter} · {loc.olfactoryFamily}
            </p>
            <button
              type="button"
              onClick={() => openProductModal(product)}
              className="text-start font-serif text-2xl font-medium text-espresso dark:text-parchment hover:text-sage dark:hover:text-amberbrass transition-colors mt-0.5 leading-snug"
            >
              {loc.displayName}
            </button>
          </div>
          <p className="font-mono text-sm font-semibold text-espresso dark:text-parchment whitespace-nowrap pt-1">
            {formatPrice(product.price, lang)}
          </p>
        </div>

        <p className="mt-2 text-xs sm:text-sm text-umber dark:text-lichen leading-relaxed line-clamp-2">
          {loc.shortDescription}
        </p>

        {/* Key Botanical Notes */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {[...loc.notes.top.slice(0, 2), loc.notes.heart[0], loc.notes.base[0]].map((note) => (
            <span
              key={note}
              className="px-2.5 py-0.5 rounded-full bg-linen dark:bg-cedar border hairline-border text-[11px] text-umber dark:text-lichen"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openProductModal(product)}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-full border hairline-border bg-linen/70 dark:bg-cedar/70 text-xs uppercase tracking-[0.16em] font-medium text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass inline-flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>{t.collection.sensorySheet}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => addToCart(product.id)}
            aria-label={`${t.collection.bag} — ${loc.displayName}`}
            className="min-h-[44px] px-4 py-2 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-1.5 hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{t.collection.bag}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
