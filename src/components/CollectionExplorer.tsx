import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS, STORY } from '../data/catalog';
import { TiltProductCard } from './TiltProductCard';

type CategoryTab = 'All' | 'Perfumes' | 'All Over Spray' | 'Women' | 'Men' | 'Unisex';
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'volume';

const CATEGORY_TABS: CategoryTab[] = [
  'All',
  'Perfumes',
  'All Over Spray',
  'Women',
  'Men',
  'Unisex'
];

const QUICK_NOTE_FILTERS = [
  'Oud',
  'Bergamot',
  'Cardamom',
  'Amber',
  'Leather',
  'Vanilla',
  'Tuberose',
  'Incense',
  'Lavender',
  'Vetiver'
];

export const CollectionExplorer: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryTab>('All');
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (category === 'Perfumes' && p.category !== 'Perfumes') return false;
      if (category === 'All Over Spray' && p.category !== 'All Over Spray') return false;
      if (
        (category === 'Women' || category === 'Men' || category === 'Unisex') &&
        p.audience !== category
      ) {
        return false;
      }

      const allNotes = [...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(' ')
        .toLowerCase();

      if (selectedNote && !allNotes.includes(selectedNote.toLowerCase())) {
        return false;
      }

      if (q) {
        const haystack = `${p.displayName} ${p.name} ${p.tagline} ${p.olfactoryFamily} ${p.audience} ${p.volume} ${allNotes}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'volume') {
      return [...list].sort((a, b) => (b.volume === '100ml' ? 1 : -1) - (a.volume === '100ml' ? 1 : -1));
    }
    return list;
  }, [search, category, selectedNote, sortBy]);

  const hasFilters = Boolean(search.trim() || category !== 'All' || selectedNote);

  return (
    <section id="collection" className="py-16 sm:py-24 border-b hairline-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage dark:text-amberbrass mb-3">
              Apothecary Index · 07 Formulations
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.05] text-espresso dark:text-parchment">
              The Complete{' '}
              <span className="italic font-normal text-sage dark:text-amberbrass">Collection</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-umber dark:text-lichen leading-relaxed">
              {STORY.allOverSprayDescription} Tilt any flacon on desktop or open its sensory sheet
              to inspect the 0–12h skin evaporation curve.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-umber dark:text-lichen absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search scent or note..."
                aria-label="Search fragrances or botanical notes"
                className="w-full min-h-[46px] pl-10 pr-9 rounded-full border hairline-border bg-alabaster dark:bg-pine text-sm text-espresso dark:text-parchment placeholder:text-umber/70 dark:placeholder:text-lichen/70 focus:outline-none focus:border-sage dark:focus:border-amberbrass"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-umber dark:text-lichen hover:text-espresso dark:hover:text-parchment"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative sm:w-48">
              <SlidersHorizontal className="w-3.5 h-3.5 text-umber dark:text-lichen absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Sort fragrances"
                className="w-full min-h-[46px] pl-10 pr-8 rounded-full border hairline-border bg-alabaster dark:bg-pine text-xs font-mono uppercase tracking-[0.12em] text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass appearance-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="volume">Format: 100ml First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-4">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`min-h-[44px] px-5 py-2 rounded-full text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-espresso text-alabaster border-espresso dark:bg-parchment dark:text-cedar dark:border-parchment'
                    : 'bg-alabaster/80 dark:bg-pine/80 text-umber dark:text-lichen hairline-border hover:text-espresso dark:hover:text-parchment'
                }`}
              >
                {tab === 'Perfumes' ? 'Extrait de Parfum (60ml)' : tab}
              </button>
            );
          })}
        </div>

        {/* Botanical Note Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen shrink-0 pr-1">
            Filter by note:
          </span>
          {QUICK_NOTE_FILTERS.map((note) => {
            const active = selectedNote === note;
            return (
              <button
                key={note}
                type="button"
                onClick={() => setSelectedNote((prev) => (prev === note ? null : note))}
                className={`min-h-[38px] px-3.5 py-1 rounded-full text-xs whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar border-transparent font-medium'
                    : 'bg-linen dark:bg-cedar text-umber dark:text-lichen hairline-border hover:border-sage/50 dark:hover:border-amberbrass/50'
                }`}
              >
                {note}
              </button>
            );
          })}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setSelectedNote(null);
              }}
              className="min-h-[38px] px-3.5 py-1 rounded-full text-xs font-mono text-terracotta dark:text-amberbrass hover:underline shrink-0"
            >
              Clear all
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <TiltProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border hairline-border bg-alabaster dark:bg-pine p-10 text-center space-y-3">
            <p className="font-serif text-2xl text-espresso dark:text-parchment">
              No formulations match that exact filter.
            </p>
            <p className="text-sm text-umber dark:text-lichen">
              Try clearing your note or category filter to explore all 7 AGAR creations.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('All');
                setSelectedNote(null);
              }}
              className="min-h-[44px] px-6 py-2 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-medium"
            >
              Reset Collection Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
