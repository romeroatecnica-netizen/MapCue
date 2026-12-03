import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  Compass,
  Copy,
  Crosshair,
  Download,
  ExternalLink,
  FolderOpen,
  Globe,
  LocateFixed,
  MapPin,
  Maximize2,
  MessageCircle,
  Navigation,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AdSenseSlot } from './components/AdSenseSlot';
import { EditorialAndAffiliate } from './components/EditorialAndAffiliate';
import { CookieConsentBanner, LegalModal } from './components/LegalAndConsent';
import { MapCanvasRenderer } from './components/MapCanvasRenderer';
import { MapCueSvg } from './components/MapCueSvg';
import { getCanonicalUrl, syncDocumentSeo } from './config/seo';
import {
  detectInitialLanguage,
  LANGUAGE_OPTIONS,
  LanguageCode,
  LegalPageKey,
  persistLanguagePreference,
  TRANSLATIONS,
} from './i18n';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsSearchUrl,
  buildStopGoogleMapsUrl,
  CANVAS_LOGICAL_HEIGHT,
  CANVAS_LOGICAL_WIDTH,
  canvasXYToLatLng,
  computeAutoViewport,
  createStopId,
  decodeMapStateFromHash,
  deleteFromLibrary,
  encodeMapStateToHash,
  exportCanvasPng,
  formatCoords,
  getPresetState,
  latLngToCanvasXY,
  loadAutosave,
  loadSavedLibrary,
  MapLayers,
  MapMode,
  MapState,
  MapStop,
  MapThemeId,
  parseGoogleMapsCoords,
  percentToCanvasXY,
  PresetId,
  resolveGoogleMapsReference,
  sanitizeMapState,
  saveAutosave,
  SavedMapRecord,
  saveToLibrary,
  StopIconType,
  THEME_PALETTES,
} from './utils/mapCueEngine';

const CONSENT_STORAGE_KEY = 'mapcue_cookie_consent_v1';

