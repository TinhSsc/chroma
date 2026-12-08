import type { Dict } from '@/i18n/dictionaries/en';
import type { Locale } from '@/i18n/I18nProvider';
import { getCustomFontFile } from '@/theme/store';
import {
  CUSTOM_FONT_NAME,
  googleFontStylesheet,
  previewFontFamily,
  type Theme,
  themeShareUrl,
} from '@/theme/theme';

export type ExportFormat = 'png' | 'css' | 'skill' | 'html' | 'copy' | 'share';

type PaintProperty = 'background-color' | 'border-color' | 'color';

export interface PreviewExport {
  filename: string;
  sample: string;
  view: string;
  device: string;
  width: number;
  locale: Locale;
  theme: Theme;
  painted: { region: string; hex: string; properties: PaintProperty[] }[];
}

export function paintedRegions(
  page: HTMLElement,
  theme: Theme,
  assignments: Readonly<Record<string, string>>,
): PreviewExport['painted'] {
  return Array.from(page.querySelectorAll<HTMLElement>('[data-color-region]')).flatMap((node) => {
    const region = node.dataset.colorRegion ?? '';
    const color = theme.colors.find(({ id }) => id === assignments[region]);
    if (!color) return [];
    const { backgroundColor, borderColor, color: text } = node.style;
    const properties: PaintProperty[] = backgroundColor
      ? ['background-color']
      : borderColor
        ? ['border-color']
        : ['color'];
    if (!backgroundColor && borderColor && text === borderColor) properties.push('color');
    return [{ region, hex: color.hex, properties }];
  });
}

export function previewDetails(data: PreviewExport, t: Dict): string {
  const labels = t.previewActions;
  return [
    `${t.preview.samplePage}: ${data.sample}`,
    `${t.preview.title}: ${data.view} · ${data.device}`,
    `${labels.size}: ${data.width}px`,
    `${labels.palette}: ${data.theme.colors.map(({ hex }) => hex).join(', ')}`,
    `${labels.font}: ${data.theme.font}`,
    ...(data.painted.length
      ? [`${labels.painted}:`, ...data.painted.map(({ region, hex }) => `- ${region}: ${hex}`)]
      : []),
  ].join('\n');
}

function cssString(value: string): string {
  return `"${value.replace(/["\\\n\r\f]/g, (character) => `\\${character.codePointAt(0)?.toString(16)} `)}"`;
}

export function previewCss(data: PreviewExport): string {
  const palette = data.theme.colors.map(
    ({ hex }, index) => `  --chroma-color-${index + 1}: ${hex};`,
  );
  const font = cssString(data.theme.font);
  const p = [
    '.chroma-preview {',
    ...palette,
    `  --chroma-font: ${font};`,
    `  --chroma-preview-width: ${data.width}px;`,
    '  font-family: var(--chroma-font), sans-serif;',
    '}',
  ];
  for (const { region, hex, properties } of data.painted) {
    p.push(
      '',
      `.chroma-preview [data-color-region=${cssString(region)}] {`,
      ...properties.map((property) => `  ${property}: ${hex};`),
      '}',
    );
  }
  return `${p.join('\n')}\n`;
}

export function previewSkill(data: PreviewExport, t: Dict): string {
  const labels = t.previewActions;
  return [
    '---',
    'name: recreate-chroma-preview',
    `description: "${labels.skillDescription}"`,
    '---',
    '',
    `# ${labels.skillTitle}`,
    '',
    labels.skillInstructions,
    '',
    previewDetails(data, t),
    '',
    '```css',
    previewCss(data).trimEnd(),
    '```',
    '',
  ].join('\n');
}

