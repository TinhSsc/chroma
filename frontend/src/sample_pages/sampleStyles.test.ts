/// <reference types="node" />

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('sample stylesheet cascade', () => {
  it('registers Tailwind layers before loading styles for sample pages', () => {
    const studioStyles = readFileSync(new URL('../index.css', import.meta.url), 'utf8');
    const tailwind = studioStyles.indexOf('@import "tailwindcss";');
    const samples = studioStyles.indexOf('@import "./sample_pages/samples.css";');

    expect(tailwind).toBeGreaterThanOrEqual(0);
    expect(samples).toBeGreaterThan(tailwind);
  });

  it('does not load the sample layer early through the React component', () => {
    const layout = readFileSync(new URL('./SampleLayout.tsx', import.meta.url), 'utf8');
    expect(layout).not.toMatch(/import\s+['"]\.\/samples\.css['"]/);
  });
});