export default function App() {
  const initialHash = useMemo(
    () => (typeof window !== 'undefined' ? decodeMapStateFromHash(window.location.hash) : null),
    []
  );

  const [lang, setLang] = useState<LanguageCode>(() => detectInitialLanguage(initialHash?.lang));
  const t = TRANSLATIONS[lang];

  const [mapState, setMapState] = useState<MapState>(() => {
    if (initialHash?.state) return initialHash.state;
    const saved = typeof window !== 'undefined' ? loadAutosave(lang) : null;
    if (saved) return saved;
    return getPresetState('commuteFantasy', lang);
  });

  const [activeStopId, setActiveStopId] = useState<string | null>(
    () => mapState.stops[0]?.id ?? null
  );
  const [isPlacingMode, setIsPlacingMode] = useState(false);
  const [syncingBase, setSyncingBase] = useState(false);
  const [syncingStopId, setSyncingStopId] = useState<string | null>(null);
  const [geocodeErrorMsg, setGeocodeErrorMsg] = useState(false);

  const [copiedLink, setCopiedLink] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [importError, setImportError] = useState(false);
  const [savedLibrary, setSavedLibrary] = useState<SavedMapRecord[]>(() =>
    typeof window !== 'undefined' ? loadSavedLibrary(lang) : []
  );

  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageKey | null>(null);
  const [consentStatus, setConsentStatus] = useState<'all' | 'essential' | null>(() => {
    try {
      const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      return stored === 'all' || stored === 'essential' ? stored : null;
    } catch {
      return null;
    }
  });
  const [showConsentBanner, setShowConsentBanner] = useState<boolean>(() => consentStatus === null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCanvasReady = useCallback((canvas: HTMLCanvasElement | null) => {
    canvasRef.current = canvas;
  }, []);

  useEffect(() => {
    syncDocumentSeo({
      lang,
      dir: t.dir,
      title: t.seo.title,
      description: t.seo.description,
      howToName: t.seo.howToName,
      howToDescription: t.seo.howToDescription,
      howToSteps: [
        { name: t.workflow.step1Title, text: t.workflow.step1Desc },
        { name: t.workflow.step2Title, text: t.workflow.step2Desc },
        { name: t.workflow.step3Title, text: t.workflow.step3Desc },
      ],
      faqs: t.faq.items,
    });
  }, [lang, t]);

  useEffect(() => {
    saveAutosave(mapState);
  }, [mapState]);

  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeMapStateFromHash(window.location.hash);
      if (decoded?.state) {
        setMapState(decoded.state);
        setActiveStopId(decoded.state.stops[0]?.id ?? null);
        if (decoded.lang) {
          setLang(decoded.lang);
          persistLanguagePreference(decoded.lang);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLang(nextLang);
    persistLanguagePreference(nextLang);
    try {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history errors
    }
  };

  const applyPreset = (presetId: PresetId) => {
    const next = getPresetState(presetId, lang);
    setMapState(next);
    setActiveStopId(next.stops[0]?.id ?? null);
    setIsPlacingMode(false);
    setGeocodeErrorMsg(false);
  };

  const updateLayer = (key: keyof MapLayers, value: boolean) => {
    setMapState((prev) => ({
      ...prev,
      layers: { ...prev.layers, [key]: value },
    }));
  };

  const handleBaseGoogleMapsChange = (val: string) => {
    setGeocodeErrorMsg(false);
    const direct = parseGoogleMapsCoords(val);
    setMapState((prev) => ({
      ...prev,
      googleMapsQuery: val,
      ...(direct
        ? {
            centerLat: direct.lat,
            centerLng: direct.lng,
            zoom: direct.zoom ? Math.max(3, Math.min(18, direct.zoom)) : prev.zoom,
          }
        : {}),
    }));
  };

  const handleSyncBaseMap = async () => {
    const query = mapState.googleMapsQuery.trim();
    if (!query) return;
    setSyncingBase(true);
    setGeocodeErrorMsg(false);
    const resolved = await resolveGoogleMapsReference(query);
    setSyncingBase(false);
    if (!resolved) {
      setGeocodeErrorMsg(true);
      return;
    }
    setMapState((prev) => ({
      ...prev,
      centerLat: resolved.lat,
      centerLng: resolved.lng,
      zoom: resolved.zoom ? Math.max(3, Math.min(18, resolved.zoom)) : Math.max(prev.zoom, 14),
    }));
  };

  const handleFitBounds = () => {
    setMapState((prev) => {
      const view = computeAutoViewport(prev.stops, {
        lat: prev.centerLat,
        lng: prev.centerLng,
        zoom: prev.zoom,
      });
      return {
        ...prev,
        centerLat: view.centerLat,
        centerLng: view.centerLng,
        zoom: view.zoom,
      };
    });
  };

  const handleZoom = (delta: -1 | 1) => {
    setMapState((prev) => ({
      ...prev,
      zoom: Math.max(3, Math.min(18, prev.zoom + delta)),
    }));
  };

  const handleAddStop = () => {
    if (mapState.stops.length >= 14) return;
    const count = mapState.stops.length + 1;
    const xPct = Math.min(86, 22 + ((count * 13) % 58));
    const yPct = Math.min(80, 26 + ((count * 17) % 48));
    const { px, py } = percentToCanvasXY(xPct, yPct);
    const geo = canvasXYToLatLng(px, py, mapState.centerLat, mapState.centerLng, mapState.zoom);
    const lat = Number(geo.lat.toFixed(6));
    const lng = Number(geo.lng.toFixed(6));

    const newStop: MapStop = {
      id: createStopId(),
      name: `${t.controls.icons.checkpoint.split('/')[0].trim()} ${count}`,
      icon: 'checkpoint',
      x: xPct,
      y: yPct,
      lat,
      lng,
      googleMapsRef: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
      note: '',
    };
    setMapState((prev) => ({
      ...prev,
      stops: [...prev.stops, newStop],
    }));
    setActiveStopId(newStop.id);
  };

  const updateStop = (id: string, patch: Partial<MapStop>) => {
    setMapState((prev) => ({
      ...prev,
      stops: prev.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const applyResolvedGeoToStop = (stopId: string, lat: number, lng: number, refStr?: string) => {
    setMapState((prev) => {
      const nextStops = prev.stops.map((s) =>
        s.id === stopId
          ? {
              ...s,
              lat: Number(lat.toFixed(6)),
              lng: Number(lng.toFixed(6)),
              googleMapsRef:
                refStr ?? `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`,
            }
          : s
      );

      // Check if stop lies outside current canvas frame; if so, fit viewport cleanly
      const projected = latLngToCanvasXY(lat, lng, prev.centerLat, prev.centerLng, prev.zoom);
      const outOfView =
        projected.px < 60 ||
        projected.px > CANVAS_LOGICAL_WIDTH - 60 ||
        projected.py < 115 ||
        projected.py > CANVAS_LOGICAL_HEIGHT - 85;

      if (outOfView) {
        const view = computeAutoViewport(nextStops, {
          lat,
          lng,
          zoom: prev.zoom,
        });
        return {
          ...prev,
          centerLat: view.centerLat,
          centerLng: view.centerLng,
          zoom: view.zoom,
          stops: nextStops,
        };
      }

      return {
        ...prev,
        stops: nextStops,
      };
    });
  };

  const handleStopGoogleRefChange = (stopId: string, val: string) => {
    setGeocodeErrorMsg(false);
    const direct = parseGoogleMapsCoords(val);
    if (direct) {
      applyResolvedGeoToStop(stopId, direct.lat, direct.lng, val);
    } else {
      updateStop(stopId, { googleMapsRef: val });
    }
  };

  const handleSyncStopLocation = async (stop: MapStop) => {
    const query = (stop.googleMapsRef || stop.name).trim();
    if (!query) return;
    setSyncingStopId(stop.id);
    setGeocodeErrorMsg(false);
    const resolved = await resolveGoogleMapsReference(query);
    setSyncingStopId(null);
    if (!resolved) {
      setGeocodeErrorMsg(true);
      return;
    }
    applyResolvedGeoToStop(stop.id, resolved.lat, resolved.lng, stop.googleMapsRef);
  };

  const moveStop = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= mapState.stops.length) return;
    setMapState((prev) => {
      const next = [...prev.stops];
      const [removed] = next.splice(index, 1);
      next.splice(target, 0, removed);
      return { ...prev, stops: next };
    });
  };

  const deleteStop = (id: string) => {
    if (mapState.stops.length <= 1) return;
    setMapState((prev) => {
      const next = prev.stops.filter((s) => s.id !== id);
      if (activeStopId === id) {
        setActiveStopId(next[0]?.id ?? null);
      }
      return { ...prev, stops: next };
    });
  };

  const handlePlaceStopOnCanvas = (coords: {
    xPct: number;
    yPct: number;
    lat: number;
    lng: number;
  }) => {
    const targetId = activeStopId || mapState.stops[0]?.id;
    if (!targetId) return;
    updateStop(targetId, {
      x: coords.xPct,
      y: coords.yPct,
      lat: coords.lat,
      lng: coords.lng,
      googleMapsRef: `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`,
    });
    setIsPlacingMode(false);
  };

  const handleSliderReposition = (stop: MapStop, nextXPct: number, nextYPct: number) => {
    const { px, py } = percentToCanvasXY(nextXPct, nextYPct);
    const geo = canvasXYToLatLng(px, py, mapState.centerLat, mapState.centerLng, mapState.zoom);
    const lat = Number(geo.lat.toFixed(6));
    const lng = Number(geo.lng.toFixed(6));
    updateStop(stop.id, {
      x: nextXPct,
      y: nextYPct,
      lat,
      lng,
      googleMapsRef: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    });
  };

  const buildShareUrl = (): string => {
    const hash = encodeMapStateToHash(mapState, lang);
    const base = getCanonicalUrl(lang);
    return `${base}${hash}`;
  };

  const handleCopyShareLink = async () => {
    const shareUrl = buildShareUrl();
    const hashOnly = encodeMapStateToHash(mapState, lang);
    try {
      window.history.replaceState(null, '', hashOnly);
    } catch {
      // Ignore
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleShareWhatsapp = () => {
    const shareUrl = buildShareUrl();
    const stopsSummary = mapState.stops
      .map((s, i) => `${i + 1}. ${s.name}${s.note ? ` (${s.note})` : ''}`)
      .join('\n');
    const text = `${t.preview.whatsappIntro}\n\n*${mapState.title}*\n${stopsSummary}\n\n${shareUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadPng = () => {
    if (!canvasRef.current) return;
    exportCanvasPng(canvasRef.current, mapState.title);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveToLibrary = () => {
    const updated = saveToLibrary(mapState);
    setSavedLibrary(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleDeleteFromLibrary = (id: string) => {
    setSavedLibrary(deleteFromLibrary(id));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ v: 1, lang, state: mapState }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mapcue-backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawState = parsed?.state ? parsed.state : parsed;
        const clean = sanitizeMapState(rawState, lang);
        setMapState(clean);
        setActiveStopId(clean.stops[0]?.id ?? null);
        setImportError(false);
      } catch {
        setImportError(true);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveConsent = (choice: 'all' | 'essential') => {
    setConsentStatus(choice);
    setShowConsentBanner(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore
    }
  };

  const themeOrder: MapThemeId[] = ['fantasy', 'editorial', 'blueprint', 'accommodation', 'vintage'];
  const modeOrder: MapMode[] = ['route', 'zone', 'points'];
  const iconOrder: StopIconType[] = ['start', 'checkpoint', 'landmark', 'food', 'goal'];

  const googleSearchUrl = buildGoogleMapsSearchUrl(mapState);
  const googleRouteUrl = buildGoogleMapsDirectionsUrl(mapState);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 py-4">
          <a
            href="#builder"
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <Compass className="h-5 w-5 text-[#1E40AF]" />
            <span>MapCue</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#builder"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.builder}
            </a>
            <a
              href="#workflow"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.workflow}
            </a>
            <a
              href="#guide"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.guide}
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.faq}
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Globe className="h-4 w-4 text-slate-500 hidden sm:block" aria-hidden="true" />
            <label htmlFor="lang-select" className="sr-only">
              {t.nav.languageLabel}
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-800 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-8">
        {/* Hero & Quick 1-Click Presets */}
        <section className="no-print space-y-5">
          <div className="max-w-4xl space-y-2.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance]">
              {t.hero.h1}
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              {t.hero.presetLabel}:
            </span>
            {(
              [
                'commuteFantasy',
                'scavengerHunt',
                'accommodationGuide',
                'urbanMeetup',
              ] as PresetId[]
            ).map((presetKey) => (
              <button
                key={presetKey}
                type="button"
                onClick={() => applyPreset(presetKey)}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                {t.hero.presets[presetKey]}
              </button>
            ))}
          </div>
        </section>

        {/* Main 2-Column Map Builder Workspace */}
        <section id="builder" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Controls & Stops Editor */}
          <div className="no-print lg:col-span-5 space-y-5">
            {/* 1. Theme Aesthetic Selector */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
              <h2 className="text-sm font-bold text-slate-900">{t.controls.themeSection}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {themeOrder.map((themeId) => {
                  const active = mapState.theme === themeId;
                  const pal = THEME_PALETTES[themeId];
                  const meta = t.controls.themes[themeId];
                  return (
                    <button
                      key={themeId}
                      type="button"
                      onClick={() => setMapState((p) => ({ ...p, theme: themeId }))}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-start transition-colors ${
                        active
                          ? 'border-[#1E40AF] bg-blue-50/50'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-8 w-8 rounded-lg border shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${pal.bgStart}, ${pal.bgEnd})`,
                          borderColor: pal.border,
                        }}
                      >
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: pal.accent }}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-slate-900 truncate">
                          {meta.name}
                        </span>
                        <span className="block text-xs text-slate-500 truncate">{meta.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Mode & 3. Map Details & Google Maps Base Sync */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="space-y-2.5">
                <h2 className="text-sm font-bold text-slate-900">{t.controls.modeSection}</h2>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 p-1">
                  {modeOrder.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMapState((p) => ({ ...p, mode: m }))}
                      className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                        mapState.mode === m
                          ? 'bg-white text-[#1E40AF] shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.controls.modes[m]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3">
                <h2 className="text-sm font-bold text-slate-900">{t.controls.detailsSection}</h2>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.controls.mapTitleLabel}
                  </label>
                  <input
                    type="text"
                    value={mapState.title}
                    maxLength={90}
                    onChange={(e) => setMapState((p) => ({ ...p, title: e.target.value }))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.controls.mapSubtitleLabel}
                  </label>
                  <input
                    type="text"
                    value={mapState.subtitle}
                    maxLength={140}
                    onChange={(e) => setMapState((p) => ({ ...p, subtitle: e.target.value }))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.controls.zoneLabel}
                    </label>
                    <input
                      type="text"
                      value={mapState.zoneLabel}
                      maxLength={60}
                      onChange={(e) => setMapState((p) => ({ ...p, zoneLabel: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.controls.distanceLabel}
                    </label>
                    <input
                      type="text"
                      value={mapState.distanceText}
                      maxLength={28}
                      onChange={(e) => setMapState((p) => ({ ...p, distanceText: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.controls.durationLabel}
                    </label>
                    <input
                      type="text"
                      value={mapState.durationText}
                      maxLength={28}
                      onChange={(e) => setMapState((p) => ({ ...p, durationText: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Google Maps Base Map Reference & Sync */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      {t.controls.googleMapsLabel}
                    </label>
                    <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                      {formatCoords(mapState.centerLat, mapState.centerLng)} · Z{mapState.zoom}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={mapState.googleMapsQuery}
                      maxLength={260}
                      placeholder={t.controls.googleMapsPlaceholder}
                      onChange={(e) => handleBaseGoogleMapsChange(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSyncBaseMap();
                        }
                      }}
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={syncingBase}
                      onClick={handleSyncBaseMap}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      <LocateFixed className="h-3.5 w-3.5" />
                      <span>{syncingBase ? t.controls.syncingBtn : t.controls.syncBaseMapBtn}</span>
                    </button>
                  </div>
                  {geocodeErrorMsg && (
                    <p className="text-xs font-medium text-rose-600">{t.controls.geocodeError}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={googleSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{t.controls.openGoogleSearch}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={googleRouteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>{t.controls.openGoogleRoute}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 4. Layer Toggles */}
              <div className="border-t border-slate-200 pt-4 space-y-2">
                <h2 className="text-sm font-bold text-slate-900">{t.controls.layersSection}</h2>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      'showBaseTiles',
                      'showPath',
                      'showCompass',
                      'showNotes',
                      'showMetrics',
                      'showLegend',
                    ] as Array<keyof MapLayers>
                  ).map((layerKey) => (
                    <label
                      key={layerKey}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={mapState.layers[layerKey]}
                        onChange={(e) => updateLayer(layerKey, e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-[#1E40AF] focus:ring-[#1E40AF]"
                      />
                      <span>{t.controls.layers[layerKey]}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. Waypoints / Stops Editor (with per-stop Google Maps correspondence) */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-slate-900">{t.controls.stopsSection}</h2>
                <button
                  type="button"
                  onClick={handleAddStop}
                  disabled={mapState.stops.length >= 14}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-900 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t.controls.addStop}</span>
                </button>
              </div>

              <p className="text-xs text-slate-500">{t.controls.clickToPlaceHint}</p>

              <div className="space-y-3">
                {mapState.stops.map((stop, idx) => {
                  const isSelected = stop.id === activeStopId;
                  const isSyncingThis = syncingStopId === stop.id;
                  const stopMapsHref = buildStopGoogleMapsUrl(stop, mapState.zoneLabel);
                  const visualPos = latLngToCanvasXY(
                    stop.lat ?? mapState.centerLat,
                    stop.lng ?? mapState.centerLng,
                    mapState.centerLat,
                    mapState.centerLng,
                    mapState.zoom
                  );
                  const sliderX =
                    typeof stop.lat === 'number'
                      ? Math.min(96, Math.max(4, Math.round(((visualPos.px - 90) / (CANVAS_LOGICAL_WIDTH - 180)) * 100)))
                      : stop.x;
                  const sliderY =
                    typeof stop.lng === 'number'
                      ? Math.min(92, Math.max(8, Math.round(((visualPos.py - 128) / (CANVAS_LOGICAL_HEIGHT - 233)) * 100)))
                      : stop.y;

                  return (
                    <div
                      key={stop.id}
                      onClick={() => setActiveStopId(stop.id)}
                      className={`rounded-xl border p-3.5 space-y-2.5 transition-colors ${
                        isSelected
                          ? 'border-[#1E40AF] bg-blue-50/35'
                          : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-xs font-bold text-[#1E40AF] tabular-nums">
                            #{idx + 1}
                          </span>
                          {typeof stop.lat === 'number' && typeof stop.lng === 'number' && (
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums truncate">
                              {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveStopId(stop.id);
                              setIsPlacingMode((v) => (isSelected ? !v : true));
                            }}
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                              isSelected && isPlacingMode
                                ? 'bg-amber-600 text-white'
                                : 'bg-white border border-slate-300 text-slate-700 hover:border-[#D97706]'
                            }`}
                          >
                            <Crosshair className="h-3 w-3" />
                            <span>{t.controls.placeOnMapBtn}</span>
                          </button>
                          <button
                            type="button"
                            title={t.controls.moveUp}
                            disabled={idx === 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              moveStop(idx, -1);
                            }}
                            className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-slate-900 disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title={t.controls.moveDown}
                            disabled={idx === mapState.stops.length - 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              moveStop(idx, 1);
                            }}
                            className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-slate-900 disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title={t.controls.deleteStop}
                            disabled={mapState.stops.length <= 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteStop(stop.id);
                            }}
                            className="rounded-md border border-slate-200 bg-white p-1 text-rose-600 hover:bg-rose-50 disabled:opacity-35"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                            {t.controls.stopNameLabel}
                          </label>
                          <input
                            type="text"
                            value={stop.name}
                            maxLength={64}
                            onChange={(e) => updateStop(stop.id, { name: e.target.value })}
                            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                            {t.controls.stopIconLabel}
                          </label>
                          <select
                            value={stop.icon}
                            onChange={(e) =>
                              updateStop(stop.id, { icon: e.target.value as StopIconType })
                            }
                            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                          >
                            {iconOrder.map((ic) => (
                              <option key={ic} value={ic}>
                                {t.controls.icons[ic]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Per-Stop Google Maps Reference & Sync */}
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <label className="block text-[11px] font-semibold text-slate-600">
                            {t.controls.stopGoogleRefLabel}
                          </label>
                          <a
                            href={stopMapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1E40AF] hover:underline whitespace-nowrap"
                          >
                            <span>{t.controls.openStopInMaps}</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </div>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={stop.googleMapsRef ?? ''}
                            maxLength={260}
                            placeholder={t.controls.stopGoogleRefPlaceholder}
                            onChange={(e) => handleStopGoogleRefChange(stop.id, e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleSyncStopLocation(stop);
                              }
                            }}
                            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={isSyncingThis}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleSyncStopLocation(stop);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 hover:border-[#059669] hover:text-[#059669] disabled:opacity-50 whitespace-nowrap shrink-0"
                          >
                            <LocateFixed className="h-3 w-3" />
                            <span>{isSyncingThis ? t.controls.syncingBtn : t.controls.syncStopBtn}</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                          {t.controls.stopNoteLabel}
                        </label>
                        <input
                          type="text"
                          value={stop.note}
                          maxLength={96}
                          onChange={(e) => updateStop(stop.id, { note: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                          <span className="shrink-0">{t.controls.stopXLabel}</span>
                          <input
                            type="range"
                            min={4}
                            max={96}
                            value={sliderX}
                            onChange={(e) =>
                              handleSliderReposition(stop, Number(e.target.value), sliderY)
                            }
                            className="w-full accent-[#1E40AF]"
                          />
                          <span className="font-mono tabular-nums w-7 text-end">{sliderX}</span>
                        </label>
                        <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
                          <span className="shrink-0">{t.controls.stopYLabel}</span>
                          <input
                            type="range"
                            min={8}
                            max={92}
                            value={sliderY}
                            onChange={(e) =>
                              handleSliderReposition(stop, sliderX, Number(e.target.value))
                            }
                            className="w-full accent-[#1E40AF]"
                          />
                          <span className="font-mono tabular-nums w-7 text-end">{sliderY}</span>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6. Local Storage Library & JSON Export / Import */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-sm font-bold text-slate-900">{t.controls.storageSection}</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSaveToLibrary}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                >
                  {savedNotice ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                  <span>{savedNotice ? t.controls.savedNotice : t.controls.saveMapBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t.controls.exportJsonBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{t.controls.importJsonBtn}</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportJson}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => applyPreset('commuteFantasy')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.controls.resetBtn}</span>
                </button>
              </div>

              {importError && (
                <p className="text-xs font-medium text-rose-600">{t.controls.importError}</p>
              )}

              <div className="border-t border-slate-200 pt-3 space-y-2">
                <h3 className="text-xs font-bold text-slate-700">
                  {t.controls.savedLibraryTitle}
                </h3>
                {savedLibrary.length === 0 ? (
                  <p className="text-xs text-slate-500">{t.controls.noSavedMaps}</p>
                ) : (
                  <ul className="space-y-2 max-h-48 overflow-y-auto">
                    {savedLibrary.map((rec) => (
                      <li
                        key={rec.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-slate-900 truncate">{rec.state.title}</p>
                          <p className="text-[11px] text-slate-500 tabular-nums">
                            {rec.state.stops.length} {t.preview.stopsCountLabel} ·{' '}
                            {t.controls.themes[rec.state.theme].name}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setMapState(rec.state);
                              setActiveStopId(rec.state.stops[0]?.id ?? null);
                            }}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF]"
                          >
                            <FolderOpen className="h-3 w-3" />
                            <span>{t.controls.loadBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteFromLibrary(rec.id)}
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50"
                          >
                            {t.controls.removeSavedBtn}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Live Canvas Preview, Viewport Zoom/Fit, Export & Print Summary */}
          <div className="lg:col-span-7 lg:sticky lg:top-6 space-y-4">
            {/* Viewport Framing Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2">
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                {formatCoords(mapState.centerLat, mapState.centerLng)} · Z{mapState.zoom}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleZoom(-1)}
                  disabled={mapState.zoom <= 3}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                  <span>{t.controls.zoomOutBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleZoom(1)}
                  disabled={mapState.zoom >= 18}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>{t.controls.zoomInBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleFitBounds}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E40AF] hover:border-[#1E40AF] whitespace-nowrap"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>{t.controls.fitBoundsBtn}</span>
                </button>
              </div>
            </div>

            {isPlacingMode && (
              <div className="no-print flex items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-amber-900">
                <span className="flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-[#D97706] shrink-0" />
                  <span>{t.controls.placingActive}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlacingMode(false)}
                  className="text-xs underline underline-offset-2"
                >
                  {t.closeLabel}
                </button>
              </div>
            )}

            <MapCanvasRenderer
              state={mapState}
              activeStopId={activeStopId}
              isPlacingMode={isPlacingMode}
              onPlaceStop={handlePlaceStopOnCanvas}
              onCanvasReady={handleCanvasReady}
              canvasStrings={t.canvasStrings}
              iconLabels={t.controls.icons}
            />

            {/* Tabular-nums Summary Metrics & Export / Share Bar */}
            <div className="no-print rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="block text-xs text-slate-500">
                    {t.preview.stopsCountLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {mapState.stops.length}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">
                    {t.preview.distanceMetricLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {mapState.distanceText || '—'}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">
                    {t.preview.durationMetricLabel}
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {mapState.durationText || '—'}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-slate-500">
                    {t.preview.themeMetricLabel}
                  </span>
                  <span className="block text-sm font-bold text-[#1E40AF] truncate pt-0.5">
                    {t.controls.themes[mapState.theme].name}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.preview.downloadPng}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1E40AF] px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedLink ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copiedLink ? t.preview.copiedLink : t.preview.copyLink}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareWhatsapp}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.preview.shareWhatsapp}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Printer className="h-4 w-4" />
                  <span>{t.preview.printMap}</span>
                </button>
              </div>
            </div>

            {/* Clean Print-Only Waypoints & Notes Sheet (visible on @media print) */}
            <div className="hidden print-only rounded-xl border border-slate-300 bg-white p-4 mt-4">
              <div className="flex items-baseline justify-between border-b border-slate-300 pb-2 mb-3">
                <h2 className="text-base font-bold text-slate-900">
                  {t.preview.printSummaryTitle} — {mapState.title}
                </h2>
                <span className="font-mono text-xs text-slate-700 tabular-nums">
                  {[mapState.zoneLabel, mapState.distanceText, mapState.durationText]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              </div>
              <ol className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-800">
                {mapState.stops.map((stop, idx) => (
                  <li key={stop.id} className="flex items-start gap-2">
                    <span className="font-mono font-bold tabular-nums">{idx + 1}.</span>
                    <div>
                      <span className="font-bold">{stop.name}</span>
                      {typeof stop.lat === 'number' && typeof stop.lng === 'number' && (
                        <span className="font-mono text-[10px] text-slate-500 ml-1 tabular-nums">
                          ({stop.lat.toFixed(4)}, {stop.lng.toFixed(4)})
                        </span>
                      )}
                      {stop.note && <span className="text-slate-600"> — {stop.note}</span>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Static Deterministic Workflow SVG */}
        <MapCueSvg
          heading={t.workflow.heading}
          subheading={t.workflow.subheading}
          step1Title={t.workflow.step1Title}
          step1Desc={t.workflow.step1Desc}
          step2Title={t.workflow.step2Title}
          step2Desc={t.workflow.step2Desc}
          step3Title={t.workflow.step3Title}
          step3Desc={t.workflow.step3Desc}
        />

        {/* Reserved AdSense Slot 1 (between Builder/Workflow and SEO Guide, zero CLS) */}
        <AdSenseSlot slotId="8124903101" consentStatus={consentStatus} />

        {/* Editorial SEO Guide, FAQ, Disclaimer & Affiliate Gear */}
        <EditorialAndAffiliate t={t} />

        {/* Reserved AdSense Slot 2 (bottom before footer, zero CLS) */}
        <AdSenseSlot slotId="8124903102" consentStatus={consentStatus} />
      </main>

      {/* Footer with Legal & Trust Links */}
      <footer className="no-print border-t border-slate-200 bg-white mt-8">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-slate-900">MapCue</p>
            <p className="text-xs text-slate-500">{t.footer.tagline}</p>
            <p className="text-xs text-slate-400">{t.footer.copyright}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
            {(['about', 'privacy', 'cookies', 'legal', 'contact'] as LegalPageKey[]).map(
              (pageKey) => (
                <button
                  key={pageKey}
                  type="button"
                  onClick={() => setActiveLegalPage(pageKey)}
                  className="hover:text-[#1E40AF] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  {t.footer.links[pageKey]}
                </button>
              )
            )}
            <button
              type="button"
              onClick={() => setShowConsentBanner(true)}
              className="text-slate-500 hover:text-slate-900 underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {t.footer.cookiePrefs}
            </button>
          </div>
        </div>
      </footer>

      {/* Legal Modal & GDPR Cookie Consent Banner */}
      <LegalModal
        activePage={activeLegalPage}
        onClose={() => setActiveLegalPage(null)}
        t={t}
      />
      <CookieConsentBanner
        visible={showConsentBanner}
        onAcceptAll={() => handleSaveConsent('all')}
        onEssentialOnly={() => handleSaveConsent('essential')}
        onOpenCookiesPage={() => setActiveLegalPage('cookies')}
        t={t}
      />
    </div>
  );
}
