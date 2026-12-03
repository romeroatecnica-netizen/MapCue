import React, { useEffect, useRef, useState } from 'react';
import {
  CANVAS_LOGICAL_HEIGHT,
  CANVAS_LOGICAL_WIDTH,
  canvasXYToLatLng,
  canvasXYToPercent,
  computeScaleLabelForViewport,
  getStopCanvasPosition,
  latLngToWorldPixel,
  MapState,
  MapThemeId,
  StopIconType,
  THEME_PALETTES,
  ThemePalette,
} from '../utils/mapCueEngine';

interface MapCanvasRendererProps {
  state: MapState;
  activeStopId: string | null;
  isPlacingMode: boolean;
  onPlaceStop: (coords: { xPct: number; yPct: number; lat: number; lng: number }) => void;
  onCanvasReady?: (canvas: HTMLCanvasElement | null) => void;
  canvasStrings: {
    legendTitle: string;
    scaleLabel: string;
    northLabel: string;
  };
  iconLabels: Record<StopIconType, string>;
}

const LOGICAL_WIDTH = CANVAS_LOGICAL_WIDTH;
const LOGICAL_HEIGHT = CANVAS_LOGICAL_HEIGHT;
const TILE_SIZE = 256;

type TileCacheEntry = {
  status: 'loading' | 'loaded' | 'error';
  img?: HTMLImageElement;
  triedFallback?: boolean;
};

const globalTileCache = new Map<string, TileCacheEntry>();

function getTileStyleProvider(theme: MapThemeId): 'topo' | 'street' {
  return theme === 'blueprint' || theme === 'accommodation' ? 'street' : 'topo';
}

function getTileUrl(provider: 'topo' | 'street', z: number, x: number, y: number): string {
  if (provider === 'street') {
    return `https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`;
  }
  return `https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`;
}

