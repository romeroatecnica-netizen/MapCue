import React, { useState } from 'react';
import { ChevronDown, ExternalLink, ShieldCheck } from 'lucide-react';
import { AFFILIATE_TAG } from '../config/seo';
import { TranslationDictionary } from '../i18n';

interface EditorialAndAffiliateProps {
  t: TranslationDictionary;
}

export const EditorialAndAffiliate: React.FC<EditorialAndAffiliateProps> = ({ t }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="no-print space-y-8">
      {/* Editorial SEO Guide (visible in initial DOM) */}
      <section
        id="guide"
        className="rounded-2xl border border-slate-200 bg-white p-6 md:p-10 space-y-8"
      >
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            {t.editorial.heading}
          </h2>
          <p className="text-base leading-relaxed text-slate-600">{t.editorial.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {t.editorial.blocks.map((block, index) => (
            <article
              key={index}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 md:p-6 space-y-2.5"
            >
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                <span className="font-mono text-sm text-[#1E40AF] mr-2 tabular-nums">
                  0{index + 1}.
                </span>
                {block.title}
              </h3>
              <p className="text-sm md:text-[15px] leading-relaxed text-slate-600">
                {block.body}
              </p>
            </article>
          ))}
        </div>

        {/* Transparent Client-Side & Safety Notice */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 space-y-1.5">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
            <ShieldCheck className="h-4 w-4 text-[#D97706] shrink-0" />
            <span>{t.editorial.disclaimerTitle}</span>
          </div>
          <p className="text-xs md:text-sm leading-relaxed text-amber-950/85">
            {t.editorial.disclaimerText}
          </p>
        </div>
      </section>

      {/* Expandable FAQ Accordion */}
      <section id="faq" className="rounded-2xl border border-slate-200 bg-white p-6 md:p-10">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-6">
          {t.faq.heading}
        </h2>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {t.faq.items.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-start font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors"
                >
                  <span className="text-base">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contextual Affiliate Recommendations (bastelar-21) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            {t.affiliate.heading}
          </h2>
          <p className="text-xs text-slate-500">{t.affiliate.disclosure}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.affiliate.items.map((item, idx) => {
            const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.query)}&tag=${AFFILIATE_TAG}`;
            return (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#1E40AF] hover:bg-white transition-colors"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF]">
                  <span>{t.affiliate.viewOnAmazon}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};
