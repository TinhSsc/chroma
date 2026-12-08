export interface ColorEntry {
  id: string;
  hex: string;
}

export interface Theme {
  colors: ColorEntry[];
  font: string;
}

export const DEFAULT_FONT = 'Inter';
export const CUSTOM_FONT_NAME = 'ChromaCustomFont';
export const TIMES_NEW_ROMAN = 'Times New Roman';
const TIMES_FALLBACK = 'Tinos';
export const MAX_COLORS = 12;
const STORAGE_KEY = 'chroma:theme';

export const DEFAULT_THEME: Theme = {
  colors: [
    { id: 'primary', hex: '#0284c7' },
    { id: 'background', hex: '#ffffff' },
    { id: 'ink', hex: '#0f172a' },
    { id: 'accent', hex: '#38bdf8' },
    { id: 'pale', hex: '#e0f2fe' },
  ],
  font: DEFAULT_FONT,
};

let idCounter = 0;
export function newColorId(): string {
  idCounter += 1;
  return (
    'c' + Date.now().toString(36) + idCounter.toString(36) + Math.random().toString(36).slice(2, 6)
  );
}

export function normalizeHex(value: string): string | null {
  const clean = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return (
      '#' +
      clean
        .split('')
        .map((k) => k + k)
        .join('')
    ).toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return ('#' + clean).toLowerCase();
  }
  return null;
}

function rgbFromHex(hex: string): [number, number, number] {
  const clean = hex.replace(/^#/, '');
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = normalizeHex(hex);
  if (!clean) return null;
  const [r, g, b] = rgbFromHex(clean);
  return { r, g, b };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const channel = (v: number) =>
    Math.round(Math.min(255, Math.max(0, v)))
      .toString(16)
      .padStart(2, '0');
  return '#' + channel(r) + channel(g) + channel(b);
}

export function hexToHsl(hex: string): { h: number; s: number; l: number } | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.min(100, Math.max(0, s)) / 100;
  const lig = Math.min(100, Math.max(0, l)) / 100;
  const k = (n: number) => (n + hue / 30) % 12;
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n: number) => lig - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
}

export function mixColors(a: string, b: string): string {
  const colorA = normalizeHex(a);
  const colorB = normalizeHex(b);
  if (!colorA || !colorB) return colorA ?? colorB ?? '#000000';
  const [r1, g1, b1] = rgbFromHex(colorA);
  const [r2, g2, b2] = rgbFromHex(colorB);
  const channel = (x: number, y: number) =>
    Math.round((x + y) / 2)
      .toString(16)
      .padStart(2, '0');
  return '#' + channel(r1, r2) + channel(g1, g2) + channel(b1, b2);
}

export function colorAt(theme: Theme, index: number, fallback: string): string {
  return theme.colors[index]?.hex ?? fallback;
}

export function themeFromUrl(search: string): Theme | null {
  const params = new URLSearchParams(search);
  const colorsRaw = params.get('colors');
  const fontRaw = params.get('font');
  if (!colorsRaw && !fontRaw) return null;
  const hexes = (colorsRaw ?? '')
    .split(',')
    .map((m) => normalizeHex(m))
    .filter((m): m is string => m !== null);
  const source = hexes.length > 0 ? hexes : DEFAULT_THEME.colors.map((c) => c.hex);
  return {
    colors: source.map((hex, i) => ({ id: 'url-' + i, hex })),
    font: fontRaw?.trim() ? fontRaw.trim() : DEFAULT_FONT,
  };
}

