import { MotionConfig } from 'motion/react';
import { useEffect, useReducer, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { ColorBar, type ColorDrag } from '@/colors/ColorBar';
import { colorSelection, initialColorSelection } from '@/colors/colorSelection';
import { RotateCCWIcon } from '@/components/lucide-animated/rotate-ccw';
import { Button, buttonVariants } from '@/components/ui/button';
import { FontPicker } from '@/font/FontPicker';
import { useI18n } from '@/i18n/I18nProvider';
import { Preview } from '@/preview/Preview';
import { useThemeStore } from '@/theme/store';
import { CUSTOM_FONT_NAME, loadGoogleFont, paletteByHue } from '@/theme/theme';

interface PreviewColors {
  assignments: Record<string, string>;
  previous?: Record<string, string>;
}

function Studio() {
  const { t, locale, setLocale } = useI18n();
  const colors = useThemeStore((s) => s.colors);
  const font = useThemeStore((s) => s.font);
  const setColor = useThemeStore((s) => s.setColor);
  const insertMixedColor = useThemeStore((s) => s.insertMixedColor);
  const removeColor = useThemeStore((s) => s.removeColor);
  const addColor = useThemeStore((s) => s.addColor);
  const selectFont = useThemeStore((s) => s.selectFont);
  const uploadFont = useThemeStore((s) => s.uploadFont);
  const resetToDefault = useThemeStore((s) => s.resetToDefault);
  const theme = { colors, font };
  const [{ id: selectedId, applying }, dispatchSelection] = useReducer(
    colorSelection,
    initialColorSelection,
  );
  const [tracing, setTracing] = useState(false);
  const [drag, setDrag] = useState<ColorDrag | null>(null);
  const [previewColors, setPreviewColors] = useState<PreviewColors>({ assignments: {} });
  const selected = colors.find((color) => color.id === selectedId) ?? paletteByHue(colors)[0];
  const targetAt = (position: ColorDrag) =>
    document.elementFromPoint(position.x, position.y)?.closest<HTMLElement>('[data-color-region]');
  const assign = (region: string, id: string) => {
    setPreviewColors((current) =>
      current.assignments[region] === id
        ? current
        : {
            assignments: { ...current.assignments, [region]: id },
            previous: current.assignments,
          },
    );
  };

  useEffect(() => {
    if (!applying) return;
    const cancel = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dispatchSelection({ type: 'dismiss' });
    };
    window.addEventListener('keydown', cancel);
    return () => window.removeEventListener('keydown', cancel);
  }, [applying]);

  useEffect(() => {
    if (font !== CUSTOM_FONT_NAME) loadGoogleFont(font);
  }, [font]);

  useEffect(() => {
    document.title = t.app.title;
  }, [t]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="studio-shell">
        <header className="studio-header flex shrink-0 items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-semibold tracking-tight leading-tight">Chroma</h1>
            <p className="text-xs text-muted-foreground">{t.app.subtitle}</p>
          </div>
          <div className="flex items-center gap-1">
            <select
              className={buttonVariants({ size: 'sm', className: 'cursor-pointer px-2' })}
              name="language"
              aria-label={t.app.language}
              value={locale}
              onChange={(event) => setLocale(event.currentTarget.value === 'vi' ? 'vi' : 'en')}
            >
              <option value="en">EN</option>
              <option value="vi">VI</option>
            </select>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => {
                resetToDefault();
                setPreviewColors({ assignments: {} });
                dispatchSelection({ type: 'reset' });
              }}
              title={t.app.resetTheme}
              aria-label={t.app.resetTheme}
            >
              <RotateCCWIcon size={18} />
            </Button>
          </div>
        </header>
        <ColorBar
          colors={colors}
          selectedId={selected?.id ?? ''}
          tracing={tracing}
          onSelect={(id) => dispatchSelection({ type: 'select', id })}
          onToggleTrace={() => setTracing(!tracing)}
          onChangeColor={(id, hex) =>
            setColor(
              useThemeStore.getState().colors.findIndex((entry) => entry.id === id),
              hex,
            )
          }
          onDrag={setDrag}
          onDrop={(position) => {
            dispatchSelection({ type: 'drop', id: position.id });
            const region = targetAt(position)?.dataset.colorRegion;
            if (region) assign(region, position.id);
          }}
          onInsertMix={insertMixedColor}
          onRemoveColor={(index) => {
            if (colors[index]?.id === selectedId) dispatchSelection({ type: 'reset' });
            removeColor(index);
          }}
          onAddColor={addColor}
        />
        <main className="studio-main flex min-h-0 min-w-0 flex-col">
          <section className="flex min-w-0 flex-1 flex-col lg:min-h-0">
            <Preview
              theme={theme}
              selected={selected}
              tracing={tracing}
              applying={applying}
              dragging={drag !== null}
              target={drag ? targetAt(drag)?.dataset.colorRegion : undefined}
              assignments={previewColors.assignments}
              onAssign={assign}
              canUndo={previewColors.previous !== undefined}
              onUndo={() => {
                setPreviewColors((current) =>
                  current.previous ? { assignments: current.previous } : current,
                );
              }}
            />
          </section>
        </main>
        <FontPicker
          currentFont={font}
          onSelectFont={selectFont}
          onUploadFont={(file) => void uploadFont(file)}
        />
        {drag && (
          <div
            className="studio-drag-chip"
            aria-hidden="true"
            style={{
              transform: `translate3d(${drag.x + 9}px, ${drag.y + 9}px, 0)`,
              background: colors.find((color) => color.id === drag.id)?.hex,
            }}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Studio />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
