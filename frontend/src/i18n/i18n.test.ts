import { describe, expect, it } from 'vitest';

import { en } from './dictionaries/en';
import { vi } from './dictionaries/vi';
import { format } from './format';

function flattenKeys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return value !== null && typeof value === 'object' ? flattenKeys(value, path) : [path];
  });
}

describe('format', () => {
  it('replaces {placeholders} with values', () => {
    expect(format('Color {hex}', { hex: '#fff' })).toBe('Color #fff');
  });

  it('keeps unknown placeholders untouched', () => {
    expect(format('Hi {name}', {})).toBe('Hi {name}');
  });
});

describe('dictionaries', () => {
  it('vi has exactly the same keys as en', () => {
    expect(flattenKeys(vi).sort()).toEqual(flattenKeys(en).sort());
  });
});