export function themeShareUrl(currentUrl: string, theme: Theme): string {
  const url = new URL(currentUrl);
  url.hash = '';
  url.search = new URLSearchParams({
    colors: theme.colors.map(({ hex }) => hex.replace(/^#/, '')).join(','),
    font: theme.font === CUSTOM_FONT_NAME ? DEFAULT_FONT : theme.font,
  }).toString();
  return url.href;
}

export function loadSavedTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as { colors?: unknown; font?: unknown };
    if (!Array.isArray(data.colors) || typeof data.font !== 'string') return null;
    const hexes = data.colors
      .map((m) => (typeof m === 'string' ? normalizeHex(m) : null))
      .filter((m): m is string => m !== null);
    if (hexes.length === 0) return null;
    return {
      colors: hexes.map((hex, i) => ({ id: 'saved-' + i, hex })),
      font: data.font || DEFAULT_FONT,
    };
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme): void {
  try {
    const toSave = {
      colors: theme.colors.map((c) => c.hex),
      font: theme.font === CUSTOM_FONT_NAME ? DEFAULT_FONT : theme.font,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // Storage unavailable; app still runs normally.
  }
}

export function previewFontFamily(family: string): string {
  return family === TIMES_NEW_ROMAN ? `"${family}", "${TIMES_FALLBACK}", serif` : family;
}

export function googleFontStylesheet(selectedFamily: string): string {
  const family = selectedFamily === TIMES_NEW_ROMAN ? TIMES_FALLBACK : selectedFamily;
  return `https://fonts.googleapis.com/css2?family=${family.split(' ').map(encodeURIComponent).join('+')}&display=swap`;
}

export function loadGoogleFont(selectedFamily: string): void {
  const family = selectedFamily === TIMES_NEW_ROMAN ? TIMES_FALLBACK : selectedFamily;
  const slug = family.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const id = 'chroma-font-' + slug;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = googleFontStylesheet(selectedFamily);
  document.head.appendChild(link);
}

export function nextColorAfter(hex: string): string {
  const hsl = hexToHsl(hex);
  if (!hsl) return '#38bdf8';
  const rotated = hslToHex(hsl.h + 40, hsl.s, hsl.l);
  if (normalizeHex(rotated) === normalizeHex(hex)) {
    return hslToHex(hsl.h, hsl.s, hsl.l > 50 ? hsl.l - 30 : hsl.l + 30);
  }
  return rotated;
}

export function compareColors(a: string, b: string): number {
  const ha = hexToHsl(a) ?? { h: 0, s: 0, l: 0 };
  const hb = hexToHsl(b) ?? { h: 0, s: 0, l: 0 };
  const ca = ha.s >= 10;
  const cb = hb.s >= 10;
  if (ca !== cb) return ca ? -1 : 1;
  if (ca && cb) {
    if (ha.h !== hb.h) return ha.h - hb.h;
    if (ha.s !== hb.s) return hb.s - ha.s;
    return hb.l - ha.l;
  }
  return hb.l - ha.l;
}

export function paletteByHue(colors: ColorEntry[]): ColorEntry[] {
  return [...colors].sort((a, b) => compareColors(a.hex, b.hex));
}

export function sortByHue(colors: string[]): string[] {
  return [...colors].sort(compareColors);
}

export function insertInHueOrder(colors: string[], color: string): string[] {
  const out = [...colors];
  const idx = out.findIndex((c) => compareColors(color, c) < 0);
  if (idx < 0) out.push(color);
  else out.splice(idx, 0, color);
  return out;
}

export function colorForGap(colors: string[]): string {
  const chromatic: { h: number; s: number; l: number }[] = [];
  for (const hex of colors) {
    const hsl = hexToHsl(hex);
    if (hsl && hsl.s >= 10) chromatic.push(hsl);
  }
  const last = colors[colors.length - 1] ?? '#0284c7';
  if (chromatic.length === 0) return nextColorAfter(last);
  chromatic.sort((a, b) => a.h - b.h);
  let bestHue = chromatic[0].h;
  let bestS = chromatic[0].s;
  let bestL = chromatic[0].l;
  let bestGap = -1;
  for (let i = 0; i < chromatic.length; i++) {
    const cur = chromatic[i];
    const nxt = chromatic[(i + 1) % chromatic.length];
    const nxtHue = i === chromatic.length - 1 ? nxt.h + 360 : nxt.h;
    const gap = nxtHue - cur.h;
    if (gap > bestGap) {
      bestGap = gap;
      bestHue = cur.h + gap / 2;
      bestS = (cur.s + nxt.s) / 2;
      bestL = (cur.l + nxt.l) / 2;
    }
  }
  return hslToHex(bestHue, bestS, bestL);
}
