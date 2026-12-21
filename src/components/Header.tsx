import React, { useState } from 'react';
import { Globe, Heart, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    theme,
    toggleTheme,
    lang,
    isRtl,
    toggleLang,
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = UI_COPY[lang];

  const navItems = [
    { label: t.nav.constellation, href: '#constellation' },
    { label: t.nav.collection, href: '#collection' },
    { label: t.nav.sommelier, href: '#sommelier' },
    { label: t.nav.house, href: '#house' },
    { label: t.nav.contact, href: '#contact' }
  ];

  return (
    <header className="sticky top-0 z-40 pt-safe backdrop-blur-xl bg-linen/85 dark:bg-cedar/85 border-b hairline-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-sage dark:focus-visible:ring-amberbrass rounded-full shrink-0"
          aria-label={t.brandFull}
        >
          <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-espresso dark:bg-pine border border-espresso/15 dark:border-amberbrass/30 flex items-center justify-center p-1.5 shadow-sm shrink-0">
            <img
              src={BRAND.assets.logoGold}
              alt={t.brandFull}
              className="w-full h-full object-contain"
            />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl tracking-[0.14em] font-semibold text-espresso dark:text-parchment">
              {t.brandName}
            </span>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.22em] text-umber dark:text-lichen">
              {t.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium text-umber dark:text-lichen hover:text-espresso dark:hover:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/5 transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Toggle: compact 44x44 on <sm, full EN | العربية pill on sm+ */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.languageToggleAria}
            title={t.nav.languageToggleAria}
            className="min-w-[44px] h-11 px-2.5 sm:px-3.5 rounded-full border hairline-border bg-alabaster/90 dark:bg-pine/90 flex items-center justify-center gap-1.5 text-xs font-medium text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="hidden sm:block w-3.5 h-3.5 text-sage dark:text-amberbrass shrink-0" />
            <span className="sm:hidden font-semibold text-sm leading-none">
              {lang === 'en' ? 'ع' : 'EN'}
            </span>
            <span
              className={`hidden sm:inline ${
                lang === 'en' ? 'font-semibold text-espresso dark:text-parchment' : 'opacity-60'
              }`}
            >
              EN
            </span>
            <span className="hidden sm:inline opacity-35">|</span>
            <span
              className={`hidden sm:inline ${
                lang === 'ar' ? 'font-semibold text-espresso dark:text-parchment' : 'opacity-70'
              }`}
            >
              العربية
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark Cedar theme' : 'Switch to light Linen theme'}
            title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            className="h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 flex items-center justify-center text-espresso dark:text-amberbrass hover:border-sage dark:hover:border-amberbrass/60 transition-colors shrink-0"
          >
            {theme === 'light' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
          </button>

          {/* Wishlist in header on sm+, moved inside mobile drawer on <sm for 360px fit */}
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`${t.wishlist.title} (${wishlist.length})`}
            className="hidden sm:flex relative h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 items-center justify-center text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass/60 transition-colors shrink-0"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -end-1 min-w-[20px] h-5 px-1 rounded-full bg-terracotta dark:bg-amberbrass text-alabaster dark:text-cedar text-[10px] font-mono font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`${t.cart.bagTitle} (${cartCount})`}
            className="relative h-11 px-3 sm:px-4 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar font-medium text-xs uppercase tracking-[0.16em] flex items-center gap-1.5 sm:gap-2 hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors shadow-sm shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">{t.nav.bag}</span>
            <span className="font-mono text-[11px] bg-alabaster/20 dark:bg-cedar/20 px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 flex items-center justify-center text-espresso dark:text-parchment shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t hairline-border bg-alabaster/95 dark:bg-pine/95 backdrop-blur-xl px-4 py-4 animate-soft-reveal">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-2xl text-sm uppercase tracking-[0.18em] text-espresso dark:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/5 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-umber dark:text-lichen">
                  {isRtl ? '←' : '→'}
                </span>
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setWishlistOpen(true);
              }}
              className="sm:hidden mt-1 min-h-[48px] px-4 py-2.5 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm font-medium text-espresso dark:text-parchment flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="w-4 h-4 text-terracotta dark:text-amberbrass" />
                <span>{t.wishlist.title}</span>
              </span>
              <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-sage/15 dark:bg-amberbrass/20 text-sage dark:text-amberbrass">
                {wishlist.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                toggleLang();
                setMobileMenuOpen(false);
              }}
              className="mt-1.5 min-h-[48px] px-4 py-2.5 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm font-medium text-espresso dark:text-parchment flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <Globe className="w-4 h-4 text-sage dark:text-amberbrass" />
                <span>{lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}</span>
              </span>
              <span className="font-mono text-xs text-sage dark:text-amberbrass">
                {lang === 'en' ? 'EN | العربية' : 'العربية | EN'}
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
