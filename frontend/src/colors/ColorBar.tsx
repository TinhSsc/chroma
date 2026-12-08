import { AnimatePresence, motion } from 'motion/react';
import { type PointerEvent, useLayoutEffect, useRef, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { createPortal } from 'react-dom';

import { EyeIcon } from '@/components/lucide-animated/eye';
import { EyeOffIcon } from '@/components/lucide-animated/eye-off';
import { PlusIcon } from '@/components/lucide-animated/plus';
import { StudioIcon } from '@/components/lucide-animated/studio-icon';
import { XIcon } from '@/components/lucide-animated/x';
import { Button } from '@/components/ui/button';
import { format } from '@/i18n/format';
import { useI18n } from '@/i18n/I18nProvider';
import { type ColorEntry, MAX_COLORS, normalizeHex, paletteByHue } from '@/theme/theme';

const PALETTE_COLUMNS = 3;

function swatchPosition(index: number) {
  const row = Math.floor(index / PALETTE_COLUMNS);
  const offset = index % PALETTE_COLUMNS;
  const reversed = row % 2 === 1;
  return {
    style: { gridRow: row + 1, gridColumn: reversed ? PALETTE_COLUMNS - offset : offset + 1 },
    'data-mix-side': offset === PALETTE_COLUMNS - 1 ? 'below' : reversed ? 'left' : 'right',
  };
}

interface ColorBarProps {
  colors: ColorEntry[];
  selectedId: string;
  tracing: boolean;
  onSelect: (id: string) => void;
  onToggleTrace: () => void;
  onChangeColor: (id: string, hex: string) => void;
  onInsertMix: (left: number, right: number) => void;
  onRemoveColor: (index: number) => void;
  onAddColor: () => void;
  onDrag: (position: ColorDrag | null) => void;
  onDrop: (position: ColorDrag) => void;
}

export interface ColorDrag {
  id: string;
  x: number;
  y: number;
}

interface EyeDropperWindow {
  EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> };
}

