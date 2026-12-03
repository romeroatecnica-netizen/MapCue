export const SUPPORTED_LANGUAGES = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

export type LegalPageKey = 'about' | 'privacy' | 'cookies' | 'legal' | 'contact';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export interface TranslationDictionary {
  langCode: LanguageCode;
  dir: 'ltr' | 'rtl';
  seo: {
    title: string;
    description: string;
    howToName: string;
    howToDescription: string;
  };
  nav: {
    builder: string;
    workflow: string;
    guide: string;
    faq: string;
    languageLabel: string;
  };
  hero: {
    h1: string;
    subtitle: string;
    presetLabel: string;
    presets: {
      commuteFantasy: string;
      scavengerHunt: string;
      accommodationGuide: string;
      urbanMeetup: string;
    };
  };
  controls: {
    themeSection: string;
    themes: {
      fantasy: { name: string; desc: string };
      editorial: { name: string; desc: string };
      blueprint: { name: string; desc: string };
      accommodation: { name: string; desc: string };
      vintage: { name: string; desc: string };
    };
    modeSection: string;
    modes: {
      route: string;
      zone: string;
      points: string;
    };
    detailsSection: string;
    mapTitleLabel: string;
    mapSubtitleLabel: string;
    zoneLabel: string;
    distanceLabel: string;
    durationLabel: string;
    googleMapsLabel: string;
    googleMapsPlaceholder: string;
    syncBaseMapBtn: string;
    syncingBtn: string;
    fitBoundsBtn: string;
    zoomInBtn: string;
    zoomOutBtn: string;
    geocodeError: string;
    openGoogleSearch: string;
    openGoogleRoute: string;
    layersSection: string;
    layers: {
      showBaseTiles: string;
      showPath: string;
      showCompass: string;
      showNotes: string;
      showMetrics: string;
      showLegend: string;
    };
    stopsSection: string;
    addStop: string;
    clickToPlaceHint: string;
    placingActive: string;
    placeOnMapBtn: string;
    stopNameLabel: string;
    stopIconLabel: string;
    stopNoteLabel: string;
    stopGoogleRefLabel: string;
    stopGoogleRefPlaceholder: string;
    syncStopBtn: string;
    openStopInMaps: string;
    stopXLabel: string;
    stopYLabel: string;
    moveUp: string;
    moveDown: string;
    deleteStop: string;
    icons: {
      start: string;
      checkpoint: string;
      landmark: string;
      food: string;
      goal: string;
    };
    storageSection: string;
    saveMapBtn: string;
    savedNotice: string;
    exportJsonBtn: string;
    importJsonBtn: string;
    resetBtn: string;
    savedLibraryTitle: string;
    noSavedMaps: string;
    loadBtn: string;
    removeSavedBtn: string;
    importError: string;
  };
  preview: {
    downloadPng: string;
    printMap: string;
    copyLink: string;
    copiedLink: string;
    shareWhatsapp: string;
    stopsCountLabel: string;
    distanceMetricLabel: string;
    durationMetricLabel: string;
    themeMetricLabel: string;
    printSummaryTitle: string;
    whatsappIntro: string;
  };
  workflow: {
    heading: string;
    subheading: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  editorial: {
    heading: string;
    intro: string;
    blocks: Array<{
      title: string;
      body: string;
    }>;
    disclaimerTitle: string;
    disclaimerText: string;
  };
  faq: {
    heading: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  affiliate: {
    heading: string;
    disclosure: string;
    viewOnAmazon: string;
    items: Array<{
      title: string;
      desc: string;
      query: string;
    }>;
  };
  consent: {
    title: string;
    message: string;
    acceptAll: string;
    essentialOnly: string;
    learnMore: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    cookiePrefs: string;
    links: Record<LegalPageKey, string>;
  };
  legalPages: Record<
    LegalPageKey,
    {
      title: string;
      paragraphs: string[];
    }
  >;
  closeLabel: string;
  canvasStrings: {
    legendTitle: string;
    scaleLabel: string;
    northLabel: string;
  };
}
