import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { UI_COPY } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export const ContactAndTerms: React.FC = () => {
  const { lang } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [policyTab, setPolicyTab] = useState<'shipping' | 'terms'>('shipping');

  const t = UI_COPY[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-alabaster/50 dark:bg-pine/30 border-b hairline-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Concierge & Policies */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sage dark:text-amberbrass mb-3">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] text-espresso dark:text-parchment">
                {t.contact.titleLead}{' '}
                <span className="italic font-normal text-terracotta dark:text-amberbrass">
                  {t.contact.titleItalic}
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-umber dark:text-lichen leading-relaxed">
                {t.contact.desc}
              </p>
            </div>

            {/* Direct Details */}
            <div className="space-y-3">
              <a
                href={`mailto:${BRAND.contact.emailPrimary}`}
                className="min-h-[56px] p-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar flex items-center gap-3.5 hover:border-sage dark:hover:border-amberbrass transition-colors"
              >
                <span className="h-10 w-10 rounded-full bg-sage/12 dark:bg-amberbrass/15 text-sage dark:text-amberbrass flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                    {t.contact.primaryConcierge}
                  </span>
                  <span className="text-sm font-medium text-espresso dark:text-parchment" dir="ltr">
                    {BRAND.contact.emailPrimary}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${BRAND.contact.emailSecondary}`}
                className="min-h-[56px] p-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar flex items-center gap-3.5 hover:border-sage dark:hover:border-amberbrass transition-colors"
              >
                <span className="h-10 w-10 rounded-full bg-terracotta/12 dark:bg-amberbrass/15 text-terracotta dark:text-amberbrass flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                    {t.contact.atelierInquiries}
                  </span>
                  <span className="text-sm font-medium text-espresso dark:text-parchment" dir="ltr">
                    {BRAND.contact.emailSecondary}
                  </span>
                </div>
              </a>

              <div className="p-4 rounded-2xl border hairline-border bg-linen dark:bg-cedar flex items-center gap-3.5">
                <span className="h-10 w-10 rounded-full bg-espresso/8 dark:bg-parchment/10 text-espresso dark:text-parchment flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-umber dark:text-lichen">
                    {t.contact.origin}
                  </span>
                  <span className="text-sm font-medium text-espresso dark:text-parchment">
                    {t.brandOrigin}
                  </span>
                </div>
              </div>
            </div>

            {/* Shipping & Terms Switcher */}
            <div
              id="terms"
              className="rounded-[24px] border hairline-border bg-linen dark:bg-cedar p-5 space-y-4"
            >
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPolicyTab('shipping')}
                  className={`flex-1 min-h-[44px] px-3 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors ${
                    policyTab === 'shipping'
                      ? 'bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar font-semibold'
                      : 'bg-alabaster dark:bg-pine text-umber dark:text-lichen'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>{t.contact.shippingTab}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPolicyTab('terms')}
                  className={`flex-1 min-h-[44px] px-3 py-2 rounded-full text-xs font-mono uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors ${
                    policyTab === 'terms'
                      ? 'bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar font-semibold'
                      : 'bg-alabaster dark:bg-pine text-umber dark:text-lichen'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t.contact.termsTab}</span>
                </button>
              </div>

              {policyTab === 'shipping' ? (
                <div className="text-xs sm:text-sm text-umber dark:text-lichen leading-relaxed space-y-2 animate-soft-reveal">
                  <p className="font-medium text-espresso dark:text-parchment">
                    {t.contact.shippingTitle}
                  </p>
                  <p>{t.contact.shippingBody}</p>
                </div>
              ) : (
                <div className="text-xs sm:text-sm text-umber dark:text-lichen leading-relaxed space-y-2 animate-soft-reveal">
                  <p>{t.contact.termsP1}</p>
                  <p>{t.contact.termsP2}</p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[32px] border hairline-border bg-linen dark:bg-cedar p-6 sm:p-9 shadow-botanical dark:shadow-botanical-dark">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-soft-reveal">
                  <div className="w-14 h-14 rounded-full bg-sage/15 dark:bg-amberbrass/15 text-sage dark:text-amberbrass mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-3xl text-espresso dark:text-parchment">
                    {t.contact.receivedTitle}
                  </h3>
                  <p className="text-sm text-umber dark:text-lichen max-w-md mx-auto">
                    {t.contact.receivedDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[44px] px-6 py-2 rounded-full border hairline-border text-xs font-mono uppercase tracking-[0.18em] text-espresso dark:text-parchment hover:border-sage dark:hover:border-amberbrass"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-espresso dark:text-parchment">
                      {t.contact.formTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-umber dark:text-lichen mt-1">
                      {t.contact.formRequired}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                        {t.contact.nameLabel}
                      </span>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-alabaster dark:bg-pine text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                      />
                    </label>
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                        {t.contact.emailLabel}
                      </span>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-alabaster dark:bg-pine text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                      {t.contact.subjectLabel}
                    </span>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder={t.contact.subjectPlaceholder}
                      className="w-full min-h-[46px] px-4 rounded-2xl border hairline-border bg-alabaster dark:bg-pine text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-umber dark:text-lichen">
                      {t.contact.messageLabel}
                    </span>
                    <textarea
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full p-4 rounded-2xl border hairline-border bg-alabaster dark:bg-pine text-sm text-espresso dark:text-parchment focus:outline-none focus:border-sage dark:focus:border-amberbrass resize-y"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-full bg-sage dark:bg-amberbrass text-alabaster dark:text-cedar text-xs uppercase tracking-[0.2em] font-semibold hover:bg-sage-deep dark:hover:bg-amberbrass/90 transition-colors"
                  >
                    {t.contact.submitBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
