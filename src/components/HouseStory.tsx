import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND, STORY } from '../data/catalog';
import { CHAPTER_AR, STORY_AR, UI_COPY } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const HouseStory: React.FC = () => {
  const { openProductModal, lang } = useStore();
  const t = UI_COPY[lang];
  const s = lang === 'ar' ? STORY_AR : STORY;

  return (
    <section id="house" className="py-16 sm:py-24 border-b hairline-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Asymmetric Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage dark:text-amberbrass">
              {s.eyebrow}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-espresso dark:text-parchment">
              {s.headline}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-espresso/90 dark:text-parchment/90 font-serif italic">
              “{s.intro}”
            </p>
            <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-umber dark:text-lichen">
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="rounded-[22px] border hairline-border bg-alabaster dark:bg-pine p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta dark:text-amberbrass mb-2">
                  {t.house.vision}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-umber dark:text-lichen">
                  {s.vision}
                </p>
              </div>
              <div className="rounded-[22px] border hairline-border bg-alabaster dark:bg-pine p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage dark:text-sage-glow mb-2">
                  {t.house.mission}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-umber dark:text-lichen">
                  {s.mission}
                </p>
              </div>
            </div>
          </div>

          {/* Packaging & Editorial Frame */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7 rounded-t-[130px] rounded-b-[24px] overflow-hidden border hairline-border bg-alabaster dark:bg-pine shadow-botanical">
                <img
                  src={BRAND.assets.heroBanner}
                  alt={t.brandFull}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              <div className="col-span-5 space-y-4">
                <div className="rounded-[24px] overflow-hidden border hairline-border bg-alabaster dark:bg-pine shadow-sm">
                  <img
                    src={BRAND.assets.packagingBag}
                    alt={t.brandFull}
                    loading="lazy"
                    className="w-full aspect-square object-cover"
                  />
                </div>
                <div className="rounded-[24px] border hairline-border bg-sage dark:bg-pine text-alabaster dark:text-parchment p-5">
                  <p className="font-serif text-2xl font-medium leading-tight">
                    {s.experienceHeadline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed opacity-90">{s.experienceCopy}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Olfactory Chapters Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta dark:text-amberbrass mb-2">
                {t.house.fourStories}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-espresso dark:text-parchment">
                {t.house.chaptersTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-umber dark:text-lichen max-w-md">
              {t.house.chaptersDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STORY.chapters.map((chapter) => {
              const arCh = CHAPTER_AR[chapter.key];
              const name = lang === 'ar' ? arCh.name : chapter.name;
              const audience = lang === 'ar' ? arCh.audience : chapter.audience;
              const motto = lang === 'ar' ? arCh.motto : chapter.motto;

              return (
                <button
                  key={chapter.key}
                  type="button"
                  onClick={() => openProductModal(chapter.primarySlug)}
                  className="group text-start rounded-[26px] border hairline-border bg-alabaster dark:bg-pine overflow-hidden hover:border-sage dark:hover:border-amberbrass transition-all shadow-sm hover:shadow-botanical flex flex-col"
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-limestone dark:bg-moss">
                    <img
                      src={chapter.facetImage}
                      alt={name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-alabaster/90 dark:bg-cedar/85 font-mono text-[10px] uppercase tracking-[0.18em] text-espresso dark:text-parchment">
                      {t.hero.chShort} {chapter.number} · {audience}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-serif text-2xl font-medium text-espresso dark:text-parchment group-hover:text-sage dark:group-hover:text-amberbrass transition-colors">
                          {name}
                        </h4>
                        <ArrowUpRight className="w-4 h-4 text-umber dark:text-lichen group-hover:text-sage dark:group-hover:text-amberbrass shrink-0" />
                      </div>
                      <p className="font-serif italic text-sm text-umber dark:text-lichen mt-1">
                        “{motto}”
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 House Values */}
        <div className="rounded-[32px] border hairline-border bg-alabaster/80 dark:bg-pine/70 p-6 sm:p-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage dark:text-amberbrass mb-6">
            {t.house.pillars}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {s.values.map((val) => (
              <div key={val.number} className="pt-4 border-t hairline-border space-y-1.5">
                <span className="font-mono text-xs text-terracotta dark:text-amberbrass">
                  {val.number}
                </span>
                <h4 className="font-serif text-2xl font-medium text-espresso dark:text-parchment">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-umber dark:text-lichen leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
