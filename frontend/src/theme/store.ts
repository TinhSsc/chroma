import { create } from 'zustand';

import {
  CUSTOM_FONT_NAME,
  colorForGap,
  DEFAULT_THEME,
  loadSavedTheme,
  MAX_COLORS,
  mixColors,
  newColorId,
  saveTheme,
  type Theme,
  themeFromUrl,
} from './theme';

let customFontFile: File | undefined;

export function getCustomFontFile() {
  return customFontFile;
}

function initialTheme(): Theme {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  return themeFromUrl(window.location.search) ?? loadSavedTheme() ?? DEFAULT_THEME;
}

interface ThemeStore extends Theme {
  setColor: (index: number, hex: string) => void;
  insertMixedColor: (index: number, rightIndex?: number) => void;
  removeColor: (index: number) => void;
  addColor: () => void;
  selectFont: (family: string) => void;
  uploadFont: (file: File) => Promise<void>;
  resetToDefault: () => void;
}

export const useThemeStore = create<ThemeStore>()((set) => ({
  ...initialTheme(),
  setColor: (index, hex) =>
    set((s) => ({
      colors: s.colors.map((c, i) => (i === index ? { ...c, hex } : c)),
    })),
  insertMixedColor: (index, rightIndex = index + 1) =>
    set((s) => {
      const left = s.colors[index];
      const right = s.colors[rightIndex];
      if (!left || !right || s.colors.length >= MAX_COLORS) return s;
      return { colors: [...s.colors, { id: newColorId(), hex: mixColors(left.hex, right.hex) }] };
    }),
  removeColor: (index) =>
    set((s) => {
      if (s.colors.length <= 1) return s;
      return { colors: s.colors.filter((_, i) => i !== index) };
    }),
  addColor: () =>
    set((s) => {
      if (s.colors.length >= MAX_COLORS) return s;
      const hexes = s.colors.map((c) => c.hex);
      const fresh = { id: newColorId(), hex: colorForGap(hexes) };
      return { colors: [...s.colors, fresh] };
    }),
  selectFont: (family) => set({ font: family }),
  uploadFont: async (file) => {
    try {
      const url = URL.createObjectURL(file);
      const face = new FontFace(CUSTOM_FONT_NAME, 'url(' + url + ')');
      await face.load();
      document.fonts.add(face);
      customFontFile = file;
      set({ font: CUSTOM_FONT_NAME });
    } catch (error) {
      console.error('Could not load the font file:', error);
    }
  },
  resetToDefault: () => set({ ...DEFAULT_THEME }),
}));

useThemeStore.subscribe((s) => {
  saveTheme({ colors: s.colors, font: s.font });
});
