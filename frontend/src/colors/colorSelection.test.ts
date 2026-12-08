import { describe, expect, it } from 'vitest';
import { colorSelection, initialColorSelection } from './colorSelection';

describe('selecting a swatch', () => {
  const select = { type: 'select', id: 'accent' } as const;

  it('opens the target chooser on an explicit selection and keeps it open when switching colors', () => {
    const first = colorSelection(initialColorSelection, select);
    expect(first).toEqual({ id: 'accent', applying: true });
    expect(colorSelection(first, { type: 'select', id: 'ink' })).toEqual({
      id: 'ink',
      applying: true,
    });
  });

  it('lets a second tap or dismissal close the chooser without clearing the selected color', () => {
    const active = colorSelection(initialColorSelection, select);
    const closed = { id: 'accent', applying: false };
    expect(colorSelection(active, select)).toEqual(closed);
    expect(colorSelection(active, { type: 'dismiss' })).toEqual(closed);
    expect(colorSelection(closed, select)).toEqual(active);
  });

  it('preserves whether the chooser is open when a color is dragged', () => {
    const active = colorSelection(initialColorSelection, select);
    expect(colorSelection(active, { type: 'drop', id: 'ink' })).toEqual({
      id: 'ink',
      applying: true,
    });
    expect(colorSelection(initialColorSelection, { type: 'drop', id: 'ink' })).toEqual({
      id: 'ink',
      applying: false,
    });
  });

  it('clears the selection and closes the chooser on reset', () => {
    const active = colorSelection(initialColorSelection, select);
    expect(colorSelection(active, { type: 'reset' })).toEqual(initialColorSelection);
  });
});
