import React from 'react';
import { BRAND, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { openProductModal } = useStore();
  const extraits = PRODUCTS.filter((p) => p.productType === 'Extrait de Parfum');

  return (
    <footer className="bg-linen dark:bg-cedar pt-14 pb-10 pb-safe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b hairline-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-full bg-espresso dark:bg-pine border border-espresso/15 dark:border-amberbrass/30 flex items-center justify-center p-1.5">
                <img
                  src={BRAND.assets.logoGold}
                  alt="AGAR Perfumes"
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-xl tracking-[0.14em] font-semibold text-espresso dark:text-parchment">
                  {BRAND.name}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                  {BRAND.origin}
                </p>
              </div>
            </div>

            <p className="font-serif italic text-lg text-espresso/90 dark:text-parchment/90">
              “{BRAND.tagline}”
            </p>
            <p dir="rtl" lang="ar" className="font-serif text-lg text-terracotta dark:text-amberbrass">
              {BRAND.taglineAr}
            </p>
            <p className="text-xs text-umber dark:text-lichen leading-relaxed max-w-sm">
              {BRAND.shippingNote}
            </p>
          </div>

          {/* Shop Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              Signature Chapters
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              {extraits.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => openProductModal(item)}
                    className="hover:text-espresso dark:hover:text-parchment transition-colors py-0.5"
                  >
                    {item.displayName} ({item.volume})
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#collection"
                  className="hover:text-espresso dark:hover:text-parchment transition-colors"
                >
                  All Over Sprays (100ml)
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              Sensory Lab
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              <li>
                <a href="#constellation" className="hover:text-espresso dark:hover:text-parchment">
                  Scent Constellation
                </a>
              </li>
              <li>
                <a href="#sommelier" className="hover:text-espresso dark:hover:text-parchment">
                  Perfume Sommelier
                </a>
              </li>
              <li>
                <a href="#house" className="hover:text-espresso dark:hover:text-parchment">
                  The House
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-espresso dark:hover:text-parchment">
                  Contact Concierge
                </a>
              </li>
            </ul>
          </div>

          {/* Care Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              Client Care
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              <li>
                <a href="#terms" className="hover:text-espresso dark:hover:text-parchment">
                  Shipping & Delivery
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-espresso dark:hover:text-parchment">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.contact.emailPrimary}`}
                  className="hover:text-espresso dark:hover:text-parchment break-all"
                >
                  {BRAND.contact.emailPrimary}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-umber dark:text-lichen font-mono">
          <p>{BRAND.copyright}</p>
          <p>V3 · Avant-Garde Botanical Sensory Lab</p>
        </div>
      </div>
    </footer>
  );
};
