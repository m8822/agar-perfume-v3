import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { CONSTELLATION_NOTES, PRODUCTS, STORY } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { ConstellationNote } from '../types/catalog';

const CENTER_X = 280;
const CENTER_Y = 280;

const CHAPTER_ANCHORS = [
  { key: 'blush' as const, label: 'Blush', sub: 'Floral Amber', x: 280, y: 184, color: '#C27466' },
  {
    key: 'cinder-intense' as const,
    label: 'Cinder Intense',
    sub: 'Smoked Oud',
    x: 374,
    y: 280,
    color: '#B56A4C'
  },
  { key: 'cinder' as const, label: 'Cinder', sub: 'Hindi Oud', x: 280, y: 376, color: '#9C6B43' },
  { key: 'serein' as const, label: 'Serein', sub: 'Aromatic Woods', x: 186, y: 280, color: '#4A5D4E' }
];

function polarToCartesian(angleDeg: number, radius: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER_X + radius * Math.cos(rad),
    y: CENTER_Y + radius * Math.sin(rad)
  };
}

export const ScentConstellation: React.FC = () => {
  const { openProductModal, addToCart } = useStore();
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>('oud');
  const [hoveredNoteId, setHoveredNoteId] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<
    'blush' | 'cinder-intense' | 'cinder' | 'serein' | null
  >(null);

  const activeNoteId = hoveredNoteId ?? selectedNoteId;

  const activeNote: ConstellationNote | null = useMemo(
    () => CONSTELLATION_NOTES.find((n) => n.id === activeNoteId) ?? null,
    [activeNoteId]
  );

  const activeChapterKeys = useMemo(() => {
    if (activeNote) return activeNote.matchingChapters;
    if (selectedChapter) return [selectedChapter];
    return ['blush', 'cinder-intense', 'cinder', 'serein'] as const;
  }, [activeNote, selectedChapter]);

  const matchedProducts = useMemo(() => {
    return PRODUCTS.filter((p) =>
      (activeChapterKeys as readonly string[]).includes(p.chapterKey)
    );
  }, [activeChapterKeys]);

  const handleSelectNote = (noteId: string) => {
    setSelectedChapter(null);
    setSelectedNoteId((prev) => (prev === noteId ? null : noteId));
  };

  const handleSelectChapter = (key: 'blush' | 'cinder-intense' | 'cinder' | 'serein') => {
    setSelectedNoteId(null);
    setHoveredNoteId(null);
    setSelectedChapter((prev) => (prev === key ? null : key));
  };

  const resetSelection = () => {
    setSelectedNoteId(null);
    setHoveredNoteId(null);
    setSelectedChapter(null);
  };

  return (
    <section
      id="constellation"
      className="py-16 sm:py-24 border-b hairline-border bg-alabaster/50 dark:bg-pine/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage dark:text-amberbrass flex items-center gap-2 mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Interactive Olfactory Cartography</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.05] text-espresso dark:text-parchment">
              The Scent Note{' '}
              <span className="italic font-normal text-terracotta dark:text-amberbrass">
                Constellation
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-umber dark:text-lichen leading-relaxed">
              Hover or tap any botanical ingredient around the compass to illuminate the glowing
              olfactory threads connecting it to AGAR’s four chapters, and preview matching
              formulations live.
            </p>
          </div>

          {(selectedNoteId || selectedChapter) && (
            <button
              type="button"
              onClick={resetSelection}
              className="self-start md:self-auto min-h-[44px] px-4 py-2 rounded-full border hairline-border bg-linen dark:bg-cedar text-xs font-mono uppercase tracking-[0.18em] text-espresso dark:text-parchment inline-flex items-center gap-2 hover:border-sage dark:hover:border-amberbrass transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Compass</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive SVG Constellation Wheel */}
          <div className="lg:col-span-7 rounded-[32px] border hairline-border bg-linen dark:bg-cedar p-4 sm:p-6 shadow-botanical dark:shadow-botanical-dark">
            <div className="relative w-full max-w-[560px] mx-auto aspect-square">
              <svg
                viewBox="0 0 560 560"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive AGAR Fragrance Wheel and Scent Note Constellation"
              >
                <defs>
                  <radialGradient id="constellationGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle concentric apothecary rings */}
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="238"
                  fill="url(#constellationGlow)"
                  className="text-sage dark:text-amberbrass"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="232"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  strokeDasharray="3 6"
                  className="text-espresso dark:text-parchment"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="176"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.14"
                  className="text-espresso dark:text-parchment"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="96"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeDasharray="2 4"
                  className="text-sage dark:text-amberbrass"
                />

                {/* Crosshair hairlines */}
                <line
                  x1={CENTER_X}
                  y1={48}
                  x2={CENTER_X}
                  y2={512}
                  stroke="currentColor"
                  strokeOpacity="0.07"
                  className="text-espresso dark:text-parchment"
                />
                <line
                  x1={48}
                  y1={CENTER_Y}
                  x2={512}
                  y2={CENTER_Y}
                  stroke="currentColor"
                  strokeOpacity="0.07"
                  className="text-espresso dark:text-parchment"
                />

                {/* Connecting threads from notes to chapters */}
                {CONSTELLATION_NOTES.map((note) => {
                  const pos = polarToCartesian(note.angleDeg, note.ring === 'outer' ? 232 : 176);
                  const isNoteHighlighted =
                    activeNote?.id === note.id ||
                    (selectedChapter !== null && note.matchingChapters.includes(selectedChapter));

                  return note.matchingChapters.map((chKey) => {
                    const anchor = CHAPTER_ANCHORS.find((a) => a.key === chKey);
                    if (!anchor) return null;
                    const isThreadActive =
                      activeNote?.id === note.id || selectedChapter === chKey;

                    const ctrlX = (pos.x + anchor.x) / 2 + (CENTER_X - pos.x) * 0.14;
                    const ctrlY = (pos.y + anchor.y) / 2 + (CENTER_Y - pos.y) * 0.14;

                    return (
                      <path
                        key={`${note.id}-${chKey}`}
                        d={`M ${pos.x} ${pos.y} Q ${ctrlX} ${ctrlY} ${anchor.x} ${anchor.y}`}
                        fill="none"
                        stroke={isThreadActive ? anchor.color : 'currentColor'}
                        strokeWidth={isThreadActive ? 2.4 : 0.9}
                        strokeOpacity={
                          isThreadActive ? 0.92 : isNoteHighlighted ? 0.35 : 0.08
                        }
                        className="transition-all duration-300 text-espresso dark:text-parchment"
                      />
                    );
                  });
                })}

                {/* Center AGAR Compass Seal */}
                <g>
                  <circle
                    cx={CENTER_X}
                    cy={CENTER_Y}
                    r="34"
                    className="fill-alabaster dark:fill-pine stroke-sage/40 dark:stroke-amberbrass/50"
                    strokeWidth="1.2"
                  />
                  <text
                    x={CENTER_X}
                    y={CENTER_Y - 3}
                    textAnchor="middle"
                    className="fill-espresso dark:fill-parchment font-serif text-[13px] tracking-[0.2em] font-semibold"
                  >
                    AGAR
                  </text>
                  <text
                    x={CENTER_X}
                    y={CENTER_Y + 12}
                    textAnchor="middle"
                    className="fill-umber dark:fill-lichen font-mono text-[8px] uppercase tracking-[0.18em]"
                  >
                    LAB
                  </text>
                </g>

                {/* 4 Chapter Hubs */}
                {CHAPTER_ANCHORS.map((anchor) => {
                  const isActive = (activeChapterKeys as readonly string[]).includes(anchor.key);
                  const isFocused = selectedChapter === anchor.key;
                  return (
                    <g
                      key={anchor.key}
                      onClick={() => handleSelectChapter(anchor.key)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`Filter by ${anchor.label} chapter`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectChapter(anchor.key);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={anchor.x}
                          cy={anchor.y}
                          r={isFocused ? 34 : 29}
                          fill={anchor.color}
                          fillOpacity="0.16"
                          className="animate-pulse-slow"
                        />
                      )}
                      <circle
                        cx={anchor.x}
                        cy={anchor.y}
                        r="22"
                        fill={isActive ? anchor.color : 'transparent'}
                        stroke={anchor.color}
                        strokeWidth={isFocused ? 2.5 : 1.6}
                        className="transition-all duration-300"
                      />
                      <circle
                        cx={anchor.x}
                        cy={anchor.y}
                        r="18"
                        className={
                          isActive
                            ? 'fill-transparent'
                            : 'fill-alabaster dark:fill-pine'
                        }
                      />
                      <text
                        x={anchor.x}
                        y={anchor.y + 3}
                        textAnchor="middle"
                        className={`font-serif text-[10px] font-semibold tracking-wider pointer-events-none ${
                          isActive
                            ? 'fill-alabaster'
                            : 'fill-espresso dark:fill-parchment'
                        }`}
                      >
                        {anchor.key === 'cinder-intense' ? 'C. INT' : anchor.label.toUpperCase()}
                      </text>
                    </g>
                  );
                })}

                {/* 12 Botanical Note Nodes */}
                {CONSTELLATION_NOTES.map((note) => {
                  const radius = note.ring === 'outer' ? 232 : 176;
                  const pos = polarToCartesian(note.angleDeg, radius);
                  const isSelected = activeNote?.id === note.id;
                  const isLinkedToChapter =
                    selectedChapter !== null && note.matchingChapters.includes(selectedChapter);
                  const highlighted = isSelected || isLinkedToChapter;

                  // Place label slightly outward from node
                  const labelPos = polarToCartesian(
                    note.angleDeg,
                    note.ring === 'outer' ? 256 : 196
                  );
                  const textAnchor =
                    labelPos.x > CENTER_X + 18
                      ? 'start'
                      : labelPos.x < CENTER_X - 18
                        ? 'end'
                        : 'middle';

                  return (
                    <g
                      key={note.id}
                      onMouseEnter={() => setHoveredNoteId(note.id)}
                      onMouseLeave={() => setHoveredNoteId(null)}
                      onClick={() => handleSelectNote(note.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect note ${note.label}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectNote(note.id);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      {/* Invisible 36px hit target for easy tapping */}
                      <circle cx={pos.x} cy={pos.y} r="18" fill="transparent" />
                      {highlighted && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r="13"
                          className="fill-terracotta/20 dark:fill-amberbrass/25"
                        />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={highlighted ? 7 : 5}
                        className={
                          highlighted
                            ? 'fill-terracotta dark:fill-amberbrass stroke-alabaster dark:stroke-cedar'
                            : 'fill-alabaster dark:fill-pine stroke-sage dark:stroke-amberbrass/70'
                        }
                        strokeWidth="2"
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 3}
                        textAnchor={textAnchor}
                        className={`font-sans text-[10.5px] transition-all pointer-events-none ${
                          highlighted
                            ? 'fill-espresso dark:fill-parchment font-semibold'
                            : 'fill-umber dark:fill-lichen font-normal'
                        }`}
                      >
                        {note.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile/Quick Note Tap Pills */}
            <div className="mt-4 pt-4 border-t hairline-border">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen mb-2.5">
                Quick-Select Botanical Notes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {CONSTELLATION_NOTES.map((note) => {
                  const active = activeNote?.id === note.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => handleSelectNote(note.id)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-full text-xs transition-colors border ${
                        active
                          ? 'bg-terracotta dark:bg-amberbrass text-alabaster dark:text-cedar border-transparent font-medium'
                          : 'bg-alabaster dark:bg-pine text-umber dark:text-lichen hairline-border hover:text-espresso dark:hover:text-parchment'
                      }`}
                    >
                      {note.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Apothecary Dossier & Matching Fragrances */}
          <div className="lg:col-span-5 space-y-5">
            {/* Active Note or Chapter Dossier */}
            <div className="rounded-[28px] border hairline-border bg-linen dark:bg-cedar p-6 shadow-sm">
              {activeNote ? (
                <div className="space-y-3 animate-soft-reveal" key={activeNote.id}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-sage/12 dark:bg-amberbrass/15 text-sage dark:text-amberbrass font-mono text-[10px] uppercase tracking-[0.2em]">
                      {activeNote.familyLabel} · {activeNote.layer} Note
                    </span>
                    <span className="font-mono text-[11px] text-umber dark:text-lichen">
                      {matchedProducts.length} match{matchedProducts.length === 1 ? '' : 'es'}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl font-medium text-espresso dark:text-parchment">
                    {activeNote.label}
                  </h3>
                  <p className="text-sm text-umber dark:text-lichen leading-relaxed">
                    {activeNote.botanicalOrigin}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {activeNote.matchingChapters.map((chKey) => {
                      const ch = STORY.chapters.find((c) => c.key === chKey);
                      return (
                        <span
                          key={chKey}
                          className="px-2.5 py-1 rounded-full border hairline-border text-[11px] font-mono text-espresso dark:text-parchment bg-alabaster dark:bg-pine"
                        >
                          Ch. {ch?.number} · {ch?.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : selectedChapter ? (
                <div className="space-y-2 animate-soft-reveal" key={selectedChapter}>
                  <span className="px-3 py-1 rounded-full bg-sage/12 dark:bg-amberbrass/15 text-sage dark:text-amberbrass font-mono text-[10px] uppercase tracking-[0.2em]">
                    Selected Chapter
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-espresso dark:text-parchment">
                    {STORY.chapters.find((c) => c.key === selectedChapter)?.name}
                  </h3>
                  <p className="text-sm italic font-serif text-umber dark:text-lichen">
                    “{STORY.chapters.find((c) => c.key === selectedChapter)?.motto}”
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-sage dark:text-amberbrass font-mono text-[10px] uppercase tracking-[0.2em]">
                    <Sparkles className="w-3.5 h-3.5" />
                    All Four Chapters Active
                  </span>
                  <h3 className="font-serif text-3xl font-medium text-espresso dark:text-parchment">
                    Explore by Ingredient
                  </h3>
                  <p className="text-sm text-umber dark:text-lichen">
                    Select any note on the compass to trace its presence across AGAR’s Extrait de
                    Parfum and All Over Spray formulations.
                  </p>
                </div>
              )}
            </div>

            {/* Live Matched Fragrances List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                  Illuminated Formulations ({matchedProducts.length})
                </span>
                <a
                  href="#collection"
                  className="text-xs font-medium text-sage dark:text-amberbrass hover:underline"
                >
                  View all 7 →
                </a>
              </div>

              <div className="space-y-3 max-h-[430px] overflow-y-auto pr-1">
                {matchedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group rounded-[22px] border hairline-border bg-linen dark:bg-cedar p-3.5 flex items-center gap-3.5 hover:border-sage/50 dark:hover:border-amberbrass/50 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => openProductModal(product)}
                      className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-limestone dark:bg-moss focus:outline-none"
                    >
                      <img
                        src={product.primaryImage}
                        alt={product.displayName}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-terracotta dark:text-amberbrass">
                          {product.volume} · {product.audience}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProductModal(product)}
                        className="text-left font-serif text-xl font-medium text-espresso dark:text-parchment hover:text-sage dark:hover:text-amberbrass transition-colors truncate block w-full"
                      >
                        {product.displayName}
                      </button>
                      <p className="text-xs text-umber dark:text-lichen truncate">
                        {product.notes.top.slice(0, 2).join(', ')} · {product.notes.base[0]}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-espresso dark:text-parchment">
                          {product.currency} {product.price}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openProductModal(product)}
                            aria-label={`Inspect ${product.displayName}`}
                            className="min-h-[36px] px-3 rounded-full border hairline-border text-[11px] font-medium text-espresso dark:text-parchment hover:bg-espresso/5 dark:hover:bg-parchment/5 inline-flex items-center gap-1"
                          >
                            <span>Sheet</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => addToCart(product.id)}
                            className="min-h-[36px] px-3 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-[11px] font-medium hover:opacity-90"
                          >
                            + Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
