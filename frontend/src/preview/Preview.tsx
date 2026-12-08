import { motion } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';

import { LayersIcon } from '@/components/lucide-animated/layers';
import { LayoutGridIcon } from '@/components/lucide-animated/layout-grid';
import { RotateCCWIcon } from '@/components/lucide-animated/rotate-ccw';
import { StudioIcon } from '@/components/lucide-animated/studio-icon';
import { Button } from '@/components/ui/button';
import { format } from '@/i18n/format';
import { useI18n } from '@/i18n/I18nProvider';
import { SAMPLE_PAGES } from '@/sample_pages';
import { type ColorEntry, previewFontFamily, type Theme } from '@/theme/theme';
import { ColorTrace } from './ColorTrace';
import { paintedRegions } from './exportPreview';
import { PreviewActions } from './PreviewActions';
import { ColorAssignments } from './previewPaint';

const DEVICES = [
  { id: 'desktop', icon: 'monitor', width: 1440 },
  { id: 'tablet', icon: 'tablet', width: 768 },
  { id: 'mobile', icon: 'smartphone', width: 390 },
] as const;

const REGION_SELECTOR = '[data-color-region]';

interface ColorRegion {
  id: string;
  group: string;
  text?: string;
}

interface PreviewProps {
  theme: Theme;
  selected?: ColorEntry;
  tracing: boolean;
  applying: boolean;
  dragging: boolean;
  target?: string;
  assignments: Record<string, string>;
  onAssign: (region: string, id: string) => void;
  canUndo: boolean;
  onUndo: () => void;
}

