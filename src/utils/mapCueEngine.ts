import { LanguageCode, isSupportedLanguage } from '../i18n';

export type MapThemeId = 'fantasy' | 'editorial' | 'blueprint' | 'accommodation' | 'vintage';
export type MapMode = 'route' | 'zone' | 'points';
export type StopIconType = 'start' | 'checkpoint' | 'landmark' | 'food' | 'goal';
export type PresetId = 'commuteFantasy' | 'scavengerHunt' | 'accommodationGuide' | 'urbanMeetup';

export const CANVAS_LOGICAL_WIDTH = 1200;
export const CANVAS_LOGICAL_HEIGHT = 750;

export interface MapStop {
  id: string;
  name: string;
  icon: StopIconType;
  x: number; // 5..95 (%) fallback when no lat/lng
  y: number; // 12..88 (%) fallback when no lat/lng
  lat?: number;
  lng?: number;
  googleMapsRef?: string;
  note: string;
}

export interface MapLayers {
  showBaseTiles: boolean;
  showPath: boolean;
  showCompass: boolean;
  showNotes: boolean;
  showMetrics: boolean;
  showLegend: boolean;
}

export interface MapState {
  theme: MapThemeId;
  mode: MapMode;
  title: string;
  subtitle: string;
  zoneLabel: string;
  distanceText: string;
  durationText: string;
  googleMapsQuery: string;
  centerLat: number;
  centerLng: number;
  zoom: number;
  layers: MapLayers;
  stops: MapStop[];
}

export interface SavedMapRecord {
  id: string;
  savedAt: string;
  state: MapState;
}

export interface ThemePalette {
  id: MapThemeId;
  bgStart: string;
  bgEnd: string;
  surface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  secondary: string;
  border: string;
  grid: string;
  water: string;
  landFeature: string;
  badgeText: string;
}

export const THEME_PALETTES: Record<MapThemeId, ThemePalette> = {
  fantasy: {
    id: 'fantasy',
    bgStart: '#F5E9CE',
    bgEnd: '#E5CFA0',
    surface: '#FBF3DF',
    ink: '#2C1E12',
    mutedInk: '#6B4F32',
    accent: '#9A3412',
    secondary: '#3F6212',
    border: '#7C5A34',
    grid: 'rgba(124, 90, 52, 0.14)',
    water: 'rgba(96, 134, 148, 0.25)',
    landFeature: 'rgba(110, 82, 48, 0.24)',
    badgeText: '#FEF9EE',
  },
  editorial: {
    id: 'editorial',
    bgStart: '#F8FAFC',
    bgEnd: '#EEF2F7',
    surface: '#FFFFFF',
    ink: '#0F172A',
    mutedInk: '#475569',
    accent: '#1E40AF',
    secondary: '#059669',
    border: '#CBD5E1',
    grid: 'rgba(148, 163, 184, 0.22)',
    water: 'rgba(147, 197, 253, 0.35)',
    landFeature: 'rgba(16, 185, 129, 0.12)',
    badgeText: '#FFFFFF',
  },
  blueprint: {
    id: 'blueprint',
    bgStart: '#0F294A',
    bgEnd: '#163A66',
    surface: '#112E52',
    ink: '#F8FAFC',
    mutedInk: '#BAE6FD',
    accent: '#38BDF8',
    secondary: '#FBBF24',
    border: '#60A5FA',
    grid: 'rgba(147, 197, 253, 0.18)',
    water: 'rgba(56, 189, 248, 0.14)',
    landFeature: 'rgba(186, 230, 253, 0.12)',
    badgeText: '#0F172A',
  },
  accommodation: {
    id: 'accommodation',
    bgStart: '#FFFBEB',
    bgEnd: '#FEF3C7',
    surface: '#FFFFFF',
    ink: '#451A03',
    mutedInk: '#78350F',
    accent: '#D97706',
    secondary: '#059669',
    border: '#F59E0B',
    grid: 'rgba(217, 119, 6, 0.12)',
    water: 'rgba(56, 189, 248, 0.22)',
    landFeature: 'rgba(5, 150, 105, 0.14)',
    badgeText: '#FFFFFF',
  },
  vintage: {
    id: 'vintage',
    bgStart: '#EDE7D6',
    bgEnd: '#D6CBB2',
    surface: '#F6F1E4',
    ink: '#292524',
    mutedInk: '#57534E',
    accent: '#881337',
    secondary: '#3F6212',
    border: '#78716C',
    grid: 'rgba(87, 83, 78, 0.16)',
    water: 'rgba(120, 148, 142, 0.26)',
    landFeature: 'rgba(63, 98, 18, 0.16)',
    badgeText: '#FAF7F0',
  },
};

export function createStopId(): string {
  return `st_${Math.random().toString(36).slice(2, 8)}`;
}

// ==========================================
// Web Mercator Geo Projection Math
// ==========================================

export function clampLat(lat: number): number {
  return Math.max(-85, Math.min(85, lat));
}

export function normalizeLng(lng: number): number {
  let v = lng;
  while (v > 180) v -= 360;
  while (v < -180) v += 360;
  return v;
}

