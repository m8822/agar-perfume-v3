import React, { useState } from 'react';
import { ArrowRight, Compass, Sparkles, Wind } from 'lucide-react';
import { BRAND, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const HERO_EXTRAITS = PRODUCTS.filter((p) => p.productType === 'Extrait de Parfum');

export const HeroSection: React.FC = () => {
  const { openProductModal, addToCart } = useStore();
  const [selectedSlug, setSelectedSlug] = useState<string>(HERO_EXTRAITS[0].slug);

  const featured =
    HERO_EXTRAITS.find((p) => p.slug === selectedSlug) ?? HERO_EXTRAITS[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden botanical-grain border-b hairline-border"
    >
      {/* Ambient botanical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full blur-3xl opacity-40 dark:opacity-30 transition-colors duration-700"
        style={{ background: featured.auraLight }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Storytelling Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 text-[11px] font-mono uppercase tracking-[0.22em] text-sage dark:text-amberbrass">
              <span className="w-2 h-2 rounded-full bg-terracotta dark:bg-amberbrass animate-pulse" />
              <span>{BRAND.concentrationDescriptor}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] leading-[0.98] tracking-[-0.02em] font-medium text-espresso dark:text-parchment">
                Where every fragrance{' '}
                <span className="italic font-normal text-sage dark:text-amberbrass">
                  tells a story.
                </span>
              </h1>
              <p
                dir="rtl"
                lang="ar"
                className="font-serif text-xl sm:text-2xl text-terracotta dark:text-amberbrass/90 tracking-normal"
              >
                {BRAND.taglineAr}
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-umber dark:text-lichen max-w-xl">
                An avant-garde botanical sensory lab rooted in Dubai. Explore four distinct
                olfactory chapters—from luminous white florals to smoldering Hindi oud—crafted as
                long-wearing Extraits de Parfum and airy All Over Sprays.
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#constellation"
                className="min-h-[48px] px-6 py-3 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2.5 hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-all shadow-botanical"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Scent Constellation</span>
              </a>

              <a
                href="#sommelier"
                className="min-h-[48px] px-6 py-3 rounded-full border hairline-border bg-alabaster/80 dark:bg-pine/80 text-espresso dark:text-parchment text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center gap-2 hover:border-sage dark:hover:border-amberbrass transition-colors"
              >
                <Sparkles className="w-4 h-4 text-terracotta dark:text-amberbrass" />
                <span>Find Your Signature</span>
              </a>
            </div>

            {/* Apothecary Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t hairline-border max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-espresso dark:text-parchment">
                  04
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen mt-0.5">
                  Olfactory Chapters
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-espresso dark:text-parchment">
                  07
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen mt-0.5">
                  Formulations
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-espresso dark:text-parchment">
                  UAE
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen mt-0.5">
                  Complimentary Delivery
                </p>
              </div>
            </div>
          </div>

          {/* Right Organic Arch Sensory Specimen Stage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Organic Arch Card */}
              <div className="relative rounded-t-[160px] sm:rounded-t-[200px] rounded-b-[28px] overflow-hidden border hairline-border bg-alabaster dark:bg-pine shadow-botanical dark:shadow-botanical-dark">
                {/* Featured Bottle Photography */}
                <div className="relative aspect-[4/4.3] sm:aspect-[4/4.1] overflow-hidden bg-limestone dark:bg-moss">
                  <img
                    key={featured.slug}
                    src={featured.primaryImage}
                    alt={`${featured.displayName} ${featured.volume} ${featured.productType}`}
                    className="w-full h-full object-cover animate-soft-reveal"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent dark:from-cedar/85" />

                  {/* Specimen Top Badge */}
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-alabaster/85 dark:bg-cedar/80 border border-espresso/10 dark:border-parchment/15 font-mono text-[10px] uppercase tracking-[0.22em] text-espresso dark:text-parchment whitespace-nowrap">
                    Chapter {featured.chapter} · {featured.audience} · {featured.volume}
                  </div>

                  {/* Bottom Live Fragrance Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-alabaster">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-alabaster/80">
                          {featured.olfactoryFamily}
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight mt-0.5">
                          {featured.displayName}
                        </h2>
                        <p className="text-xs sm:text-sm text-alabaster/85 italic font-serif mt-0.5">
                          “{featured.tagline}”
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono text-sm sm:text-base font-semibold">
                          {featured.currency} {featured.price}
                        </p>
                        <p className="font-mono text-[10px] text-alabaster/75">
                          {featured.evaporation.longevityLabel}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openProductModal(featured)}
                        className="flex-1 min-h-[44px] px-4 py-2 rounded-full bg-alabaster text-espresso text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-1.5 hover:bg-linen transition-colors"
                      >
                        <span>Inspect Sensory Sheet</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(featured.id)}
                        className="min-h-[44px] px-4 py-2 rounded-full bg-sage/95 dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-medium hover:opacity-95 transition-opacity"
                      >
                        + Bag
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interactive Chapter Switcher Bar */}
                <div className="p-3 sm:p-4 bg-alabaster dark:bg-pine border-t hairline-border">
                  <div className="flex items-center justify-between gap-2 mb-2 px-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen flex items-center gap-1.5">
                      <Wind className="w-3 h-3 text-sage dark:text-amberbrass" />
                      Preview Chapter Aura
                    </span>
                    <span className="font-mono text-[10px] text-umber dark:text-lichen">
                      {featured.notes.top.slice(0, 2).join(' · ')}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {HERO_EXTRAITS.map((item) => {
                      const active = item.slug === featured.slug;
                      return (
                        <button
                          key={item.slug}
                          type="button"
                          onClick={() => setSelectedSlug(item.slug)}
                          className={`min-h-[44px] px-3 py-2 rounded-2xl text-left transition-all border ${
                            active
                              ? 'bg-sage text-alabaster border-sage dark:bg-amberbrass dark:text-cedar dark:border-amberbrass shadow-sm'
                              : 'bg-linen/70 dark:bg-cedar/60 text-espresso dark:text-parchment border-transparent hover:border-espresso/15 dark:hover:border-parchment/15'
                          }`}
                        >
                          <span className="block font-mono text-[9px] uppercase tracking-[0.18em] opacity-75">
                            CH. {item.chapter}
                          </span>
                          <span className="block text-xs font-medium truncate">
                            {item.displayName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
