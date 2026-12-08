import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME } from '@/theme/theme';
import { isContextState, states } from './catalog';
import { Showcase } from './Showcase';

const required = [
  'Button',
  'Icon Button',
  'Floating Button',
  'Input',
  'Textarea',
  'Select',
  'Checkbox',
  'Radio Button',
  'Switch',
  'Slider',
  'Tabs',
  'Accordion',
  'Dropdown Menu',
  'Navigation Bar',
  'Sidebar',
  'Card',
  'Badge',
  'Avatar',
  'Tooltip',
  'Popover',
  'Modal',
  'Dialog',
  'Drawer',
  'Toast',
  'Alert',
  'Table',
  'Pagination',
  'Progress Bar',
  'Skeleton',
  'Loading Spinner',
  'Breadcrumb',
  'Context Menu',
  'Chart',
  'Scrollbar',
  'Divider',
];

describe('component showcase', () => {
  it('ships exactly the ten requested comparison states', () => {
    expect(states).toEqual([
      'Default',
      'Hover',
      'Active',
      'Pressed',
      'Focus',
      'Selected',
      'Disabled',
      'Loading',
      'Error',
      'Success',
    ]);
  });

  it.each(states)(
    'renders all 35 named examples in %s with independent text and border targets',
    (state) => {
      const markup = renderToStaticMarkup(
        createElement(Showcase, { theme: DEFAULT_THEME, initialState: state }),
      );
      const rendered = [...markup.matchAll(/aria-label="([^"]+) demo"/g)].map((match) => match[1]);
      expect(rendered.sort()).toEqual([...required].sort());
      expect(markup.match(new RegExp(`data-example-state="${state}"`, 'g'))).toHaveLength(
        required.length,
      );
      for (const name of required) {
        expect(markup).toContain(`data-color-region="Showcase:${name}:title"`);
        expect(markup).toContain(`data-color-region="Showcase:${name}:border"`);
      }
    },
  );

  it('identifies illustrative states for static content', () => {
    expect(isContextState('Divider', 'Focus')).toBe(true);
    expect(isContextState('Divider', 'Default')).toBe(false);
    expect(isContextState('Button', 'Loading')).toBe(false);
    expect(isContextState('Checkbox', 'Selected')).toBe(false);
  });
});