export function Preview({
  theme,
  selected,
  tracing,
  applying,
  dragging,
  target,
  assignments,
  onAssign,
  canUndo,
  onUndo,
}: PreviewProps) {
  const { t, locale } = useI18n();
  const [sampleId, setSampleId] = useState(SAMPLE_PAGES[0].id);
  const [mode, setMode] = useState<'full' | 'section'>('full');
  const [sectionId, setSectionId] = useState(SAMPLE_PAGES[0].parts[0].id);
  const [device, setDevice] = useState<(typeof DEVICES)[number]>(DEVICES[0]);
  const [regions, setRegions] = useState<ColorRegion[]>([]);
  const [hovered, setHovered] = useState<{ id: string; view: string }>();
  const [hasUsage, setHasUsage] = useState(true);
  const viewport = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);

  const sample = SAMPLE_PAGES.find((page) => page.id === sampleId) ?? SAMPLE_PAGES[0];
  const section = sample.parts.find((part) => part.id === sectionId) ?? sample.parts[0];
  const Component = mode === 'full' ? sample.Component : section.Component;
  const viewId = `${sample.id}-${mode}-${section.id}`;
  const selectedId = selected?.id;
  const colorRevision = theme.colors.map(({ id, hex }) => id + hex).join('|');
  const regionLabels: Record<string, string> = t.preview.regions;
  const regionLabel = (id: string) => {
    if (regionLabels[id]) return regionLabels[id];
    const text = regions.find((region) => region.id === id)?.text;
    if (text) return text;
    if (id.startsWith('Form:art:')) {
      return format(t.preview.artwork, { number: Number(id.split(':')[2]) + 1 });
    }
    if (id.startsWith('Showcase:')) return id.slice('Showcase:'.length).replaceAll(':', ' · ');
    return id.replace('RelatedStoriesSection:', '');
  };
  const regionGroups = new Map<string, string[]>();
  for (const { id, group } of regions) {
    const items = regionGroups.get(group) ?? [];
    items.push(id);
    regionGroups.set(group, items);
  }

  useLayoutEffect(() => {
    if (!applying) setHovered(undefined);
  }, [applying]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Read the painted DOM again after a view or color assignment changes.
  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame || (!applying && !tracing)) return;
    let matched: HTMLElement[] = [];
    function refreshRegions() {
      const elements = [...(frame?.querySelectorAll<HTMLElement>(REGION_SELECTOR) ?? [])];
      if (applying) {
        setRegions(
          elements.map((element) => {
            const id = element.dataset.colorRegion ?? '';
            let group = id;
            let parent = element.parentElement?.closest<HTMLElement>(REGION_SELECTOR);
            while (parent && frame?.contains(parent)) {
              group = parent.dataset.colorRegion ?? group;
              parent = parent.parentElement?.closest<HTMLElement>(REGION_SELECTOR);
            }
            const text = element.hasAttribute('data-paint-text')
              ? element.textContent?.trim().slice(0, 65)
              : undefined;
            return { id, group, text };
          }),
        );
      }
      for (const element of matched) delete element.dataset.colorTrace;
      matched = tracing
        ? elements.filter((element) =>
            element.dataset.colorIds?.split(' ').includes(selectedId ?? ''),
          )
        : [];
      if (tracing) setHasUsage(matched.length > 0);
      for (const element of matched) element.dataset.colorTrace = '';
    }
    refreshRegions();
    const observer = new MutationObserver(refreshRegions);
    observer.observe(frame, { childList: true, subtree: true, characterData: true });
    return () => {
      observer.disconnect();
      for (const element of matched) delete element.dataset.colorTrace;
    };
  }, [applying, tracing, viewId, selectedId, colorRevision, assignments]);

  const controls = (
    <div className="studio-preview-controls">
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={!canUndo}
        onClick={onUndo}
        title={t.preview.undoColor}
        aria-label={t.preview.undoColor}
      >
        <RotateCCWIcon size={16} />
      </Button>
      <div className="studio-tools">
        <Button
          type="button"
          size="icon"
          variant={mode === 'full' ? 'default' : 'ghost'}
          onClick={() => setMode('full')}
          title={t.preview.fullPage}
          aria-label={t.preview.fullPage}
          aria-pressed={mode === 'full'}
        >
          <LayersIcon size={17} />
        </Button>
        <Button
          type="button"
          size="icon"
          variant={mode === 'section' ? 'default' : 'ghost'}
          onClick={() => setMode('section')}
          title={t.preview.oneSection}
          aria-label={t.preview.oneSection}
          aria-pressed={mode === 'section'}
        >
          <LayoutGridIcon size={17} />
        </Button>
      </div>
      {mode === 'section' && (
        <select
          value={section.id}
          aria-label={t.preview.section}
          onChange={(event) => setSectionId(event.target.value)}
          className="studio-select"
        >
          {sample.parts.map((part) => (
            <option key={part.id} value={part.id}>
              {t.sections[part.labelKey]}
            </option>
          ))}
        </select>
      )}
      <div className="studio-tools">
        {DEVICES.map((option) => (
          <Button
            key={option.id}
            asChild
            size="icon"
            variant={device === option ? 'default' : 'ghost'}
          >
            <motion.button
              type="button"
              initial="rest"
              whileHover="hover"
              onClick={() => setDevice(option)}
              title={t.preview[option.id]}
              aria-label={t.preview[option.id]}
              aria-pressed={device === option}
            >
              <StudioIcon name={option.icon} />
            </motion.button>
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <section className="studio-panel studio-preview-shell flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
      <header className="studio-preview-bar">
        <div className="studio-preview-fields">
          <h2 className="sr-only text-sm font-semibold sm:not-sr-only">{t.preview.title}</h2>
          <select
            value={sample.id}
            aria-label={t.preview.samplePage}
            onChange={(event) => {
              const page = SAMPLE_PAGES.find((item) => item.id === event.target.value);
              if (!page) return;
              setSampleId(page.id);
              setSectionId(page.parts[0].id);
            }}
            className="studio-select"
          >
            {SAMPLE_PAGES.map((page) => (
              <option key={page.id} value={page.id}>
                {t.samples[page.labelKey]}
              </option>
            ))}
          </select>
          {applying && selected && (
            <select
              className="studio-select studio-target-select"
              value=""
              aria-label={t.preview.chooseTarget}
              onChange={(event) => onAssign(event.target.value, selected.id)}
            >
              <option value="" disabled>
                {t.preview.chooseTarget}
              </option>
              {[...regionGroups].map(([group, ids]) =>
                ids.length === 1 ? (
                  <option key={group} value={group}>
                    {regionLabel(group)}
                  </option>
                ) : (
                  <optgroup key={group} label={regionLabel(group)}>
                    {ids.map((id) => (
                      <option key={id} value={id}>
                        {id === group ? t.preview.wholeRegion : regionLabel(id)}
                      </option>
                    ))}
                  </optgroup>
                ),
              )}
            </select>
          )}
        </div>
        <div className="studio-preview-wide">{controls}</div>
        <div className="studio-preview-compact">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            popoverTarget="studio-preview-tools"
            aria-label={t.preview.title}
            title={t.preview.title}
          >
            <LayoutGridIcon size={17} />
          </Button>
          <div id="studio-preview-tools" popover="auto" className="studio-preview-popover">
            {controls}
          </div>
        </div>
      </header>
      {tracing && !applying && !hasUsage && (
        <p className="studio-preview-status" role="status">
          {t.preview.noUsage}
        </p>
      )}
      <div
        ref={viewport}
        className="studio-canvas slim-scroll"
        data-applying={applying}
        data-dragging={dragging}
        onPointerOver={(event) => {
          if (!applying || event.pointerType === 'touch') return;
          const id = (event.target as Element).closest<HTMLElement>(REGION_SELECTOR)?.dataset
            .colorRegion;
          setHovered(id ? { id, view: viewId } : undefined);
        }}
        onPointerLeave={() => setHovered(undefined)}
        onPointerDownCapture={(event) => {
          if (applying) event.preventDefault();
        }}
        onClickCapture={(event) => {
          if (!applying || !selected) return;
          event.preventDefault();
          event.stopPropagation();
          const region = (event.target as Element).closest<HTMLElement>(REGION_SELECTOR)?.dataset
            .colorRegion;
          if (region) onAssign(region, selected.id);
        }}
        onKeyDownCapture={(event) => {
          if (applying && event.key !== 'Tab' && event.key !== 'Escape') event.preventDefault();
        }}
      >
        <motion.div
          ref={page}
          key={viewId}
          initial={{ opacity: 0.45, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="studio-page @container"
          style={{ width: device.width, fontFamily: previewFontFamily(theme.font) }}
        >
          <ColorAssignments.Provider value={assignments}>
            <Component theme={theme} />
          </ColorAssignments.Provider>
          <DropOutline
            target={
              dragging ? target : applying && hovered?.view === viewId ? hovered.id : undefined
            }
            viewport={viewport}
          />
        </motion.div>
      </div>
      <PreviewActions
        getPreview={() => {
          if (!page.current) return undefined;
          return {
            page: page.current,
            data: {
              filename: [
                'chroma',
                sample.id,
                mode === 'section' ? section.id : 'full',
                device.id,
              ].join('-'),
              sample: t.samples[sample.labelKey],
              view: mode === 'section' ? t.sections[section.labelKey] : t.preview.fullPage,
              device: t.preview[device.id],
              width: device.width,
              locale,
              theme,
              painted: paintedRegions(page.current, theme, assignments),
            },
          };
        }}
      />
      {tracing && selected && (
        <ColorTrace
          id={selected.id}
          hex={selected.hex}
          viewport={viewport}
          revision={viewId + device.id + colorRevision}
        />
      )}
    </section>
  );
}

function DropOutline({
  target,
  viewport,
}: {
  target?: string;
  viewport: React.RefObject<HTMLDivElement | null>;
}) {
  useLayoutEffect(() => {
    if (!target) return;
    const region = [
      ...(viewport.current?.querySelectorAll<HTMLElement>(REGION_SELECTOR) ?? []),
    ].find((element) => element.dataset.colorRegion === target);
    if (!region) return;
    region.dataset.colorDrop = '';
    return () => {
      delete region.dataset.colorDrop;
    };
  }, [target, viewport]);
  return null;
}
