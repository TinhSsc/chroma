import type { HTMLAttributes, ReactNode } from 'react';
import { usePreviewPaint } from '@/preview/previewPaint';
import type { Theme } from '@/theme/theme';

export type SampleProps = { theme: Theme };
type Tone = 'paper' | 'ink' | 'accent' | 'wash';

const surfaces = {
  paper: { backgroundColor: [1, '#faf9f6'], color: [2, '#13161e'] },
  ink: { backgroundColor: [2, '#13161e'], color: [1, '#faf9f6'] },
  accent: { backgroundColor: [0, '#2153b0'], color: [1, '#faf9f6'] },
  wash: { backgroundColor: [4, '#e5edf6'], color: [2, '#13161e'], borderColor: [3, '#7cb9d7'] },
} satisfies Record<Tone, Parameters<ReturnType<typeof usePreviewPaint>>[1]>;

interface RegionProps extends HTMLAttributes<HTMLElement>, SampleProps {
  region: string;
  tone?: Tone;
  as?: 'section' | 'header' | 'footer' | 'article' | 'aside' | 'div';
}

export function Region({
  theme,
  region,
  tone = 'paper',
  as: Element = 'section',
  className = '',
  ...props
}: RegionProps) {
  const paint = usePreviewPaint(theme);
  return (
    <Element
      {...props}
      {...paint(region, surfaces[tone])}
      className={`preview-paint demo-region ${className}`}
    />
  );
}

export function PaintText({
  theme,
  region,
  children,
}: SampleProps & { region: string; children: ReactNode }) {
  const paint = usePreviewPaint(theme);
  return (
    <span
      {...paint(region, { color: [-1, 'inherit'] })}
      className="preview-paint"
      data-paint-text=""
    >
      {children}
    </span>
  );
}

export function jumpTo(event: React.MouseEvent<HTMLElement>, id: string) {
  const page = event.currentTarget.closest('.studio-page');
  const target = page?.querySelector<HTMLElement>(`[id="${id}"]`);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'nearest' });
}
