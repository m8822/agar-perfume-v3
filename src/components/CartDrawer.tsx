import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    clearCart,
    openProductModal
  } = useStore();

  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    city: 'Dubai',
    country: 'United Arab Emirates',
    address: ''
  });
  const [orderRef, setOrderRef] = useState('');

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setCartOpen]);

  if (!isCartOpen) return null;

  const closeDrawer = () => {
    setCartOpen(false);
    if (step === 'confirmed') setStep('bag');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `AGAR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    clearCart();
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso/55 dark:bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={closeDrawer}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-[100dvh] bg-alabaster dark:bg-pine border-l hairline-border shadow-2xl flex flex-col animate-soft-reveal"
      >
        {/* Header */}
        <div className="px-5 py-4 pt-safe border-b hairline-border flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="h-10 w-10 rounded-full border hairline-border flex items-center justify-center text-espresso dark:text-parchment"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div>
              <h2 className="font-serif text-2xl font-medium text-espresso dark:text-parchment leading-none">
                {step === 'bag'
                  ? 'Shopping Bag'
                  : step === 'checkout'
                    ? 'Express Checkout'
                    : 'Order Confirmed'}
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen mt-1">
                {step === 'confirmed'
                  ? `Reference: ${orderRef}`
                  : `${cartCount} item${cartCount === 1 ? '' : 's'} · Complimentary UAE Delivery`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="h-11 w-11 rounded-full border hairline-border bg-linen dark:bg-cedar flex items-center justify-center text-espresso dark:text-parchment"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {step === 'confirmed' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-sage/15 dark:bg-amberbrass/15 text-sage dark:text-amberbrass mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl text-espresso dark:text-parchment">
                Thank you, {customer.name || 'Guest'}.
              </h3>
              <p className="text-sm text-umber dark:text-lichen leading-relaxed">
                Your simulated AGAR Perfumes reservation{' '}
                <strong className="font-mono text-espresso dark:text-parchment">{orderRef}</strong>{' '}
                has been recorded for delivery to {customer.city}, {customer.country}.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="min-h-[46px] px-7 py-2.5 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-semibold"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="rounded-2xl bg-linen dark:bg-cedar border hairline-border p-4 text-xs text-umber dark:text-lichen flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-sage dark:text-amberbrass shrink-0" />
                <span>Complimentary UAE delivery (3 business days) · GCC 5–7 business days.</span>
              </div>

              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                  Full Name*
                </span>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  placeholder="Recipient name"
                  className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                  Email*
                </span>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                    City*
                  </span>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                    Country*
                  </span>
                  <select
                    value={customer.country}
                    onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                    className="w-full min-h-[46px] px-3 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                  >
                    <option>United Arab Emirates</option>
                    <option>Saudi Arabia</option>
                    <option>Qatar</option>
                    <option>Kuwait</option>
                    <option>Bahrain</option>
                    <option>Oman</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                  Delivery Address*
                </span>
                <textarea
                  rows={2}
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="Building, street, apartment / villa"
                  className="w-full p-3.5 rounded-2xl border hairline-border bg-linen dark:bg-cedar text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                />
              </label>
            </form>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-linen dark:bg-cedar border hairline-border mx-auto flex items-center justify-center text-umber dark:text-lichen">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-2xl text-espresso dark:text-parchment">
                Your apothecary bag is empty.
              </p>
              <p className="text-xs sm:text-sm text-umber dark:text-lichen max-w-xs mx-auto">
                Explore the Scent Constellation or take the Perfume Sommelier consultation to find
                your signature.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="min-h-[44px] px-6 py-2 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-medium"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={item.productId}
                  className="rounded-2xl border hairline-border bg-linen dark:bg-cedar p-3.5 flex gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      openProductModal(product);
                    }}
                    className="w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-limestone dark:bg-moss"
                  >
                    <img
                      src={product.primaryImage}
                      alt={product.displayName}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-lg font-medium text-espresso dark:text-parchment leading-tight">
                          {product.displayName}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-umber dark:text-lichen mt-0.5">
                          {product.volume} · {product.productType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.displayName}`}
                        className="h-9 w-9 rounded-full flex items-center justify-center text-umber dark:text-lichen hover:text-terracotta dark:hover:text-amberbrass"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-2">
                      <div className="inline-flex items-center rounded-full border hairline-border bg-alabaster dark:bg-pine">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="h-9 w-9 flex items-center justify-center text-espresso dark:text-parchment"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs font-semibold text-espresso dark:text-parchment">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="h-9 w-9 flex items-center justify-center text-espresso dark:text-parchment"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-semibold text-espresso dark:text-parchment">
                        AED {product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && step !== 'confirmed' && (
          <div className="p-5 pb-safe border-t hairline-border bg-alabaster dark:bg-pine space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs text-umber dark:text-lichen">
              <span>UAE Delivery</span>
              <span className="font-mono text-sage dark:text-sage-glow uppercase">Complimentary</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-espresso dark:text-parchment">Subtotal</span>
              <span className="font-mono text-xl font-semibold text-espresso dark:text-parchment">
                AED {cartSubtotal}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full min-h-[48px] rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.2em] font-semibold hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full min-h-[48px] rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.2em] font-semibold hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors"
              >
                Confirm Reservation · AED {cartSubtotal}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    openProductModal
  } = useStore();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWishlistOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isWishlistOpen, setWishlistOpen]);

  if (!isWishlistOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso/55 dark:bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Fragrances"
      onClick={() => setWishlistOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-[100dvh] bg-alabaster dark:bg-pine border-l hairline-border shadow-2xl flex flex-col animate-soft-reveal"
      >
        <div className="px-5 py-4 pt-safe border-b hairline-border flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-espresso dark:text-parchment leading-none">
              Saved Fragrances
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen mt-1">
              {savedProducts.length} saved specimen{savedProducts.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="h-11 w-11 rounded-full border hairline-border bg-linen dark:bg-cedar flex items-center justify-center text-espresso dark:text-parchment"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5 pb-safe">
          {savedProducts.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-linen dark:bg-cedar border hairline-border mx-auto flex items-center justify-center text-umber dark:text-lichen">
                <Heart className="w-6 h-6" />
              </div>
              <p className="font-serif text-2xl text-espresso dark:text-parchment">
                No saved fragrances yet.
              </p>
              <p className="text-xs text-umber dark:text-lichen">
                Tap the heart on any AGAR formulation to curate your personal scent wardrobe.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border hairline-border bg-linen dark:bg-cedar p-3.5 flex gap-3.5 items-center"
              >
                <button
                  type="button"
                  onClick={() => {
                    setWishlistOpen(false);
                    openProductModal(product);
                  }}
                  className="w-16 h-20 rounded-xl overflow-hidden shrink-0"
                >
                  <img
                    src={product.primaryImage}
                    alt={product.displayName}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg font-medium text-espresso dark:text-parchment truncate">
                    {product.displayName}
                  </p>
                  <p className="font-mono text-[11px] text-umber dark:text-lichen">
                    {product.volume} · {product.currency} {product.price}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      className="min-h-[36px] px-3.5 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-[11px] uppercase tracking-[0.14em] font-medium"
                    >
                      + Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="min-h-[36px] px-3 rounded-full border hairline-border text-[11px] text-umber dark:text-lichen hover:text-terracotta"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const ToastStack: React.FC = () => {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm pointer-events-none pb-safe"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="px-4 py-3 rounded-full bg-espresso dark:bg-parchment text-alabaster dark:text-cedar text-xs font-mono tracking-wide text-center shadow-xl animate-soft-reveal"
        >
          {toast.text}
        </div>
      ))}
    </div>
  );
};
