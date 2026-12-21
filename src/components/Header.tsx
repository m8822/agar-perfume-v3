import React, { useState } from 'react';
import { Heart, Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Constellation', href: '#constellation' },
  { label: 'Collection', href: '#collection' },
  { label: 'Sommelier', href: '#sommelier' },
  { label: 'The House', href: '#house' },
  { label: 'Contact', href: '#contact' }
];

export const Header: React.FC = () => {
  const { theme, toggleTheme, cartCount, wishlist, setCartOpen, setWishlistOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 pt-safe backdrop-blur-xl bg-linen/85 dark:bg-cedar/85 border-b hairline-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-3 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-sage dark:focus-visible:ring-amberbrass rounded-full pr-2"
          aria-label="AGAR Perfumes Home"
        >
          <span className="h-10 w-10 rounded-full bg-espresso dark:bg-pine border border-espresso/15 dark:border-amberbrass/30 flex items-center justify-center p-1.5 shadow-sm shrink-0">
            <img
              src={BRAND.assets.logoGold}
              alt="AGAR Perfumes"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg sm:text-xl tracking-[0.14em] font-semibold text-espresso dark:text-parchment">
              AGAR
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-umber dark:text-lichen">
              Sensory Lab · Dubai
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium text-umber dark:text-lichen hover:text-espresso dark:hover:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark Cedar theme' : 'Switch to light Linen theme'}
            title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            className="h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 flex items-center justify-center text-espresso dark:text-amberbrass hover:border-sage dark:hover:border-amberbrass/60 transition-colors"
          >
            {theme === 'light' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Saved fragrances (${wishlist.length})`}
            className="relative h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 flex items-center justify-center text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass/60 transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-terracotta dark:bg-amberbrass text-alabaster dark:text-cedar text-[10px] font-mono font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative h-11 px-3.5 sm:px-4 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar font-medium text-xs uppercase tracking-[0.16em] flex items-center gap-2 hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono text-[11px] bg-alabaster/20 dark:bg-cedar/20 px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden h-11 w-11 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 flex items-center justify-center text-espresso dark:text-parchment"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t hairline-border bg-alabaster/95 dark:bg-pine/95 backdrop-blur-xl px-4 py-4 animate-soft-reveal">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-4 py-2.5 rounded-2xl text-sm uppercase tracking-[0.18em] text-espresso dark:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/5 flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-umber dark:text-lichen">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
