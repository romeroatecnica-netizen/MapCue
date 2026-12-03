import { LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/types';

export const CANONICAL_ORIGIN = 'https://mapcue.bastelar.com';
export const ADSENSE_CLIENT_ID = 'ca-pub-4319665628083464';
export const AFFILIATE_TAG = 'bastelar-21';

export function getCanonicalUrl(lang: LanguageCode): string {
  return lang === 'en' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export interface SeoMetadataInput {
  lang: LanguageCode;
  dir: 'ltr' | 'rtl';
  title: string;
  description: string;
  howToName: string;
  howToDescription: string;
  howToSteps: Array<{ name: string; text: string }>;
  faqs: Array<{ question: string; answer: string }>;
}

export function syncDocumentSeo(input: SeoMetadataInput): void {
  const canonicalUrl = getCanonicalUrl(input.lang);

  document.documentElement.lang = input.lang;
  document.documentElement.dir = input.dir;
  document.title = input.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.content = content;
  };

  setMeta('meta[name="description"]', input.description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[property="og:title"]', input.title);
  setMeta('meta[property="og:description"]', input.description);
  setMeta('meta[name="twitter:title"]', input.title);
  setMeta('meta[name="twitter:description"]', input.description);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }

  for (const code of SUPPORTED_LANGUAGES) {
    const altLink = document.querySelector<HTMLLinkElement>(
      `link[rel="alternate"][hreflang="${code}"]`
    );
    if (altLink) {
      altLink.href = getCanonicalUrl(code);
    }
  }

  const xDefaultLink = document.querySelector<HTMLLinkElement>(
    'link[rel="alternate"][hreflang="x-default"]'
  );
  if (xDefaultLink) {
    xDefaultLink.href = `${CANONICAL_ORIGIN}/`;
  }

  const jsonLdScript = document.getElementById('mapcue-jsonld');
  if (jsonLdScript) {
    const graph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'MapCue',
          url: canonicalUrl,
          applicationCategory: 'DesignApplication',
          operatingSystem: 'All',
          inLanguage: input.lang,
          description: input.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: input.howToName,
          description: input.howToDescription,
          inLanguage: input.lang,
          step: input.howToSteps.map((s) => ({
            '@type': 'HowToStep',
            name: s.name,
            text: s.text,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: input.lang,
          mainEntity: input.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };
    jsonLdScript.textContent = JSON.stringify(graph);
  }
}
