import { describe, expect, it } from 'vitest';

import { useThemeStore } from './store';
import {
  insertInHueOrder,
  MAX_COLORS,
  mixColors,
  nextColorAfter,
  normalizeHex,
  paletteByHue,
  sortByHue,
  themeFromUrl,
} from './theme';

const entry = (id: string, hex: string) => ({ id, hex });
const hexesOf = (colors: { hex: string }[]) => colors.map((c) => c.hex);

describe('normalizeHex', () => {
  it('normalizes 3-digit hex and trims whitespace', () => {
    expect(normalizeHex('  #0AF ')).toBe('#00aaff');
  });

  it('rejects non-hex colors', () => {
    expect(normalizeHex('khong-phai-mau')).toBeNull();
  });
});

describe('mixColors', () => {
  it('mixes black and white to mid gray', () => {
    expect(mixColors('#000000', '#ffffff')).toBe('#808080');
  });
});

describe('themeFromUrl', () => {
  it('reads colors and font from URL', () => {
    const theme = themeFromUrl('?colors=0284c7,fff&font=Inter');
    expect(theme?.colors.map((c) => c.hex)).toEqual(['#0284c7', '#ffffff']);
    expect(theme?.font).toBe('Inter');
  });

  it('returns null when URL has no theme', () => {
    expect(themeFromUrl('')).toBeNull();
    expect(themeFromUrl('?abc=1')).toBeNull();
  });
});

describe('nextColorAfter', () => {
  it('next color differs from the given color, even for gray', () => {
    expect(nextColorAfter('#808080')).not.toBe('#808080');
    expect(nextColorAfter('#0284c7')).toMatch(/^#[0-9a-f]{6}$/);
    expect(nextColorAfter('#0284c7')).not.toBe('#0284c7');
  });
});

describe('sortByHue / insertInHueOrder', () => {
  it('orders chromatic colors by hue, then neutrals light to dark', () => {
    expect(sortByHue(['#0000ff', '#ffffff', '#00ff00', '#ff0000', '#808080'])).toEqual([
      '#ff0000',
      '#00ff00',
      '#0000ff',
      '#ffffff',
      '#808080',
    ]);
  });

  it('inserts a new color in the middle at its hue position', () => {
    expect(insertInHueOrder(['#ff0000', '#0000ff'], '#00ff00')).toEqual([
      '#ff0000',
      '#00ff00',
      '#0000ff',
    ]);
  });
});

describe('useThemeStore colors', () => {
  it('removeColor never deletes the last color', () => {
    useThemeStore.setState({ colors: [entry('a', '#111111')] });
    useThemeStore.getState().removeColor(0);
    expect(useThemeStore.getState().colors).toHaveLength(1);
  });

  it('removeColor deletes exactly the picked swatch', () => {
    useThemeStore.setState({
      colors: [entry('a', '#111111'), entry('b', '#222222'), entry('c', '#333333')],
    });
    useThemeStore.getState().removeColor(1);
    expect(hexesOf(useThemeStore.getState().colors)).toEqual(['#111111', '#333333']);
  });

  it('addColor fills the largest hue gap without reassigning existing preview slots', () => {
    useThemeStore.setState({
      colors: [entry('a', '#ff0000'), entry('b', '#0000ff')],
    });
    useThemeStore.getState().addColor();
    const colors = useThemeStore.getState().colors;
    expect(colors).toHaveLength(3);
    expect(colors[0].hex).toBe('#ff0000');
    expect(colors[1].hex).toBe('#0000ff');
    expect(colors[2].hex).toBe('#00ff00');
    expect(hexesOf(paletteByHue(colors))).toEqual(['#ff0000', '#00ff00', '#0000ff']);
  });

  it('addColor respects the palette cap', () => {
    useThemeStore.setState({
      colors: Array.from({ length: MAX_COLORS }, (_, i) => entry('c' + i, '#0284c7')),
    });
    useThemeStore.getState().addColor();
    expect(useThemeStore.getState().colors).toHaveLength(MAX_COLORS);
  });

  it('reorders the display after an edit and keeps duplicate color IDs distinct', () => {
    useThemeStore.setState({
      colors: [entry('a', '#0000ff'), entry('b', '#00ff00'), entry('c', '#ff0000')],
    });
    useThemeStore.getState().setColor(0, '#ff0000');
    const colors = useThemeStore.getState().colors;
    expect(colors.map((c) => c.id)).toEqual(['a', 'b', 'c']);
    expect(paletteByHue(colors).map((c) => c.id)).toEqual(['a', 'c', 'b']);
  });
});
