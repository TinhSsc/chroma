import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME } from '@/theme/theme';
import { SAMPLE_PAGES } from './index';

describe('SAMPLE_PAGES', () => {
  it('registers nine samples with stable IDs and Showcase last', () => {
    const ids = SAMPLE_PAGES.map(({ id }) => id);
    expect(ids).toEqual([
      'sample_1',
      'sample_2',
      'dashboard',
      'store',
      'portfolio',
      'docs',
      'booking',
      'inbox',
      'showcase',
    ]);
  });

  it('renders each page and its standalone sections with identifiable paint targets', () => {
    const registeredRegions = new Set<string>();
    for (const sample of SAMPLE_PAGES) {
      expect(sample.parts.length).toBeGreaterThan(0);
      expect(new Set(sample.parts.map(({ id }) => id)).size).toBe(sample.parts.length);

      for (const view of [sample, ...sample.parts]) {
        const markup = renderToStaticMarkup(
          createElement(view.Component, { theme: DEFAULT_THEME }),
        );
        const regions = [...markup.matchAll(/data-color-region="([^"]+)"/g)].map(
          (match) => match[1],
        );
        expect(regions.length, view.name).toBeGreaterThan(0);
        expect(new Set(regions).size, view.name).toBe(regions.length);
        if (view === sample) {
          for (const region of regions) {
            expect(registeredRegions.has(region), region).toBe(false);
            registeredRegions.add(region);
          }
        }
      }
    }
  });
});
