import React from 'react';
import { BRAND, PRODUCTS } from '../data/catalog';
import { formatVolume, localizeProduct, UI_COPY } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { openProductModal, lang } = useStore();
  const t = UI_COPY[lang];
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
                  alt={t.brandFull}
                  className="w-full h-full object-contain"
                />
              </span>
              <div>
                <p className="font-serif text-xl tracking-[0.14em] font-semibold text-espresso dark:text-parchment">
                  {t.brandFull}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                  {t.brandOrigin}
                </p>
              </div>
            </div>

            <p className="font-serif italic text-lg text-espresso/90 dark:text-parchment/90">
              “{lang === 'ar' ? BRAND.taglineAr : BRAND.tagline}”
            </p>
            <p className="font-serif text-base text-terracotta dark:text-amberbrass">
              {lang === 'ar' ? BRAND.tagline : BRAND.taglineAr}
            </p>
            <p className="text-xs text-umber dark:text-lichen leading-relaxed max-w-sm">
              {t.shippingNote}
            </p>
          </div>

          {/* Shop Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              {t.footer.chapters}
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              {extraits.map((item) => {
                const loc = localizeProduct(item, lang);
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => openProductModal(item)}
                      className="hover:text-espresso dark:hover:text-parchment transition-colors py-1"
                    >
                      {loc.displayName} ({formatVolume(item.volume, lang)})
                    </button>
                  </li>
                );
              })}
              <li>
                <a
                  href="#collection"
                  className="hover:text-espresso dark:hover:text-parchment transition-colors inline-block py-1"
                >
                  {t.footer.allOverSprays}
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              {t.footer.sensoryLab}
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              <li>
                <a href="#constellation" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.nav.constellation}
                </a>
              </li>
              <li>
                <a href="#sommelier" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.nav.sommelier}
                </a>
              </li>
              <li>
                <a href="#house" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.nav.house}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Care Column */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              {t.footer.clientCare}
            </p>
            <ul className="space-y-2 text-sm text-umber dark:text-lichen">
              <li>
                <a href="#terms" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.footer.shippingDelivery}
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-espresso dark:hover:text-parchment inline-block py-1">
                  {t.footer.termsConditions}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.contact.emailPrimary}`}
                  dir="ltr"
                  className="hover:text-espresso dark:hover:text-parchment break-all inline-block py-1"
                >
                  {BRAND.contact.emailPrimary}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-umber dark:text-lichen font-mono">
          <p>{t.copyright}</p>
          <p>{t.footer.versionBadge}</p>
        </div>
      </div>
    </footer>
  );
};