function download(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function createCapture(page: HTMLElement, width: number) {
  const host = document.createElement('div');
  host.inert = true;
  host.style.cssText = 'position:fixed; inset:0 auto auto -100000px; pointer-events:none';
  const clone = page.cloneNode(true) as HTMLElement;
  clone.style.width = `${width}px`;
  clone.style.maxWidth = 'none';
  clone.style.transform = 'none';
  clone.style.opacity = '1';
  clone.style.boxShadow = 'none';
  for (const node of clone.querySelectorAll('[data-color-trace], [data-color-drop]')) {
    node.removeAttribute('data-color-trace');
    node.removeAttribute('data-color-drop');
  }
  const selects = page.querySelectorAll('select');
  for (const [index, select] of [...clone.querySelectorAll('select')].entries()) {
    select.value = selects[index].value;
    for (const option of select.options) option.toggleAttribute('selected', option.selected);
  }
  host.append(clone);
  page.parentElement?.append(host);
  return { host, clone };
}

function dataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function fetchFontStyles(family: string): Promise<string> {
  const signal = AbortSignal.timeout(15_000);
  const response = await fetch(googleFontStylesheet(family), { signal });
  if (!response.ok) throw new Error('Could not load preview font stylesheet');
  const css = await response.text();
  const sources = new Set(
    Array.from(
      css.matchAll(/url\(["']?(https:\/\/fonts\.gstatic\.com\/[^\s"')]+)["']?\)/g),
      (match) => match[1],
    ),
  );
  const embedded = await Promise.all(
    [...sources].map(async (source) => {
      const font = await fetch(source, { signal });
      if (!font.ok) throw new Error('Could not load preview font');
      return [source, await dataUrl(await font.blob())] as const;
    }),
  );
  return embedded.reduce((styles, [source, url]) => styles.replaceAll(source, url), css);
}

function toHtml(svgUrl: string, data: PreviewExport): string {
  const svg = decodeURIComponent(svgUrl.slice(svgUrl.indexOf(',') + 1));
  const xml = new DOMParser().parseFromString(svg, 'image/svg+xml');
  const snapshot = xml.getElementsByTagName('foreignObject')[0]?.firstElementChild;
  if (!snapshot) throw new Error('Preview capture produced no HTML');
  const doc = document.implementation.createHTMLDocument(`${data.sample} · ${data.view}`);
  doc.documentElement.lang = data.locale;
  const charset = doc.createElement('meta');
  charset.setAttribute('charset', 'UTF-8');
  doc.head.prepend(charset);
  const viewport = doc.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  doc.head.append(viewport);
  doc.body.style.margin = '0';
  doc.body.append(doc.importNode(snapshot, true));
  return `<!doctype html>\n${doc.documentElement.outerHTML}\n`;
}

async function downloadCapture(format: 'png' | 'html', data: PreviewExport, page: HTMLElement) {
  const file = data.theme.font === CUSTOM_FONT_NAME ? getCustomFontFile() : undefined;
  const { host, clone } = createCapture(page, data.width);
  try {
    const { toBlob, toSvg } = await import('html-to-image');
    await document.fonts.ready;
    const fontEmbedCSS = file
      ? `@font-face { font-family: ${cssString(CUSTOM_FONT_NAME)}; src: url("${await dataUrl(file)}"); }`
      : await fetchFontStyles(data.theme.font);
    const options = {
      width: data.width,
      height: Math.ceil(clone.getBoundingClientRect().height),
      fontEmbedCSS,
      pixelRatio: 1,
      style: { fontFamily: previewFontFamily(data.theme.font) },
    };
    if (format === 'png') {
      const png = await toBlob(clone, options);
      if (!png) throw new Error('Preview capture produced no PNG');
      download(`${data.filename}.png`, png);
    } else {
      const html = toHtml(await toSvg(clone, options), data);
      download(`${data.filename}.html`, new Blob([html], { type: 'text/html;charset=utf-8' }));
    }
  } finally {
    host.remove();
  }
}

export async function exportPreview(
  format: ExportFormat,
  data: PreviewExport,
  t: Dict,
  page: HTMLElement,
) {
  switch (format) {
    case 'copy':
      return navigator.clipboard.writeText(previewDetails(data, t));
    case 'share':
      return navigator.clipboard.writeText(themeShareUrl(window.location.href, data.theme));
    case 'css':
      return download(
        `${data.filename}.css`,
        new Blob([previewCss(data)], { type: 'text/css;charset=utf-8' }),
      );
    case 'skill':
      return download(
        'SKILL.md',
        new Blob([previewSkill(data, t)], { type: 'text/markdown;charset=utf-8' }),
      );
    case 'png':
    case 'html':
      return downloadCapture(format, data, page);
  }
}
