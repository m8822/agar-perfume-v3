import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { PRODUCTS, SOMMELIER_STEPS } from '../data/catalog';
import {
  formatPrice,
  formatVolume,
  localizeProduct,
  SOMMELIER_AR,
  UI_COPY
} from '../data/i18n';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/catalog';

type Answers = Partial<Record<'atmosphere' | 'time' | 'projection' | 'accord', string>>;

interface ScoredMatch {
  product: Product;
  affinity: number;
}

function computeAffinity(answers: Answers): ScoredMatch[] {
  const scored = PRODUCTS.map((product) => {
    let score = 46;
    if (answers.atmosphere && product.sommelierProfile.atmospheres.includes(answers.atmosphere)) {
      score += 14;
    }
    if (answers.time && product.sommelierProfile.times.includes(answers.time)) {
      score += 11;
    }
    if (answers.projection && product.sommelierProfile.projections.includes(answers.projection)) {
      score += 13;
    }
    if (answers.accord && product.sommelierProfile.accords.includes(answers.accord)) {
      score += 14;
    }
    return { product, affinity: Math.min(98, score) };
  });

  return scored.sort((a, b) => b.affinity - a.affinity);
}

export const PerfumeSommelier: React.FC = () => {
  const { addToCart, openProductModal, lang, isRtl } = useStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showResults, setShowResults] = useState(false);

  const t = UI_COPY[lang];
  const currentStep = SOMMELIER_STEPS[stepIndex];
  const arStep = SOMMELIER_AR.steps[currentStep.id];

  const progressPercent = showResults
    ? 100
    : Math.round(((stepIndex + (answers[currentStep.id] ? 1 : 0)) / SOMMELIER_STEPS.length) * 100);

  const matches = useMemo(() => computeAffinity(answers), [answers]);
  const topMatch = matches[0];
  const topLoc = localizeProduct(topMatch.product, lang);
  const runnerUps = matches.slice(1, 4);

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const handleSelectOption = (optionId: string) => {
    const nextAnswers = { ...answers, [currentStep.id]: optionId };
    setAnswers(nextAnswers);
    if (stepIndex < SOMMELIER_STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
  };

  return (
    <section
      id="sommelier"
      className="py-16 sm:py-24 border-b hairline-border bg-alabaster/60 dark:bg-pine/35 botanical-grain"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-terracotta dark:text-amberbrass inline-flex items-center gap-2 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sommelier.eyebrow}</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-espresso dark:text-parchment">
            {t.sommelier.titleLead}{' '}
            <span className="italic font-normal text-sage dark:text-amberbrass">
              {t.sommelier.titleItalic}
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-umber dark:text-lichen leading-relaxed">
            {t.sommelier.desc}
          </p>
        </div>

        {/* Interactive Lab Card */}
        <div className="rounded-[32px] border hairline-border bg-linen dark:bg-cedar p-5 sm:p-8 lg:p-10 shadow-botanical dark:shadow-botanical-dark">
          {/* Progress Header */}
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage dark:text-amberbrass">
              {showResults
                ? t.sommelier.complete
                : `${t.sommelier.stepPrefix} ${currentStep.stepNumber}`}
            </span>
            <span className="font-mono text-[11px] text-umber dark:text-lichen">
              {progressPercent}% {t.sommelier.calibrated}
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-espresso/10 dark:bg-parchment/10 overflow-hidden mb-8">
            <div
              className="h-full rounded-full bg-sage dark:bg-amberbrass transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!showResults ? (
            <div key={currentStep.id} className="space-y-6 animate-soft-reveal">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-espresso dark:text-parchment">
                  {lang === 'ar' ? arStep.title : currentStep.title}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-umber dark:text-lichen">
                  {lang === 'ar' ? arStep.prompt : currentStep.prompt}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentStep.options.map((opt) => {
                  const selected = answers[currentStep.id] === opt.id;
                  const arOpt = (
                    arStep.options as Record<
                      string,
                      { label: string; subtitle: string; tag: string }
                    >
                  )[opt.id];
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      className={`group min-h-[112px] p-5 rounded-[22px] border text-start transition-all flex flex-col justify-between ${
                        selected
                          ? 'bg-sage text-alabaster border-sage dark:bg-amberbrass dark:text-cedar dark:border-amberbrass shadow-md'
                          : 'bg-alabaster dark:bg-pine text-espresso dark:text-parchment hairline-border hover:border-sage dark:hover:border-amberbrass'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            selected
                              ? 'opacity-85'
                              : 'text-terracotta dark:text-amberbrass'
                          }`}
                        >
                          {lang === 'ar' ? arOpt.tag : opt.tag}
                        </span>
                        <ForwardArrow
                          className={`w-4 h-4 transition-transform ${
                            selected ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
                          }`}
                        />
                      </div>

                      <div className="mt-3">
                        <p className="font-serif text-xl sm:text-2xl font-medium leading-snug">
                          {lang === 'ar' ? arOpt.label : opt.label}
                        </p>
                        <p
                          className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                            selected ? 'opacity-90' : 'text-umber dark:text-lichen'
                          }`}
                        >
                          {lang === 'ar' ? arOpt.subtitle : opt.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] px-4 py-2 rounded-full border hairline-border text-xs font-mono uppercase tracking-[0.16em] text-espresso dark:text-parchment inline-flex items-center gap-2 disabled:opacity-35 disabled:cursor-not-allowed hover:border-sage dark:hover:border-amberbrass"
                >
                  <BackArrow className="w-3.5 h-3.5" />
                  <span>{t.sommelier.previous}</span>
                </button>

                {Object.keys(answers).length > 0 && (
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="min-h-[44px] px-4 py-2 rounded-full text-xs font-mono uppercase tracking-[0.16em] text-umber dark:text-lichen hover:text-espresso dark:hover:text-parchment"
                  >
                    {t.sommelier.startOver}
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results Reveal */
            <div className="space-y-7 animate-soft-reveal">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center rounded-[26px] border hairline-border bg-alabaster dark:bg-pine p-5 sm:p-6">
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/4.3] rounded-[20px] overflow-hidden bg-limestone dark:bg-moss">
                    <img
                      src={topMatch.product.primaryImage}
                      alt={topLoc.displayName}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar font-mono text-xs font-semibold shadow-sm">
                      {topMatch.affinity}% {t.sommelier.affinityMatch}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta dark:text-amberbrass">
                      {t.sommelier.prescription} · {t.hero.chShort} {topMatch.product.chapter}
                    </p>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-espresso dark:text-parchment mt-1">
                      {topLoc.displayName}
                    </h3>
                    <p className="font-serif italic text-base text-umber dark:text-lichen">
                      “{topLoc.tagline}”
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-umber dark:text-lichen">
                    {topLoc.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      ...topLoc.notes.top.slice(0, 2),
                      ...topLoc.notes.heart.slice(0, 2),
                      topLoc.notes.base[0]
                    ].map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1 rounded-full bg-linen dark:bg-cedar border hairline-border text-xs text-espresso dark:text-parchment"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(topMatch.product.id)}
                      className="min-h-[48px] px-6 py-3 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.18em] font-semibold inline-flex items-center gap-2 hover:opacity-95"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {t.sommelier.addBtn} {formatVolume(topMatch.product.volume, lang)} ·{' '}
                        {formatPrice(topMatch.product.price, lang)}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openProductModal(topMatch.product)}
                      className="min-h-[48px] px-5 py-3 rounded-full border hairline-border bg-linen dark:bg-cedar text-xs uppercase tracking-[0.18em] font-medium text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass"
                    >
                      {t.sommelier.inspectCurve}
                    </button>
                  </div>
                </div>
              </div>

              {/* Affinity Spectrum Across Catalog */}
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                  {t.sommelier.complementary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {runnerUps.map(({ product, affinity }) => {
                    const locP = localizeProduct(product, lang);
                    return (
                      <div
                        key={product.id}
                        className="rounded-2xl border hairline-border bg-alabaster dark:bg-pine p-4 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openProductModal(product)}
                            className="font-serif text-lg font-medium text-espresso dark:text-parchment hover:text-sage dark:hover:text-amberbrass text-start truncate"
                          >
                            {locP.displayName}
                          </button>
                          <span className="font-mono text-xs font-semibold text-sage dark:text-amberbrass shrink-0">
                            {affinity}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-espresso/10 dark:bg-parchment/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-terracotta dark:bg-amberbrass transition-all duration-700"
                            style={{ width: `${affinity}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-xs text-umber dark:text-lichen pt-1">
                          <span>
                            {formatVolume(product.volume, lang)} ·{' '}
                            {formatPrice(product.price, lang)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(product.id)}
                            className="min-h-[36px] px-2 font-mono text-[11px] uppercase tracking-wider text-sage dark:text-amberbrass hover:underline inline-flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" />
                            {t.sommelier.addBtn}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="min-h-[44px] px-5 py-2 rounded-full border hairline-border bg-alabaster dark:bg-pine text-xs font-mono uppercase tracking-[0.18em] text-espresso dark:text-parchment inline-flex items-center gap-2 hover:border-sage dark:hover:border-amberbrass"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.sommelier.retake}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