function getFallbackTileUrl(z: number, x: number, y: number): string {
  const sub = ['a', 'b', 'c'][Math.abs(x + y) % 3];
  return `https://${sub}.tile.openstreetmap.fr/hot/${z}/${x}/${y}.png`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawCoordinateGraticule(ctx: CanvasRenderingContext2D, palette: ThemePalette, step: number) {
  ctx.save();
  ctx.strokeStyle = palette.grid;
  ctx.lineWidth = 1;
  for (let x = 0; x <= LOGICAL_WIDTH; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, LOGICAL_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y <= LOGICAL_HEIGHT; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(LOGICAL_WIDTH, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBaseMapTiles(
  ctx: CanvasRenderingContext2D,
  state: MapState,
  palette: ThemePalette,
  onTileLoaded: () => void
): number {
  const z = Math.max(3, Math.min(18, Math.round(state.zoom)));
  const maxTileIdx = Math.pow(2, z);
  const centerWorld = latLngToWorldPixel(state.centerLat, state.centerLng, z);

  const worldLeft = centerWorld.x - LOGICAL_WIDTH / 2;
  const worldTop = centerWorld.y - LOGICAL_HEIGHT / 2;
  const worldRight = centerWorld.x + LOGICAL_WIDTH / 2;
  const worldBottom = centerWorld.y + LOGICAL_HEIGHT / 2;

  const minTx = Math.floor(worldLeft / TILE_SIZE);
  const maxTx = Math.floor(worldRight / TILE_SIZE);
  const minTy = Math.max(0, Math.floor(worldTop / TILE_SIZE));
  const maxTy = Math.min(maxTileIdx - 1, Math.floor(worldBottom / TILE_SIZE));

  const provider = getTileStyleProvider(state.theme);
  let loadedCount = 0;

  ctx.save();

  // Apply theme-specific Canvas filter before drawing real map tiles
  if (state.theme === 'fantasy') {
    ctx.filter = 'sepia(0.92) saturate(0.7) contrast(1.12) brightness(0.96)';
  } else if (state.theme === 'vintage') {
    ctx.filter = 'sepia(0.75) saturate(0.75) contrast(1.08) brightness(0.95)';
  } else if (state.theme === 'blueprint') {
    ctx.filter = 'grayscale(1) invert(1) contrast(1.35) brightness(0.88)';
  } else if (state.theme === 'accommodation') {
    ctx.filter = 'sepia(0.22) saturate(1.08) brightness(1.02)';
  } else {
    ctx.filter = 'contrast(1.04) saturate(0.92)';
  }

  for (let tx = minTx; tx <= maxTx; tx++) {
    const wrappedTx = ((tx % maxTileIdx) + maxTileIdx) % maxTileIdx;
    for (let ty = minTy; ty <= maxTy; ty++) {
      const key = `${provider}/${z}/${wrappedTx}/${ty}`;
      let entry = globalTileCache.get(key);
      if (!entry) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        entry = { status: 'loading', img, triedFallback: false };
        globalTileCache.set(key, entry);
        img.onload = () => {
          entry!.status = 'loaded';
          onTileLoaded();
        };
        img.onerror = () => {
          if (!entry!.triedFallback) {
            entry!.triedFallback = true;
            img.src = getFallbackTileUrl(z, wrappedTx, ty);
          } else {
            entry!.status = 'error';
          }
        };
        img.src = getTileUrl(provider, z, wrappedTx, ty);
      }

      if (entry.status === 'loaded' && entry.img) {
        const drawX = Math.round(tx * TILE_SIZE - worldLeft);
        const drawY = Math.round(ty * TILE_SIZE - worldTop);
        ctx.drawImage(entry.img, drawX, drawY, TILE_SIZE, TILE_SIZE);
        loadedCount++;
      }
    }
  }

  ctx.restore();

  // Theme color-grading overlay over loaded map tiles
  if (loadedCount > 0) {
    ctx.save();
    if (state.theme === 'fantasy') {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(235, 212, 162, 0.56)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.globalCompositeOperation = 'source-over';
      // Soft aged edge vignette
      const vig = ctx.createRadialGradient(
        LOGICAL_WIDTH / 2,
        LOGICAL_HEIGHT / 2,
        LOGICAL_WIDTH * 0.28,
        LOGICAL_WIDTH / 2,
        LOGICAL_HEIGHT / 2,
        LOGICAL_WIDTH * 0.65
      );
      vig.addColorStop(0, 'rgba(245, 233, 206, 0)');
      vig.addColorStop(1, 'rgba(140, 102, 54, 0.22)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    } else if (state.theme === 'blueprint') {
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = 'rgba(15, 41, 74, 0.65)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.globalCompositeOperation = 'color';
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.globalCompositeOperation = 'source-over';
      drawCoordinateGraticule(ctx, palette, 48);
    } else if (state.theme === 'accommodation') {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(254, 243, 199, 0.32)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    } else if (state.theme === 'vintage') {
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(214, 203, 178, 0.44)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    } else {
      ctx.fillStyle = 'rgba(248, 250, 252, 0.12)';
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    }
    ctx.restore();
  }

  return loadedCount;
}

function drawFantasyCornerAccents(ctx: CanvasRenderingContext2D, palette: ThemePalette) {
  ctx.save();
  ctx.strokeStyle = palette.landFeature;
  ctx.lineWidth = 2;
  // Subtle cartographic mountain clusters tucked near frame corners (won't obscure city streets)
  const ridges = [
    [68, 165],
    [100, 148],
    [1105, 595],
    [1138, 610],
  ];
  for (const [mx, my] of ridges) {
    ctx.beginPath();
    ctx.moveTo(mx - 18, my + 15);
    ctx.lineTo(mx, my - 12);
    ctx.lineTo(mx + 18, my + 15);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCompassRose(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  palette: ThemePalette,
  northLabel: string
) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.arc(0, 0, radius + 4, 0, Math.PI * 2);
  ctx.fillStyle = palette.surface;
  ctx.fill();

  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
  ctx.stroke();

  const dirs = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];
  for (let i = 0; i < dirs.length; i++) {
    ctx.save();
    ctx.rotate(dirs[i]);
    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.9);
    ctx.lineTo(radius * 0.18, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = i === 0 ? palette.accent : palette.ink;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.9);
    ctx.lineTo(-radius * 0.18, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = palette.ink;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = palette.accent;
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(northLabel, 0, -radius - 11);

  ctx.restore();
}

function drawStopGlyph(
  ctx: CanvasRenderingContext2D,
  icon: StopIconType,
  x: number,
  y: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (icon === 'start') {
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6, y);
    ctx.lineTo(x + 4, y);
    ctx.lineTo(x + 4, y + 6);
    ctx.lineTo(x - 4, y + 6);
    ctx.lineTo(x - 4, y);
    ctx.lineTo(x - 6, y);
    ctx.closePath();
    ctx.stroke();
  } else if (icon === 'checkpoint') {
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x + 6, y);
    ctx.lineTo(x, y + 6);
    ctx.lineTo(x - 6, y);
    ctx.closePath();
    ctx.stroke();
  } else if (icon === 'landmark') {
    ctx.beginPath();
    ctx.arc(x, y - 2, 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y + 3);
    ctx.lineTo(x, y + 7);
    ctx.stroke();
  } else if (icon === 'food') {
    ctx.beginPath();
    ctx.rect(x - 5, y - 4, 8, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 4.5, y - 0.5, 2.5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 6);
    ctx.lineTo(x - 4, y - 6);
    ctx.lineTo(x + 6, y - 2);
    ctx.lineTo(x - 4, y + 2);
    ctx.stroke();
  }
  ctx.restore();
}

function getConvexHull(points: Array<{ x: number; y: number }>): Array<{ x: number; y: number }> {
  if (points.length <= 2) return points;
  const sorted = [...points].sort((a, b) => (a.x === b.x ? a.y - b.y : a.x - b.x));
  const cross = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) =>
    (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

  const lower: Array<{ x: number; y: number }> = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: Array<{ x: number; y: number }> = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

export function renderMapToCanvas(
  canvas: HTMLCanvasElement,
  state: MapState,
  activeStopId: string | null,
  strings: { legendTitle: string; scaleLabel: string; northLabel: string },
  iconLabels: Record<StopIconType, string>,
  onTileLoaded: () => void
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = LOGICAL_WIDTH * dpr;
  canvas.height = LOGICAL_HEIGHT * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const palette = THEME_PALETTES[state.theme];

  // 1. Background gradient base
  const grad = ctx.createLinearGradient(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  grad.addColorStop(0, palette.bgStart);
  grad.addColorStop(1, palette.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // 2. Real Google Maps Reference Geography (Mercator Tiles) with Theme Styling
  let tilesRendered = 0;
  if (state.layers.showBaseTiles) {
    tilesRendered = drawBaseMapTiles(ctx, state, palette, onTileLoaded);
  }
  if (tilesRendered === 0) {
    drawCoordinateGraticule(ctx, palette, state.theme === 'blueprint' ? 48 : 80);
  }

  if (state.theme === 'fantasy' || state.theme === 'vintage') {
    drawFantasyCornerAccents(ctx, palette);
  }

  // 3. Outer frame
  ctx.save();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = state.theme === 'fantasy' || state.theme === 'vintage' ? 3 : 2;
  ctx.strokeRect(18, 18, LOGICAL_WIDTH - 36, LOGICAL_HEIGHT - 36);
  if (state.theme === 'fantasy' || state.theme === 'vintage' || state.theme === 'blueprint') {
    ctx.lineWidth = 1;
    ctx.strokeRect(25, 25, LOGICAL_WIDTH - 50, LOGICAL_HEIGHT - 50);
  }
  ctx.restore();

  // 4. Project every stop using its real lat/lng (or percentage fallback)
  const stopCoords = state.stops.map((stop) => {
    const pos = getStopCanvasPosition(stop, state);
    return {
      stop,
      px: pos.px,
      py: pos.py,
    };
  });

  // 5. Route / Zone / Points geometry
  if (state.layers.showPath && stopCoords.length >= 2) {
    ctx.save();
    if (state.mode === 'zone') {
      const hull = getConvexHull(stopCoords.map((s) => ({ x: s.px, y: s.py })));
      if (hull.length >= 3) {
        const cx = hull.reduce((sum, p) => sum + p.x, 0) / hull.length;
        const cy = hull.reduce((sum, p) => sum + p.y, 0) / hull.length;
        const expanded = hull.map((p) => {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const len = Math.hypot(dx, dy) || 1;
          return { x: p.x + (dx / len) * 42, y: p.y + (dy / len) * 42 };
        });
        ctx.beginPath();
        ctx.moveTo(expanded[0].x, expanded[0].y);
        for (let i = 1; i < expanded.length; i++) {
          ctx.lineTo(expanded[i].x, expanded[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = state.theme === 'blueprint' ? 'rgba(56, 189, 248, 0.14)' : 'rgba(30, 64, 175, 0.10)';
        ctx.fill();
        ctx.setLineDash([10, 8]);
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    if (state.mode === 'route' || state.mode === 'zone') {
      ctx.beginPath();
      ctx.moveTo(stopCoords[0].px, stopCoords[0].py);
      for (let i = 1; i < stopCoords.length; i++) {
        ctx.lineTo(stopCoords[i].px, stopCoords[i].py);
      }
      // Subtle contrast halo under path over street tiles
      ctx.strokeStyle = state.theme === 'blueprint' ? 'rgba(15, 41, 74, 0.7)' : 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = state.mode === 'zone' ? 5 : 7;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();

      if (state.theme === 'fantasy' || state.theme === 'vintage' || state.mode === 'zone') {
        ctx.setLineDash([12, 8]);
      }
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = state.mode === 'zone' ? 2.6 : 4;
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (state.mode === 'points' && stopCoords.length >= 2) {
      const hub = stopCoords[0];
      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      for (let i = 1; i < stopCoords.length; i++) {
        ctx.beginPath();
        ctx.moveTo(hub.px, hub.py);
        ctx.lineTo(stopCoords[i].px, stopCoords[i].py);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  // 6. Stop Markers & Callout Cards
  stopCoords.forEach(({ stop, px, py }, idx) => {
    const isActive = stop.id === activeStopId;
    const markerColor = stop.icon === 'goal' ? palette.secondary : palette.accent;

    ctx.save();
    if (isActive) {
      ctx.beginPath();
      ctx.arc(px, py, 26, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(217, 119, 6, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(px, py + 3, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(px, py, 18, 0, Math.PI * 2);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = markerColor;
    ctx.lineWidth = 3;
    ctx.stroke();

    drawStopGlyph(ctx, stop.icon, px, py, markerColor);

    ctx.beginPath();
    ctx.arc(px + 14, py - 14, 10, 0, Math.PI * 2);
    ctx.fillStyle = markerColor;
    ctx.fill();
    ctx.fillStyle = palette.badgeText;
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(idx + 1), px + 14, py - 14);

    const boxW = Math.min(248, Math.max(142, stop.name.length * 8.2 + 30));
    const hasNote = state.layers.showNotes && stop.note.trim().length > 0;
    const boxH = hasNote ? 46 : 28;
    let bx = px - boxW / 2;
    let by = py + 24;
    if (bx < 34) bx = 34;
    if (bx + boxW > LOGICAL_WIDTH - 34) bx = LOGICAL_WIDTH - 34 - boxW;
    if (by + boxH > LOGICAL_HEIGHT - 78) by = py - 24 - boxH;

    drawRoundedRect(ctx, bx, by, boxW, boxH, 7);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = isActive ? '#D97706' : palette.border;
    ctx.lineWidth = isActive ? 2 : 1.3;
    ctx.stroke();

    ctx.fillStyle = palette.ink;
    ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(`${idx + 1}. ${stop.name.slice(0, 26)}`, bx + 10, by + 18);

    if (hasNote) {
      ctx.fillStyle = palette.mutedInk;
      ctx.font = '500 11px "DM Sans", sans-serif';
      ctx.fillText(stop.note.slice(0, 35), bx + 10, by + 36);
    }

    ctx.restore();
  });

  // 7. Title Cartouche (Top Left)
  ctx.save();
  drawRoundedRect(ctx, 36, 34, 690, 74, 10);
  ctx.fillStyle = palette.surface;
  ctx.fill();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (state.zoneLabel.trim()) {
    ctx.fillStyle = palette.accent;
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(state.zoneLabel.toUpperCase(), 54, 55);
  }

  ctx.fillStyle = palette.ink;
  ctx.font =
    state.theme === 'fantasy' || state.theme === 'vintage'
      ? '700 21px Georgia, "Plus Jakarta Sans", serif'
      : '700 21px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  const safeTitle = state.title.trim() || 'MapCue Route';
  ctx.fillText(safeTitle.slice(0, 56), 54, 78);

  if (state.subtitle.trim()) {
    ctx.fillStyle = palette.mutedInk;
    ctx.font = '500 13px "DM Sans", sans-serif';
    ctx.fillText(state.subtitle.slice(0, 82), 54, 97);
  }
  ctx.restore();

  // 8. Distance & Duration Metrics Badge (Top Right)
  if (state.layers.showMetrics && (state.distanceText.trim() || state.durationText.trim())) {
    ctx.save();
    drawRoundedRect(ctx, LOGICAL_WIDTH - 344, 34, 198, 58, 10);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = palette.ink;
    ctx.font = '700 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const metricLine = [state.distanceText.trim(), state.durationText.trim()].filter(Boolean).join(' · ');
    ctx.fillText(metricLine.slice(0, 22), LOGICAL_WIDTH - 245, 61);

    ctx.fillStyle = palette.mutedInk;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(
      `${state.centerLat.toFixed(3)}, ${state.centerLng.toFixed(3)} · Z${state.zoom}`,
      LOGICAL_WIDTH - 245,
      80
    );
    ctx.restore();
  }

  // 9. Compass Rose
  if (state.layers.showCompass) {
    drawCompassRose(ctx, LOGICAL_WIDTH - 84, 84, 32, palette, strings.northLabel);
  }

  // 10. Bottom Legend & True Geographic Scale Bar
  if (state.layers.showLegend) {
    ctx.save();
    drawRoundedRect(ctx, 36, LOGICAL_HEIGHT - 66, LOGICAL_WIDTH - 72, 38, 8);
    ctx.fillStyle = palette.surface;
    ctx.fill();
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = palette.accent;
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(strings.legendTitle, 52, LOGICAL_HEIGHT - 43);

    const iconOrder: StopIconType[] = ['start', 'checkpoint', 'landmark', 'food', 'goal'];
    let lx = 144;
    for (const ic of iconOrder) {
      drawStopGlyph(ctx, ic, lx, LOGICAL_HEIGHT - 47, palette.accent);
      ctx.fillStyle = palette.mutedInk;
      ctx.font = '600 11px "DM Sans", sans-serif';
      ctx.fillText(iconLabels[ic].slice(0, 16), lx + 14, LOGICAL_HEIGHT - 43);
      lx += 142;
    }

    const scaleText = computeScaleLabelForViewport(state.centerLat, state.zoom);
    const scaleX = LOGICAL_WIDTH - 196;
    const scaleY = LOGICAL_HEIGHT - 44;
    ctx.strokeStyle = palette.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(scaleX, scaleY - 5);
    ctx.lineTo(scaleX, scaleY);
    ctx.lineTo(scaleX + 95, scaleY);
    ctx.lineTo(scaleX + 95, scaleY - 5);
    ctx.stroke();

    ctx.fillStyle = palette.ink;
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(scaleText, scaleX + 47, scaleY - 7);

    ctx.fillStyle = palette.mutedInk;
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(strings.scaleLabel, scaleX - 10, scaleY - 1);
    ctx.restore();
  }
}

export const MapCanvasRenderer: React.FC<MapCanvasRendererProps> = ({
  state,
  activeStopId,
  isPlacingMode,
  onPlaceStop,
  onCanvasReady,
  canvasStrings,
  iconLabels,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tileTick, setTileTick] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (onCanvasReady) onCanvasReady(canvas);
    if (!canvas) return;
    renderMapToCanvas(canvas, state, activeStopId, canvasStrings, iconLabels, () => {
      setTileTick((t) => t + 1);
    });
  }, [state, activeStopId, canvasStrings, iconLabels, onCanvasReady, tileTick]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isPlacingMode || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * LOGICAL_WIDTH;
    const py = ((e.clientY - rect.top) / rect.height) * LOGICAL_HEIGHT;

    const pct = canvasXYToPercent(px, py);
    const geo = canvasXYToLatLng(px, py, state.centerLat, state.centerLng, state.zoom);
    onPlaceStop({
      xPct: pct.x,
      yPct: pct.y,
      lat: Number(geo.lat.toFixed(6)),
      lng: Number(geo.lng.toFixed(6)),
    });
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm print-canvas-wrap">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        aria-label={state.title}
        className={`block w-full h-auto aspect-[16/10] ${
          isPlacingMode ? 'cursor-crosshair ring-2 ring-amber-500 ring-offset-2' : 'cursor-default'
        }`}
      />
    </div>
  );
};