export function latLngToWorldPixel(lat: number, lng: number, zoom: number): { x: number; y: number } {
  const scale = 256 * Math.pow(2, zoom);
  const safeLat = clampLat(lat);
  const x = ((normalizeLng(lng) + 180) / 360) * scale;
  const sinLat = Math.sin((safeLat * Math.PI) / 180);
  const clampedSin = Math.max(-0.9999, Math.min(0.9999, sinLat));
  const y = (0.5 - Math.log((1 + clampedSin) / (1 - clampedSin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

export function worldPixelToLatLng(worldX: number, worldY: number, zoom: number): { lat: number; lng: number } {
  const scale = 256 * Math.pow(2, zoom);
  const lng = normalizeLng((worldX / scale) * 360 - 180);
  const n = Math.PI - (2 * Math.PI * worldY) / scale;
  const lat = clampLat((180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))));
  return { lat, lng };
}

export function latLngToCanvasXY(
  lat: number,
  lng: number,
  centerLat: number,
  centerLng: number,
  zoom: number
): { px: number; py: number } {
  const center = latLngToWorldPixel(centerLat, centerLng, zoom);
  const pt = latLngToWorldPixel(lat, lng, zoom);
  return {
    px: CANVAS_LOGICAL_WIDTH / 2 + (pt.x - center.x),
    py: CANVAS_LOGICAL_HEIGHT / 2 + (pt.y - center.y),
  };
}

export function canvasXYToLatLng(
  px: number,
  py: number,
  centerLat: number,
  centerLng: number,
  zoom: number
): { lat: number; lng: number } {
  const center = latLngToWorldPixel(centerLat, centerLng, zoom);
  const worldX = center.x + (px - CANVAS_LOGICAL_WIDTH / 2);
  const worldY = center.y + (py - CANVAS_LOGICAL_HEIGHT / 2);
  return worldPixelToLatLng(worldX, worldY, zoom);
}

export function percentToCanvasXY(xPct: number, yPct: number): { px: number; py: number } {
  const padX = 90;
  const topY = 128;
  const bottomY = CANVAS_LOGICAL_HEIGHT - 105;
  const usableW = CANVAS_LOGICAL_WIDTH - padX * 2;
  const usableH = bottomY - topY;
  return {
    px: padX + (xPct / 100) * usableW,
    py: topY + (yPct / 100) * usableH,
  };
}

export function canvasXYToPercent(px: number, py: number): { x: number; y: number } {
  const padX = 90;
  const topY = 128;
  const bottomY = CANVAS_LOGICAL_HEIGHT - 105;
  const usableW = CANVAS_LOGICAL_WIDTH - padX * 2;
  const usableH = bottomY - topY;
  return {
    x: Math.min(96, Math.max(4, Math.round(((px - padX) / usableW) * 100))),
    y: Math.min(92, Math.max(8, Math.round(((py - topY) / usableH) * 100))),
  };
}

export function getStopCanvasPosition(
  stop: MapStop,
  state: Pick<MapState, 'centerLat' | 'centerLng' | 'zoom'>
): { px: number; py: number } {
  if (typeof stop.lat === 'number' && typeof stop.lng === 'number' && Number.isFinite(stop.lat) && Number.isFinite(stop.lng)) {
    return latLngToCanvasXY(stop.lat, stop.lng, state.centerLat, state.centerLng, state.zoom);
  }
  return percentToCanvasXY(stop.x, stop.y);
}

export function computeAutoViewport(
  stops: MapStop[],
  fallbackCenter: { lat: number; lng: number; zoom: number }
): { centerLat: number; centerLng: number; zoom: number } {
  const geoStops = stops.filter(
    (s): s is MapStop & { lat: number; lng: number } =>
      typeof s.lat === 'number' && typeof s.lng === 'number' && Number.isFinite(s.lat) && Number.isFinite(s.lng)
  );
  if (geoStops.length === 0) {
    return {
      centerLat: fallbackCenter.lat,
      centerLng: fallbackCenter.lng,
      zoom: fallbackCenter.zoom,
    };
  }
  if (geoStops.length === 1) {
    return {
      centerLat: geoStops[0].lat,
      centerLng: geoStops[0].lng,
      zoom: Math.max(13, Math.min(16, fallbackCenter.zoom)),
    };
  }

  let minLat = Infinity;
  let maxLat = -Infinity;
  let minLng = Infinity;
  let maxLng = -Infinity;
  for (const s of geoStops) {
    if (s.lat < minLat) minLat = s.lat;
    if (s.lat > maxLat) maxLat = s.lat;
    if (s.lng < minLng) minLng = s.lng;
    if (s.lng > maxLng) maxLng = s.lng;
  }

  const centerLat = (minLat + maxLat) / 2;
  const centerLng = (minLng + maxLng) / 2;

  // Leave generous margin for title cartouche (top) and legend (bottom)
  const targetW = CANVAS_LOGICAL_WIDTH - 280;
  const targetH = CANVAS_LOGICAL_HEIGHT - 290;

  for (let z = 17; z >= 4; z--) {
    const nw = latLngToWorldPixel(maxLat, minLng, z);
    const se = latLngToWorldPixel(minLat, maxLng, z);
    const spanX = Math.abs(se.x - nw.x);
    const spanY = Math.abs(se.y - nw.y);
    if (spanX <= targetW && spanY <= targetH) {
      return { centerLat, centerLng, zoom: z };
    }
  }
  return { centerLat, centerLng, zoom: 4 };
}

export function computeScaleLabelForViewport(centerLat: number, zoom: number): string {
  const metersPerPx =
    (156543.03392 * Math.cos((clampLat(centerLat) * Math.PI) / 180)) / Math.pow(2, zoom);
  const rawMeters = metersPerPx * 95;
  if (rawMeters >= 1000) {
    const km = rawMeters / 1000;
    const rounded = km >= 10 ? Math.round(km) : Math.round(km * 10) / 10;
    return `${rounded} km`;
  }
  const roundedM = rawMeters >= 100 ? Math.round(rawMeters / 50) * 50 : Math.round(rawMeters / 10) * 10;
  return `${Math.max(10, roundedM)} m`;
}

// ==========================================
// Google Maps URL / Coordinates Parser
// ==========================================

export function parseGoogleMapsCoords(input: string): { lat: number; lng: number; zoom?: number } | null {
  const raw = input.trim();
  if (!raw) return null;

  // 1. Exact pin marker !3dLAT!4dLNG (Google Maps /place/ URLs)
  const pinMatch = raw.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  const atMatch = raw.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?)z)?/);

  if (pinMatch) {
    const lat = Number(pinMatch[1]);
    const lng = Number(pinMatch[2]);
    const zoom = atMatch?.[3] ? Math.round(Number(atMatch[3])) : undefined;
    if (isValidLatLng(lat, lng)) return { lat, lng, zoom };
  }

  // 2. Viewport @lat,lng,zoomz
  if (atMatch) {
    const lat = Number(atMatch[1]);
    const lng = Number(atMatch[2]);
    const zoom = atMatch[3] ? Math.round(Number(atMatch[3])) : undefined;
    if (isValidLatLng(lat, lng)) return { lat, lng, zoom };
  }

  // 3. Query params ?q=lat,lng or query=lat,lng or ll=lat,lng or center=lat,lng
  const queryCoordMatch = raw.match(/(?:[?&](?:q|query|ll|center|sll)=)(-?\d+(?:\.\d+)?)[,\s+]+(-?\d+(?:\.\d+)?)/i);
  if (queryCoordMatch) {
    const lat = Number(queryCoordMatch[1]);
    const lng = Number(queryCoordMatch[2]);
    if (isValidLatLng(lat, lng)) return { lat, lng };
  }

  // 4. Raw coordinates "40.416775, -3.703790"
  const rawPair = raw.match(/^(-?\d{1,2}(?:\.\d+)?)\s*[,;\s]\s*(-?\d{1,3}(?:\.\d+)?)$/);
  if (rawPair) {
    const lat = Number(rawPair[1]);
    const lng = Number(rawPair[2]);
    if (isValidLatLng(lat, lng)) return { lat, lng };
  }

  return null;
}

