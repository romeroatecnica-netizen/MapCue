import { PRIMARY_TRANSLATIONS } from './translations_primary';
import { SECONDARY_TRANSLATIONS } from './translations_secondary';
import { LanguageCode, SUPPORTED_LANGUAGES, TranslationDictionary } from './types';

export * from './types';

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  ...PRIMARY_TRANSLATIONS,
  ...SECONDARY_TRANSLATIONS,
};

const LANG_STORAGE_KEY = 'mapcue_lang_v1';

export function isSupportedLanguage(code: string | null | undefined): code is LanguageCode {
  if (!code) return false;
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(code);
}

export function detectInitialLanguage(hashLang?: string | null): LanguageCode {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang')?.toLowerCase();
    if (isSupportedLanguage(queryLang)) {
      return queryLang;
    }

    if (hashLang && isSupportedLanguage(hashLang)) {
      return hashLang;
    }

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLanguage(stored)) {
      return stored;
    }

    const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const raw of navLangs) {
      if (!raw) continue;
      const base = raw.toLowerCase().split('-')[0];
      if (isSupportedLanguage(base)) {
        return base;
      }
    }
  } catch {
    // Ignore storage/navigator errors
  }
  return 'en';
}

export function persistLanguagePreference(lang: LanguageCode): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}
