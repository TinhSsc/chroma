import { useId, useRef, useState } from 'react';
import { PlusIcon } from '@/components/lucide-animated/plus';
import { Button, buttonVariants } from '@/components/ui/button';
import { useI18n } from '@/i18n/I18nProvider';
import { CUSTOM_FONT_NAME } from '@/theme/theme';
import { type ExportFormat, exportPreview, type PreviewExport } from './exportPreview';

const DONATE_URL = 'https://ko-fi.com/toancao';
const SOURCE_URL = 'https://github.com/TinhSsc/chroma';

type ExportStatus =
  | 'preparing'
  | 'downloaded'
  | 'copied'
  | 'linkCopied'
  | 'linkCopiedWithDefaultFont'
  | 'copyFailed'
  | 'shareFailed'
  | 'exportFailed';

export function PreviewActions({
  getPreview,
}: {
  getPreview: () => { data: PreviewExport; page: HTMLElement } | undefined;
}) {
  const { t } = useI18n();
  const labels = t.previewActions;
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const exportDialog = useRef<HTMLDialogElement>(null);
  const credits = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<ExportStatus>();
  const busy = useRef(false);
  const formats = [
    ['png', labels.png],
    ['css', labels.css],
    ['skill', labels.skill],
    ['html', labels.html],
    ['copy', labels.copy],
    ['share', labels.share],
  ] as const;

  function showDialog(dialog: HTMLDialogElement | null) {
    menu.current?.hidePopover();
    if (!busy.current) setStatus(undefined);
    dialog?.showModal();
  }

  function restoreFocus() {
    trigger.current?.focus({ preventScroll: true });
  }

  async function run(format: ExportFormat) {
    if (busy.current) return;
    busy.current = true;
    setStatus('preparing');
    try {
      const preview = getPreview();
      if (!preview) throw new Error('Preview unavailable');
      await exportPreview(format, preview.data, t, preview.page);
      if (format === 'share') {
        setStatus(
          preview.data.theme.font === CUSTOM_FONT_NAME ? 'linkCopiedWithDefaultFont' : 'linkCopied',
        );
      } else {
        setStatus(format === 'copy' ? 'copied' : 'downloaded');
      }
    } catch {
      setStatus(
        format === 'share' ? 'shareFailed' : format === 'copy' ? 'copyFailed' : 'exportFailed',
      );
    } finally {
      busy.current = false;
    }
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={buttonVariants({ size: 'icon', className: 'studio-preview-action-trigger' })}
        aria-label={labels.actions}
        title={labels.actions}
        popoverTarget={`${id}-menu`}
      >
        <PlusIcon size={21} aria-hidden="true" />
      </button>
      <div
        ref={menu}
        id={`${id}-menu`}
        popover="auto"
        className="studio-preview-popover studio-preview-actions"
      >
        <a
          className="studio-preview-action"
          href={DONATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            menu.current?.hidePopover();
            restoreFocus();
          }}
        >
          {labels.donate}
        </a>
        <button
          type="button"
          className="studio-preview-action"
          onClick={() => showDialog(exportDialog.current)}
        >
          {labels.export}
        </button>
        <button
          type="button"
          className="studio-preview-action"
          onClick={() => showDialog(credits.current)}
        >
          {labels.credits}
        </button>
      </div>
      <dialog
        ref={exportDialog}
        className="studio-preview-dialog"
        aria-labelledby={`${id}-export`}
        onClose={restoreFocus}
      >
        <h2 id={`${id}-export`}>{labels.exportTitle}</h2>
        <div className="studio-preview-export-list">
          {formats.map(([format, label]) => (
            <button
              key={format}
              type="button"
              className="studio-preview-action"
              aria-disabled={status === 'preparing'}
              onClick={() => void run(format)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="studio-preview-export-status" role="status">
          {status && labels[status]}
        </p>
        <form method="dialog">
          <Button type="submit" size="sm" variant="outline">
            {labels.close}
          </Button>
        </form>
      </dialog>
      <dialog
        ref={credits}
        className="studio-preview-dialog"
        aria-labelledby={`${id}-credits`}
        onClose={restoreFocus}
      >
        <h2 id={`${id}-credits`}>{labels.credits}</h2>
        <div className="studio-preview-credit">
          <p>{labels.creditDescription}</p>
          <p>
            <a href={SOURCE_URL}>{labels.source}</a>
          </p>
          <p>
            {labels.icons} · <a href="https://lucide-animated.com/">Lucide Animated</a>
          </p>
          <p>
            {labels.typefaces} · <a href="https://fonts.google.com/">Google Fonts</a>,{' '}
            <a href="https://fontsource.org/fonts/jetbrains-mono">JetBrains Mono (Fontsource)</a>
          </p>
        </div>
        <form method="dialog">
          <Button type="submit" size="sm" variant="outline">
            {labels.close}
          </Button>
        </form>
      </dialog>
    </>
  );
}