function isValidLatLng(lat: number, lng: number): boolean {
  return Number.isFinite(lat) && Number.isFinite(lng) && lat >= -85 && lat <= 85 && lng >= -180 && lng <= 180;
}

export function extractPlaceNameFromMapsUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  try {
    if (/^https?:\/\//i.test(trimmed)) {
      const url = new URL(trimmed);
      const placeMatch = url.pathname.match(/\/maps\/place\/([^/]+)/i);
      if (placeMatch?.[1]) {
        return decodeURIComponent(placeMatch[1].replace(/\+/g, ' ')).trim();
      }
      const q = url.searchParams.get('q') || url.searchParams.get('query');
      if (q && !parseGoogleMapsCoords(q)) {
        return q.trim();
      }
    }
  } catch {
    // Fallback to raw text
  }
  return trimmed;
}

export async function resolveGoogleMapsReference(
  input: string
): Promise<{ lat: number; lng: number; zoom?: number; displayName?: string } | null> {
  const direct = parseGoogleMapsCoords(input);
  if (direct) {
    return {
      ...direct,
      displayName: extractPlaceNameFromMapsUrl(input) || undefined,
    };
  }

  const query = extractPlaceNameFromMapsUrl(input);
  if (!query || query.length < 2) return null;

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`,
      {
        headers: {
          Accept: 'application/json',
        },
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ lat?: string; lon?: string; display_name?: string }>;
    if (!Array.isArray(data) || data.length === 0) return null;
    const lat = Number(data[0].lat);
    const lng = Number(data[0].lon);
    if (!isValidLatLng(lat, lng)) return null;
    return {
      lat,
      lng,
      displayName: data[0].display_name,
    };
  } catch {
    return null;
  }
}

export function formatCoords(lat: number, lng: number): string {
  return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
}

// ==========================================
// Geo-Referenced Presets
// ==========================================

export function getPresetState(preset: PresetId, lang: LanguageCode): MapState {
  const isEs = lang === 'es';
  switch (preset) {
    case 'commuteFantasy': {
      const stops: MapStop[] = isEs
        ? [
            {
              id: 's1',
              name: 'Puerta de Alcalá',
              icon: 'start',
              x: 34,
              y: 78,
              lat: 40.42,
              lng: -3.6887,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42000,-3.68870',
              note: 'Salida 08:10 · Carril norte',
            },
            {
              id: 's2',
              name: 'Estanque del Retiro',
              icon: 'checkpoint',
              x: 49,
              y: 84,
              lat: 40.4173,
              lng: -3.6836,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.41730,-3.68360',
              note: 'Paso junto al embarcadero',
            },
            {
              id: 's3',
              name: 'Paseo de Recoletos',
              icon: 'food',
              x: 30,
              y: 62,
              lat: 40.4234,
              lng: -3.6914,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42340,-3.69140',
              note: 'Parada rápida de café',
            },
            {
              id: 's4',
              name: 'Ciudadela / Nuevos Ministerios',
              icon: 'goal',
              x: 42,
              y: 18,
              lat: 40.4463,
              lng: -3.6922,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.44630,-3.69220',
              note: 'Parking bicis puerta B',
            },
          ]
        : [
            {
              id: 's1',
              name: 'Home Shire Gate (Greenwich)',
              icon: 'start',
              x: 68,
              y: 82,
              lat: 51.4769,
              lng: -0.0005,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.47690,-0.00050',
              note: 'Depart 08:10 · Park Gate',
            },
            {
              id: 's2',
              name: 'Misty River Crossing',
              icon: 'checkpoint',
              x: 52,
              y: 66,
              lat: 51.4834,
              lng: -0.0094,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.48340,-0.00940',
              note: 'Foot tunnel under the Thames',
            },
            {
              id: 's3',
              name: 'Island Gardens Espresso',
              icon: 'food',
              x: 48,
              y: 54,
              lat: 51.4879,
              lng: -0.0103,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.48790,-0.01030',
              note: 'Morning coffee & pastry stop',
            },
            {
              id: 's4',
              name: 'Tower / Canary Wharf Citadel',
              icon: 'goal',
              x: 28,
              y: 20,
              lat: 51.5054,
              lng: -0.0235,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.50540,-0.02350',
              note: 'Bike rack by Jubilee Plaza',
            },
          ];

      const view = computeAutoViewport(stops, {
        lat: isEs ? 40.431 : 51.491,
        lng: isEs ? -3.688 : -0.011,
        zoom: 13,
      });

      return {
        theme: 'fantasy',
        mode: 'route',
        title: isEs ? 'Travesía Diaria: Del Retiro a la Torre' : 'Daily Quest: Greenwich Gate to Canary Citadel',
        subtitle: isEs
          ? 'Ruta matinal sobre cartografía real con estética de pergamino'
          : 'Morning Thames crossing rendered over real geography in parchment style',
        zoneLabel: isEs ? 'Madrid Centro — Castellana' : 'Greenwich & Isle of Dogs',
        distanceText: isEs ? '4.2 km' : '4.6 km',
        durationText: '22 min',
        googleMapsQuery: isEs
          ? 'https://www.google.com/maps/@40.4310,-3.6880,14z'
          : 'https://www.google.com/maps/@51.4910,-0.0115,14z',
        centerLat: view.centerLat,
        centerLng: view.centerLng,
        zoom: view.zoom,
        layers: {
          showBaseTiles: true,
          showPath: true,
          showCompass: true,
          showNotes: true,
          showMetrics: true,
          showLegend: true,
        },
        stops,
      };
    }

    case 'scavengerHunt': {
      const stops: MapStop[] = isEs
        ? [
            {
              id: 'g1',
              name: 'Arco de Debod (Inicio)',
              icon: 'start',
              x: 24,
              y: 72,
              lat: 40.4240,
              lng: -3.7178,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42400,-3.71780',
              note: 'Recoge la hoja de ruta',
            },
            {
              id: 'g2',
              name: 'Mirador Rosaleda',
              icon: 'checkpoint',
              x: 34,
              y: 44,
              lat: 40.4272,
              lng: -3.7220,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42720,-3.72200',
              note: 'Cuenta los arcos del jardín',
            },
            {
              id: 'g3',
              name: 'Teleférico Estación',
              icon: 'landmark',
              x: 52,
              y: 28,
              lat: 40.4293,
              lng: -3.7203,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42930,-3.72030',
              note: 'Foto de equipo con la vista',
            },
            {
              id: 'g4',
              name: 'Quiosco Pintor Rosales',
              icon: 'food',
              x: 74,
              y: 46,
              lat: 40.4281,
              lng: -3.7172,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42810,-3.71720',
              note: 'Sello bonus y agua',
            },
            {
              id: 'g5',
              name: 'Plaza de España (Meta)',
              icon: 'goal',
              x: 68,
              y: 78,
              lat: 40.4234,
              lng: -3.7121,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.42340,-3.71210',
              note: 'Entrega el código antes de las 13:00',
            },
          ]
        : [
            {
              id: 'g1',
              name: 'Clue 1: Grand Army Plaza',
              icon: 'start',
              x: 36,
              y: 80,
              lat: 40.7644,
              lng: -73.9737,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.76440,-73.97370',
              note: 'Scan team badge at fountain',
            },
            {
              id: 'g2',
              name: 'Clue 2: Wollman Rink',
              icon: 'checkpoint',
              x: 32,
              y: 60,
              lat: 40.7678,
              lng: -73.9746,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.76780,-73.97460',
              note: 'Count the bridge arches nearby',
            },
            {
              id: 'g3',
              name: 'Clue 3: The Mall',
              icon: 'landmark',
              x: 56,
              y: 42,
              lat: 40.7712,
              lng: -73.9718,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.77120,-73.97180',
              note: 'Team photo under the elm canopy',
            },
            {
              id: 'g4',
              name: 'Clue 4: Bethesda Terrace',
              icon: 'food',
              x: 64,
              y: 26,
              lat: 40.7738,
              lng: -73.9709,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.77380,-73.97090',
              note: 'Water refill & bonus riddle',
            },
            {
              id: 'g5',
              name: 'Final: Boat Pond',
              icon: 'goal',
              x: 78,
              y: 38,
              lat: 40.7743,
              lng: -73.9673,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.77430,-73.96730',
              note: 'Submit final code before 13:00',
            },
          ];

      const view = computeAutoViewport(stops, {
        lat: isEs ? 40.4265 : 40.7695,
        lng: isEs ? -3.7175 : -73.9715,
        zoom: 15,
      });

      return {
        theme: 'vintage',
        mode: 'zone',
        title: isEs ? 'Gincana del Parque del Oeste' : 'Central Park South Scavenger Hunt',
        subtitle: isEs
          ? '5 estaciones con pistas y prueba fotográfica en equipo'
          : '5 numbered clue checkpoints mapped over real park paths',
        zoneLabel: isEs ? 'Moncloa — Templo de Debod' : 'Central Park South Loop',
        distanceText: '2.1 km',
        durationText: '50 min',
        googleMapsQuery: isEs
          ? 'https://www.google.com/maps/@40.4265,-3.7175,15z'
          : 'https://www.google.com/maps/@40.7695,-73.9715,15z',
        centerLat: view.centerLat,
        centerLng: view.centerLng,
        zoom: view.zoom,
        layers: {
          showBaseTiles: true,
          showPath: true,
          showCompass: true,
          showNotes: true,
          showMetrics: true,
          showLegend: true,
        },
        stops,
      };
    }

    case 'accommodationGuide': {
      const stops: MapStop[] = isEs
        ? [
            {
              id: 'a1',
              name: 'Alojamiento · Paseo de la Ribera',
              icon: 'landmark',
              x: 50,
              y: 52,
              lat: 41.2351,
              lng: 1.8059,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=41.23510,1.80590',
              note: 'Check-in 15:00 · Caja de llaves',
            },
            {
              id: 'a2',
              name: 'Estación y Parking Cercano',
              icon: 'start',
              x: 34,
              y: 26,
              lat: 41.2392,
              lng: 1.8096,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=41.23920,1.80960',
              note: 'A 6 min a pie del alojamiento',
            },
            {
              id: 'a3',
              name: 'Panadería del Casco Antiguo',
              icon: 'food',
              x: 62,
              y: 42,
              lat: 41.2364,
              lng: 1.8118,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=41.23640,1.81180',
              note: 'Abierto desde las 07:30',
            },
            {
              id: 'a4',
              name: 'Mirador Iglesia Sant Bartomeu',
              icon: 'checkpoint',
              x: 74,
              y: 58,
              lat: 41.2348,
              lng: 1.8127,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=41.23480,1.81270',
              note: 'Mejor vista del atardecer',
            },
            {
              id: 'a5',
              name: 'Playa de la Fragata',
              icon: 'goal',
              x: 64,
              y: 72,
              lat: 41.2341,
              lng: 1.8104,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=41.23410,1.81040',
              note: 'Acceso directo a 3 min',
            },
          ]
        : [
            {
              id: 'a1',
              name: 'Welcome Stay · Lanes Cottage',
              icon: 'landmark',
              x: 48,
              y: 50,
              lat: 50.8211,
              lng: -0.1388,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=50.82110,-0.13880',
              note: 'Check-in 15:00 · Key lockbox',
            },
            {
              id: 'a2',
              name: 'Brighton Station Arrival',
              icon: 'start',
              x: 34,
              y: 22,
              lat: 50.8289,
              lng: -0.1411,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=50.82890,-0.14110',
              note: '9 min downhill walk to cottage',
            },
            {
              id: 'a3',
              name: 'Morning Bakery & Espresso',
              icon: 'food',
              x: 56,
              y: 40,
              lat: 50.8229,
              lng: -0.1376,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=50.82290,-0.13760',
              note: 'Fresh sourdough from 07:30',
            },
            {
              id: 'a4',
              name: 'Royal Pavilion Gardens',
              icon: 'checkpoint',
              x: 68,
              y: 48,
              lat: 50.8225,
              lng: -0.1347,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=50.82250,-0.13470',
              note: 'Scenic cut-through to coast',
            },
            {
              id: 'a5',
              name: 'Palace Pier & Seafront',
              icon: 'goal',
              x: 62,
              y: 80,
              lat: 50.8169,
              lng: -0.1367,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=50.81690,-0.13670',
              note: 'Sunset walk along the promenade',
            },
          ];

      const view = computeAutoViewport(stops, {
        lat: isEs ? 41.236 : 50.822,
        lng: isEs ? 1.8095 : -0.138,
        zoom: 15,
      });

      return {
        theme: 'accommodation',
        mode: 'points',
        title: isEs ? 'Casa del Faro — Guía de Llegada (Sitges)' : 'Lanes Cottage — Guest Arrival Guide (Brighton)',
        subtitle: isEs
          ? 'Estación, panadería artesanal y playa a pocos minutos a pie'
          : 'Train station, morning bakery, gardens & seafront on real streets',
        zoneLabel: isEs ? 'Centro & Paseo Marítimo' : 'The Lanes & Seafront',
        distanceText: '1.6 km',
        durationText: '16 min',
        googleMapsQuery: isEs
          ? 'https://www.google.com/maps/@41.2360,1.8095,15z'
          : 'https://www.google.com/maps/@50.8220,-0.1380,15z',
        centerLat: view.centerLat,
        centerLng: view.centerLng,
        zoom: view.zoom,
        layers: {
          showBaseTiles: true,
          showPath: true,
          showCompass: true,
          showNotes: true,
          showMetrics: true,
          showLegend: true,
        },
        stops,
      };
    }

    case 'urbanMeetup': {
      const stops: MapStop[] = isEs
        ? [
            {
              id: 'u1',
              name: 'Metro Antón Martín',
              icon: 'start',
              x: 24,
              y: 64,
              lat: 40.4123,
              lng: -3.6991,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.41230,-3.69910',
              note: 'Punto de reunión 18:00',
            },
            {
              id: 'u2',
              name: 'Plaza de Santa Ana',
              icon: 'landmark',
              x: 34,
              y: 36,
              lat: 40.4148,
              lng: -3.7008,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.41480,-3.70080',
              note: 'Terrazas y librería cercana',
            },
            {
              id: 'u3',
              name: 'CaixaForum Madrid',
              icon: 'food',
              x: 72,
              y: 66,
              lat: 40.4112,
              lng: -3.6933,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.41120,-3.69330',
              note: 'Jardín vertical y café',
            },
            {
              id: 'u4',
              name: 'Fuente de Neptuno',
              icon: 'goal',
              x: 76,
              y: 34,
              lat: 40.4153,
              lng: -3.6941,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=40.41530,-3.69410',
              note: 'Parada final junto a taxis y bus',
            },
          ]
        : [
            {
              id: 'u1',
              name: 'Covent Garden Underground',
              icon: 'start',
              x: 32,
              y: 34,
              lat: 51.5129,
              lng: -0.1243,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.51290,-0.12430',
              note: 'Meetup at 18:00 by Long Acre',
            },
            {
              id: 'u2',
              name: 'Seven Dials Courtyard',
              icon: 'landmark',
              x: 20,
              y: 26,
              lat: 51.5137,
              lng: -0.1271,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.51370,-0.12710',
              note: 'Covered atrium coffee stop',
            },
            {
              id: 'u3',
              name: 'Market Piazza',
              icon: 'food',
              x: 56,
              y: 52,
              lat: 51.5117,
              lng: -0.1228,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.51170,-0.12280',
              note: 'Long table on upper terrace',
            },
            {
              id: 'u4',
              name: 'Somerset House Terrace',
              icon: 'goal',
              x: 76,
              y: 74,
              lat: 51.5111,
              lng: -0.1173,
              googleMapsRef: 'https://www.google.com/maps/search/?api=1&query=51.51110,-0.11730',
              note: 'River view & bus connections',
            },
          ];

      const view = computeAutoViewport(stops, {
        lat: isEs ? 40.4135 : 51.5123,
        lng: isEs ? -3.6968 : -0.1228,
        zoom: 15,
      });

      return {
        theme: 'editorial',
        mode: 'zone',
        title: isEs ? 'Circuito Barrio de las Letras' : 'Covent Garden Meetup & Walk Loop',
        subtitle: isEs
          ? 'Puntos accesibles en metro sobre el callejero real del centro'
          : 'Transit-friendly meetup spots mapped over real central streets',
        zoneLabel: isEs ? 'Distrito Centro — Cortes' : 'West End — Covent Garden',
        distanceText: '1.9 km',
        durationText: '25 min',
        googleMapsQuery: isEs
          ? 'https://www.google.com/maps/@40.4135,-3.6968,16z'
          : 'https://www.google.com/maps/@51.5123,-0.1228,16z',
        centerLat: view.centerLat,
        centerLng: view.centerLng,
        zoom: view.zoom,
        layers: {
          showBaseTiles: true,
          showPath: true,
          showCompass: true,
          showNotes: true,
          showMetrics: true,
          showLegend: true,
        },
        stops,
      };
    }
  }
}

export function sanitizeStop(raw: unknown, idx: number): MapStop | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const validIcons: StopIconType[] = ['start', 'checkpoint', 'landmark', 'food', 'goal'];
  const icon = validIcons.includes(obj.icon as StopIconType)
    ? (obj.icon as StopIconType)
    : idx === 0
      ? 'start'
      : 'checkpoint';
  const xNum = typeof obj.x === 'number' && Number.isFinite(obj.x) ? obj.x : 20 + ((idx * 18) % 65);
  const yNum = typeof obj.y === 'number' && Number.isFinite(obj.y) ? obj.y : 30 + ((idx * 15) % 45);
  const lat =
    typeof obj.lat === 'number' && Number.isFinite(obj.lat) && obj.lat >= -85 && obj.lat <= 85
      ? obj.lat
      : undefined;
  const lng =
    typeof obj.lng === 'number' && Number.isFinite(obj.lng) && obj.lng >= -180 && obj.lng <= 180
      ? obj.lng
      : undefined;

  return {
    id: typeof obj.id === 'string' && obj.id.trim() ? obj.id.slice(0, 24) : createStopId(),
    name: typeof obj.name === 'string' ? obj.name.slice(0, 64) : `Stop ${idx + 1}`,
    icon,
    x: Math.min(96, Math.max(4, Math.round(xNum))),
    y: Math.min(92, Math.max(8, Math.round(yNum))),
    lat,
    lng,
    googleMapsRef: typeof obj.googleMapsRef === 'string' ? obj.googleMapsRef.slice(0, 260) : undefined,
    note: typeof obj.note === 'string' ? obj.note.slice(0, 96) : '',
  };
}

export function sanitizeMapState(raw: unknown, fallbackLang: LanguageCode = 'en'): MapState {
  const base = getPresetState('commuteFantasy', fallbackLang);
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Record<string, unknown>;

  const validThemes: MapThemeId[] = ['fantasy', 'editorial', 'blueprint', 'accommodation', 'vintage'];
  const validModes: MapMode[] = ['route', 'zone', 'points'];

  const theme = validThemes.includes(obj.theme as MapThemeId) ? (obj.theme as MapThemeId) : base.theme;
  const mode = validModes.includes(obj.mode as MapMode) ? (obj.mode as MapMode) : base.mode;

  const rawLayers = (obj.layers && typeof obj.layers === 'object' ? obj.layers : {}) as Record<string, unknown>;
  const layers: MapLayers = {
    showBaseTiles: typeof rawLayers.showBaseTiles === 'boolean' ? rawLayers.showBaseTiles : true,
    showPath: typeof rawLayers.showPath === 'boolean' ? rawLayers.showPath : true,
    showCompass: typeof rawLayers.showCompass === 'boolean' ? rawLayers.showCompass : true,
    showNotes: typeof rawLayers.showNotes === 'boolean' ? rawLayers.showNotes : true,
    showMetrics: typeof rawLayers.showMetrics === 'boolean' ? rawLayers.showMetrics : true,
    showLegend: typeof rawLayers.showLegend === 'boolean' ? rawLayers.showLegend : true,
  };

  const rawStops = Array.isArray(obj.stops) ? obj.stops : [];
  const stops = rawStops
    .slice(0, 14)
    .map((item, idx) => sanitizeStop(item, idx))
    .filter((s): s is MapStop => s !== null);

  const centerLat =
    typeof obj.centerLat === 'number' && Number.isFinite(obj.centerLat) && obj.centerLat >= -85 && obj.centerLat <= 85
      ? obj.centerLat
      : base.centerLat;
  const centerLng =
    typeof obj.centerLng === 'number' && Number.isFinite(obj.centerLng) && obj.centerLng >= -180 && obj.centerLng <= 180
      ? obj.centerLng
      : base.centerLng;
  const zoom =
    typeof obj.zoom === 'number' && Number.isFinite(obj.zoom)
      ? Math.max(3, Math.min(18, Math.round(obj.zoom)))
      : base.zoom;

  return {
    theme,
    mode,
    title: typeof obj.title === 'string' ? obj.title.slice(0, 90) : base.title,
    subtitle: typeof obj.subtitle === 'string' ? obj.subtitle.slice(0, 140) : base.subtitle,
    zoneLabel: typeof obj.zoneLabel === 'string' ? obj.zoneLabel.slice(0, 60) : base.zoneLabel,
    distanceText: typeof obj.distanceText === 'string' ? obj.distanceText.slice(0, 28) : base.distanceText,
    durationText: typeof obj.durationText === 'string' ? obj.durationText.slice(0, 28) : base.durationText,
    googleMapsQuery:
      typeof obj.googleMapsQuery === 'string' ? obj.googleMapsQuery.slice(0, 260) : base.googleMapsQuery,
    centerLat,
    centerLng,
    zoom,
    layers,
    stops: stops.length > 0 ? stops : base.stops,
  };
}

export function buildGoogleMapsSearchUrl(state: MapState): string {
  const q = state.googleMapsQuery.trim();
  if (/^https?:\/\/(www\.)?(google\.[^/]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(q)) {
    return q;
  }
  if (q) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
  return `https://www.google.com/maps/@${state.centerLat.toFixed(5)},${state.centerLng.toFixed(5)},${state.zoom}z`;
}

