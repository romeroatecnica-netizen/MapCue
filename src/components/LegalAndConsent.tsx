import React from 'react';
import { X } from 'lucide-react';
import { LegalPageKey, TranslationDictionary } from '../i18n';

interface LegalModalProps {
  activePage: LegalPageKey | null;
  onClose: () => void;
  t: TranslationDictionary;
}

export const LegalModal: React.FC<LegalModalProps> = ({ activePage, onClose, t }) => {
  if (!activePage) return null;
  const page = t.legalPages[activePage];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h2 id="legal-modal-title" className="text-xl font-bold text-slate-900">
            {page.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm md:text-base leading-relaxed text-slate-700">
          {page.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {t.closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

interface CookieConsentBannerProps {
  visible: boolean;
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenCookiesPage: () => void;
  t: TranslationDictionary;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  visible,
  onAcceptAll,
  onEssentialOnly,
  onOpenCookiesPage,
  t,
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.consent.title}
      className="no-print fixed bottom-4 inset-x-4 z-40 mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 md:p-5 shadow-lg"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-900">{t.consent.title}</h3>
          <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
            {t.consent.message}{' '}
            <button
              type="button"
              onClick={onOpenCookiesPage}
              className="font-semibold text-[#1E40AF] underline underline-offset-2 hover:text-blue-900"
            >
              {t.consent.learnMore}
            </button>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onEssentialOnly}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs md:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            {t.consent.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="rounded-lg bg-[#1E40AF] px-4 py-2 text-xs md:text-sm font-semibold text-white hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t.consent.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
};
