import { createContext, useContext } from 'react';

import type { Theme } from '@/theme/theme';

export const ColorAssignments = createContext<Readonly<Record<string, string>>>({});

type Paint = [index: number, fallback: string];
type Paints = Partial<Record<'backgroundColor' | 'color' | 'borderColor', Paint>>;

export function usePreviewPaint(theme: Theme) {
  const assignments = useContext(ColorAssignments);
  return (region: string, paints: Paints) => {
    const style = {
      backgroundColor: undefined as string | undefined,
      color: undefined as string | undefined,
      borderColor: undefined as string | undefined,
    };
    const colorIds = new Set<string>();
    const dropProperty = paints.backgroundColor
      ? 'backgroundColor'
      : paints.borderColor
        ? 'borderColor'
        : 'color';
    const assigned = theme.colors.find((entry) => entry.id === assignments[region]);

    for (const property of ['backgroundColor', 'color', 'borderColor'] as const) {
      const paint = paints[property];
      if (!paint) continue;
      const linked = !paints.backgroundColor && paint[0] === paints[dropProperty]?.[0];
      const entry =
        (property === dropProperty || linked ? assigned : undefined) ?? theme.colors[paint[0]];
      style[property] = entry?.hex ?? paint[1];
      if (entry) colorIds.add(entry.id);
    }

    return {
      'data-color-region': region,
      'data-color-ids': [...colorIds].join(' '),
      style,
    };
  };
}
