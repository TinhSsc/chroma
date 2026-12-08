import { describe, expect, it } from 'vitest';
import { en } from '@/i18n/dictionaries/en';
import { vi } from '@/i18n/dictionaries/vi';
import { CUSTOM_FONT_NAME, DEFAULT_FONT, themeFromUrl, themeShareUrl } from '@/theme/theme';
import { type PreviewExport, previewCss, previewDetails, previewSkill } from './exportPreview';

const preview: PreviewExport = {
  filename: 'chroma-dashboard-revenue-mobile',
  sample: 'Dashboard · Ledger',
  view: 'Revenue chart',
  device: 'Mobile',
  width: 390,
  locale: 'en',
  theme: {
    colors: [
      { id: 'blue', hex: '#0077AA' },
      { id: 'white', hex: '#FFFFFF' },
    ],
    font: 'JetBrains Mono',
  },
  painted: [{ region: 'Ledger:revenue', hex: '#0077AA', properties: ['background-color'] }],
};

describe('preview export text', () => {
  it('shares the current color order and font using the existing URL reader', () => {
    const url = new URL(themeShareUrl('https://example.test/chroma/?old=value#top', preview.theme));
    const restored = themeFromUrl(url.search);
    expect(url.pathname).toBe('/chroma/');
    expect(url.searchParams.has('old')).toBe(false);
    expect(restored?.colors.map(({ hex }) => hex)).toEqual(['#0077aa', '#ffffff']);
    expect(restored?.font).toBe('JetBrains Mono');
  });

  it('uses the default font when sharing a locally uploaded font', () => {
    const url = new URL(
      themeShareUrl('https://example.test/', { ...preview.theme, font: CUSTOM_FONT_NAME }),
    );
    expect(themeFromUrl(url.search)?.font).toBe(DEFAULT_FONT);
  });

  it('keeps palette order and the visible region overrides', () => {
    expect(previewCss(preview)).toContain(
      '--chroma-color-1: #0077AA;\n  --chroma-color-2: #FFFFFF;',
    );
    expect(previewCss(preview)).toContain('--chroma-preview-width: 390px;');
    expect(previewCss(preview)).toContain(
      '[data-color-region="Ledger:revenue"] {\n  background-color: #0077AA;',
    );
  });

  it('localizes the clipboard and skill document', () => {
    expect(previewDetails(preview, en)).toContain('Sample page: Dashboard · Ledger');
    expect(previewDetails(preview, vi)).toContain('Bảng màu: #0077AA, #FFFFFF');
    expect(previewDetails(preview, vi)).toContain('- Ledger:revenue: #0077AA');
    expect(previewSkill(preview, en)).toContain('# Recreate this Chroma preview');
    expect(previewSkill(preview, vi)).toContain('# Tái tạo bản xem trước Chroma');
    expect(previewSkill(preview, vi)).toContain(previewCss(preview).trimEnd());
  });
});