export function buildStopGoogleMapsUrl(stop: MapStop, zoneLabel: string): string {
  const ref = (stop.googleMapsRef || '').trim();
  if (/^https?:\/\/(www\.)?(google\.[^/]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(ref)) {
    return ref;
  }
  if (typeof stop.lat === 'number' && typeof stop.lng === 'number') {
    return `https://www.google.com/maps/search/?api=1&query=${stop.lat.toFixed(6)},${stop.lng.toFixed(6)}`;
  }
  const query = ref || [stop.name, zoneLabel].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsDirectionsUrl(state: MapState): string {
  const formatStopTarget = (s: MapStop) => {
    if (typeof s.lat === 'number' && typeof s.lng === 'number') {
      return `${s.lat.toFixed(6)},${s.lng.toFixed(6)}`;
    }
    const ctx = state.zoneLabel.trim();
    const name = s.name.trim();
    return ctx && !name.toLowerCase().includes(ctx.toLowerCase()) ? `${name}, ${ctx}` : name;
  };

  const targets = state.stops.map(formatStopTarget).filter(Boolean);
  if (targets.length < 2) {
    return buildGoogleMapsSearchUrl(state);
  }

  const url = new URL('https://www.google.com/maps/dir/');
  url.searchParams.set('api', '1');
  url.searchParams.set('origin', targets[0]);
  url.searchParams.set('destination', targets[targets.length - 1]);
  if (targets.length > 2) {
    url.searchParams.set('waypoints', targets.slice(1, -1).join('|'));
  }
  return url.toString();
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64u: string): Uint8Array {
  const padLen = (4 - (b64u.length % 4)) % 4;
  const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export interface SharedPayload {
  v: 1;
  lang: LanguageCode;
  state: MapState;
}

export function encodeMapStateToHash(state: MapState, lang: LanguageCode): string {
  const payload: SharedPayload = { v: 1, lang, state };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return `#m=${bytesToBase64Url(bytes)}`;
}

export function decodeMapStateFromHash(hash: string): { lang?: LanguageCode; state: MapState } | null {
  try {
    if (!hash || !hash.startsWith('#m=')) return null;
    const token = hash.slice(3).trim();
    if (!token) return null;
    const bytes = base64UrlToBytes(token);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<SharedPayload>;
    if (!parsed || typeof parsed !== 'object' || !parsed.state) return null;
    const lang = isSupportedLanguage(parsed.lang) ? parsed.lang : undefined;
    return {
      lang,
      state: sanitizeMapState(parsed.state, lang || 'en'),
    };
  } catch {
    return null;
  }
}

export function exportCanvasPng(canvas: HTMLCanvasElement, title: string): void {
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'mapcue-route';
  try {
    const url = canvas.toDataURL('image/png', 1.0);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    // Safety guard if canvas is ever tainted
  }
}

const AUTOSAVE_KEY = 'mapcue_autosave_v2';
const LIBRARY_KEY = 'mapcue_saved_library_v2';

export function loadAutosave(fallbackLang: LanguageCode): MapState | null {
  try {
    const raw = window.localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    return sanitizeMapState(JSON.parse(raw), fallbackLang);
  } catch {
    return null;
  }
}

export function saveAutosave(state: MapState): void {
  try {
    window.localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSavedLibrary(fallbackLang: LanguageCode): SavedMapRecord[] {
  try {
    const raw = window.localStorage.getItem(LIBRARY_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((item): item is SavedMapRecord => Boolean(item && typeof item === 'object' && item.state))
      .map((item) => ({
        id: typeof item.id === 'string' ? item.id : createStopId(),
        savedAt: typeof item.savedAt === 'string' ? item.savedAt : new Date().toISOString(),
        state: sanitizeMapState(item.state, fallbackLang),
      }))
      .slice(0, 12);
  } catch {
    return [];
  }
}

export function saveToLibrary(state: MapState): SavedMapRecord[] {
  const current = loadSavedLibrary('en');
  const next: SavedMapRecord[] = [
    {
      id: createStopId(),
      savedAt: new Date().toISOString(),
      state,
    },
    ...current,
  ].slice(0, 12);
  try {
    window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function deleteFromLibrary(id: string): SavedMapRecord[] {
  const current = loadSavedLibrary('en').filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(current));
  } catch {
    // Ignore
  }
  return current;
}
