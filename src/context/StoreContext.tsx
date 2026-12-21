import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { formatVolume, localizeProduct, UI_COPY, type Language } from '../data/i18n';
import type { CartItem, Product, ThemeMode } from '../types/catalog';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productId: number, qty?: number) => void;
  updateCartQty: (productId: number, qty: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  wishlist: number[];
  toggleWishlist: (productId: number) => void;
  isWishlisted: (productId: number) => boolean;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  activeProduct: Product | null;
  openProductModal: (productOrSlug: Product | string) => void;
  closeProductModal: () => void;
  toasts: ToastMessage[];
  pushToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const THEME_KEY = 'agar-v3-theme';
const LANG_KEY = 'agar-v3-lang';
const CART_KEY = 'agar-v3-cart';
const WISHLIST_KEY = 'agar-v3-wishlist';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLangState] = useState<Language>(getInitialLang);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as number[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'آغار للعطور — مختبر الحواس النباتي · دبي إكستريت دو بارفان'
        : 'AGAR PERFUMES — Botanical Sensory Lab · Dubai Extrait de Parfum';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));

  const pushToast = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToCart = (productId: number, qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    const loc = localizeProduct(product, lang);
    pushToast(UI_COPY[lang].toasts.addedToBag(loc.displayName, formatVolume(product.volume, lang)));
  };

  const updateCartQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: qty } : item))
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const locName = product ? localizeProduct(product, lang).displayName : '';
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) pushToast(UI_COPY[lang].toasts.removedWishlist(locName));
        return prev.filter((id) => id !== productId);
      }
      if (product) pushToast(UI_COPY[lang].toasts.savedWishlist(locName));
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: number) => wishlist.includes(productId);

  const openProductModal = (productOrSlug: Product | string) => {
    if (typeof productOrSlug === 'string') {
      const found = PRODUCTS.find((p) => p.slug === productOrSlug);
      if (found) setActiveProduct(found);
    } else {
      setActiveProduct(productOrSlug);
    }
  };

  const closeProductModal = () => setActiveProduct(null);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (prod ? prod.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const value: StoreContextValue = {
    theme,
    toggleTheme,
    lang,
    isRtl: lang === 'ar',
    setLang,
    toggleLang,
    cart,
    cartCount,
    cartSubtotal,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    isWishlisted,
    isCartOpen,
    setCartOpen,
    isWishlistOpen,
    setWishlistOpen,
    activeProduct,
    openProductModal,
    closeProductModal,
    toasts,
    pushToast
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