export function ColorBar({
  colors,
  selectedId,
  tracing,
  onSelect,
  onToggleTrace,
  onChangeColor,
  onInsertMix,
  onRemoveColor,
  onAddColor,
  onDrag,
  onDrop,
}: ColorBarProps) {
  const { t } = useI18n();
  const palette = paletteByHue(colors);
  const [pickerId, setPickerId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const anchor = useRef<HTMLButtonElement | null>(null);
  const repositionPicker = useRef<(() => void) | null>(null);
  const picker = useRef<HTMLDivElement | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const gesture = useRef<{ pointer: number; x: number; y: number; moving: boolean } | null>(null);
  const suppressClick = useRef(false);
  const pickerEntry = colors.find((color) => color.id === pickerId);
  const hasPipette = 'EyeDropper' in window;

  useLayoutEffect(() => {
    const panel = picker.current;
    const trigger = anchor.current;
    if (!pickerId || !panel || !trigger) return;
    let frame = 0;
    const reposition = () => {
      const bounds = trigger.getBoundingClientRect();
      const height = panel.offsetHeight;
      const width = panel.offsetWidth;
      const visible = window.visualViewport;
      const left = visible?.offsetLeft ?? 0;
      const top = visible?.offsetTop ?? 0;
      const right = left + (visible?.width ?? window.innerWidth);
      const bottom = top + (visible?.height ?? window.innerHeight);
      panel.style.maxHeight = `${bottom - top - 16}px`;
      panel.style.maxWidth = `${right - left - 16}px`;
      const below = bounds.bottom + 10;
      const above = bounds.top - height - 10;
      const useAbove = below + height > bottom - 8 && above > top + 8;
      panel.style.left = `${Math.max(left + 8, Math.min(bounds.left, right - width - 8))}px`;
      panel.style.top = `${Math.max(top + 8, Math.min(useAbove ? above : below, bottom - height - 8))}px`;
      panel.style.transformOrigin = useAbove ? 'bottom left' : 'top left';
    };
    const queuePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(reposition);
    };
    const outside = (event: globalThis.PointerEvent) => {
      if (!panel.contains(event.target as Node) && !trigger.contains(event.target as Node)) {
        setPickerId(null);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setPickerId(null);
      trigger.focus({ preventScroll: true });
    };
    repositionPicker.current = reposition;
    reposition();
    input.current?.focus({ preventScroll: true });
    input.current?.select();
    const observer = new ResizeObserver(queuePosition);
    observer.observe(panel);
    window.visualViewport?.addEventListener('resize', queuePosition);
    window.visualViewport?.addEventListener('scroll', queuePosition);
    window.addEventListener('resize', queuePosition);
    window.addEventListener('scroll', queuePosition, true);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', onKey);
    return () => {
      repositionPicker.current = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.visualViewport?.removeEventListener('resize', queuePosition);
      window.visualViewport?.removeEventListener('scroll', queuePosition);
      window.removeEventListener('resize', queuePosition);
      window.removeEventListener('scroll', queuePosition, true);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', onKey);
    };
  }, [pickerId]);

  useLayoutEffect(() => {
    repositionPicker.current?.();
  });

  const editColor = (id: string, value: string) => {
    setDraft(value.toUpperCase());
    const clean = normalizeHex(value);
    if (clean) onChangeColor(id, clean);
  };

  const pickFromScreen = async (id: string) => {
    const Ctor = (window as unknown as EyeDropperWindow).EyeDropper;
    if (!Ctor) return;
    try {
      const { sRGBHex } = await new Ctor().open();
      onChangeColor(id, sRGBHex);
      if (picker.current?.dataset.pickerId === id) setDraft(sRGBHex.toUpperCase());
    } catch {
      // The user cancelled the native picker.
    }
  };

  const start = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 || !event.isPrimary) return;
    suppressClick.current = false;
    gesture.current = {
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moving: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const move = (event: PointerEvent<HTMLButtonElement>, id: string) => {
    const active = gesture.current;
    if (!active || active.pointer !== event.pointerId) return;
    if (!active.moving && Math.hypot(event.clientX - active.x, event.clientY - active.y) < 7)
      return;
    if (!active.moving) {
      active.moving = true;
      setPickerId(null);
    }
    onDrag({ id, x: event.clientX, y: event.clientY });
  };

  const finish = (event: PointerEvent<HTMLButtonElement>, id: string, drop: boolean) => {
    const active = gesture.current;
    if (!active || active.pointer !== event.pointerId) return;
    gesture.current = null;
    if (!active.moving) return;
    suppressClick.current = true;
    if (drop) {
      onDrop({ id, x: event.clientX, y: event.clientY });
    }
    onDrag(null);
  };

  return (
    <section className="studio-panel studio-palette slim-scroll p-4" aria-label={t.colors.title}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">{t.colors.title}</h2>
        <div className="studio-tools">
          <Button
            type="button"
            size="icon"
            variant={tracing ? 'default' : 'ghost'}
            onClick={() => {
              setPickerId(null);
              onToggleTrace();
            }}
            title={t.colors.trace}
            aria-label={t.colors.trace}
            aria-pressed={tracing}
          >
            {tracing ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={onAddColor}
            disabled={colors.length >= MAX_COLORS}
            title={t.colors.addColor}
            aria-label={t.colors.addColor}
          >
            <PlusIcon size={18} />
          </Button>
        </div>
      </div>
      <div className="studio-palette-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {palette.map((entry, index) => (
            <motion.div
              key={entry.id}
              layout="position"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onLayoutAnimationComplete={() => repositionPicker.current?.()}
              className="studio-swatch"
              {...swatchPosition(index)}
              data-selected={entry.id === selectedId}
            >
              <button
                type="button"
                className="studio-color"
                data-swatch-id={entry.id}
                style={{ backgroundColor: entry.hex }}
                aria-label={format(t.colors.swatchLabel, { hex: entry.hex })}
                aria-pressed={entry.id === selectedId}
                title={entry.hex}
                onPointerDown={start}
                onPointerMove={(event) => move(event, entry.id)}
                onPointerUp={(event) => finish(event, entry.id, true)}
                onPointerCancel={(event) => finish(event, entry.id, false)}
                onLostPointerCapture={(event) => finish(event, entry.id, false)}
                onClick={(event) => {
                  if (event.detail > 0 && suppressClick.current) return;
                  onSelect(entry.id);
                  setPickerId(null);
                }}
              />
              <span className="studio-swatch-code">{entry.hex.toUpperCase()}</span>
              {entry.id === selectedId && (
                <motion.button
                  type="button"
                  className="studio-edit-color"
                  initial="rest"
                  whileHover="hover"
                  title={t.colors.editColor}
                  aria-label={t.colors.editColor}
                  aria-haspopup="dialog"
                  aria-expanded={pickerId === entry.id}
                  onClick={(event) => {
                    anchor.current = event.currentTarget;
                    setDraft(entry.hex.toUpperCase());
                    setPickerId(pickerId === entry.id ? null : entry.id);
                  }}
                >
                  <StudioIcon name="palette" size={15} />
                </motion.button>
              )}
              {index + 1 < palette.length && (
                <button
                  type="button"
                  className="studio-mix"
                  disabled={colors.length >= MAX_COLORS}
                  title={t.colors.mixColors}
                  aria-label={format(t.colors.mixPair, {
                    left: entry.hex,
                    right: palette[index + 1].hex,
                  })}
                  onClick={() =>
                    onInsertMix(colors.indexOf(entry), colors.indexOf(palette[index + 1]))
                  }
                >
                  <PlusIcon size={16} />
                </button>
              )}
              {colors.length > 1 && (
                <button
                  type="button"
                  className="studio-remove"
                  title={format(t.colors.deleteSwatch, { hex: entry.hex })}
                  aria-label={format(t.colors.deleteSwatch, { hex: entry.hex })}
                  onClick={() => {
                    if (pickerId === entry.id) setPickerId(null);
                    onRemoveColor(colors.indexOf(entry));
                  }}
                >
                  <XIcon size={14} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {createPortal(
        <AnimatePresence>
          {pickerEntry && (
            <motion.div
              key={pickerEntry.id}
              ref={picker}
              role="dialog"
              aria-label={format(t.colors.swatchLabel, { hex: pickerEntry.hex })}
              data-picker-id={pickerEntry.id}
              className="studio-picker"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98, pointerEvents: 'none' }}
              transition={{ duration: 0.18 }}
            >
              <HexColorPicker
                color={pickerEntry.hex}
                onChange={(hex) => editColor(pickerEntry.id, hex)}
              />
              <div className="mt-3 flex items-center gap-2">
                <input
                  ref={input}
                  type="text"
                  value={draft}
                  aria-label={t.colors.hexLabel}
                  onChange={(event) => editColor(pickerEntry.id, event.target.value)}
                  className="h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm"
                />
                {hasPipette && (
                  <Button asChild size="icon" variant="outline">
                    <motion.button
                      type="button"
                      initial="rest"
                      whileHover="hover"
                      title={t.colors.pickFromScreen}
                      aria-label={t.colors.pickFromScreen}
                      onClick={() => void pickFromScreen(pickerEntry.id)}
                    >
                      <StudioIcon name="pipette" />
                    </motion.button>
                  </Button>
                )}
                <Button
                  size="icon"
                  variant="ghost"
                  title={t.colors.closePicker}
                  aria-label={t.colors.closePicker}
                  onClick={() => {
                    setPickerId(null);
                    anchor.current?.focus({ preventScroll: true });
                  }}
                >
                  <XIcon size={16} />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
