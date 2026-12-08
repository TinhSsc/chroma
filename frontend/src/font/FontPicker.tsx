import { useEffect, useMemo, useRef, useState } from 'react';

import { SearchIcon } from '@/components/lucide-animated/search';
import { UploadIcon } from '@/components/lucide-animated/upload';
import { useI18n } from '@/i18n/I18nProvider';
import { cn } from '@/lib/utils';
import { loadGoogleFont, previewFontFamily, TIMES_NEW_ROMAN } from '@/theme/theme';

import { FONT_LIST } from './fontList';

const FONT_OPTIONS = [...FONT_LIST, TIMES_NEW_ROMAN].sort((a, b) => a.localeCompare(b, 'en'));

interface FontPickerProps {
  currentFont: string;
  onSelectFont: (family: string) => void;
  onUploadFont: (file: File) => void;
}

export function FontPicker({ currentFont, onSelectFont, onUploadFont }: FontPickerProps) {
  const { t } = useI18n();
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const filtered = useMemo(
    () => FONT_OPTIONS.filter((family) => family.toLowerCase().includes(search)),
    [search],
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          const family = target.getAttribute('data-font-family');
          if (family) loadGoogleFont(family);
          observer.unobserve(target);
        }
      },
      { root: list },
    );
    for (let index = 0; index < filtered.length; index += 1) {
      observer.observe(list.children[index]);
    }
    return () => observer.disconnect();
  }, [filtered]);

  return (
    <section className="studio-panel studio-fonts flex min-h-0 flex-col p-4">
      <div className="mb-3 flex shrink-0 items-center justify-between">
        <h2 className="text-sm font-semibold">{t.fonts.title}</h2>
        <label
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md hover:bg-accent focus-within:ring-2 focus-within:ring-ring"
          title={t.fonts.uploadFont}
        >
          <UploadIcon size={18} />
          <input
            type="file"
            accept=".woff2,.woff,.ttf,.otf"
            className="sr-only"
            aria-label={t.fonts.uploadFont}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onUploadFont(file);
              e.target.value = '';
            }}
          />
        </label>
      </div>
      <div className="relative mb-2 shrink-0">
        <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground">
          <SearchIcon size={16} />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            if (listRef.current) listRef.current.scrollTop = 0;
            setQuery(e.target.value);
          }}
          placeholder={t.fonts.searchPlaceholder}
          aria-label={t.fonts.searchPlaceholder}
          className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus:ring-ring"
        />
      </div>
      <ul
        ref={listRef}
        className="slim-scroll max-h-56 min-h-0 overflow-y-auto rounded-lg border border-input"
      >
        {filtered.map((family, index) => (
          <li
            key={family}
            data-font-family={family}
            className={
              index >= 7
                ? '[contain-intrinsic-block-size:2rem] [content-visibility:auto]'
                : undefined
            }
          >
            <button
              type="button"
              onClick={() => onSelectFont(family)}
              aria-pressed={family === currentFont}
              style={{ fontFamily: previewFontFamily(family) }}
              className={cn(
                'block h-8 w-full truncate px-3 text-left text-sm hover:bg-accent',
                family === currentFont && 'bg-accent font-semibold',
              )}
            >
              {family}
            </button>
          </li>
        ))}
        {filtered.length === 0 ? (
          <li className="px-3 py-2 text-sm text-muted-foreground">{t.fonts.noFonts}</li>
        ) : null}
      </ul>
    </section>
  );
}
