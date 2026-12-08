import { useEffect, useId, useRef, useState } from 'react';
import { PlusIcon } from '@/components/lucide-animated/plus';
import { StudioIcon } from '@/components/lucide-animated/studio-icon';
import { usePreviewPaint } from '@/preview/previewPaint';
import type { Theme } from '@/theme/theme';
import type { ExampleName, ShowcaseState } from './catalog';

type ExampleProps = { name: ExampleName; variant: ShowcaseState; theme: Theme };
type Job = 'Default' | 'Loading' | 'Error' | 'Success';

function useJob(variant: ShowcaseState) {
  const [job, setJob] = useState<{ phase: Job; result?: 'Error' | 'Success' }>();
  useEffect(() => {
    if (job?.phase !== 'Loading' || !job.result) return;
    const result = job.result;
    const timer = setTimeout(() => setJob({ phase: result }), 650);
    return () => clearTimeout(timer);
  }, [job]);
  const phase =
    job?.phase ??
    (variant === 'Loading' || variant === 'Error' || variant === 'Success' ? variant : 'Default');
  const run = (result: 'Error' | 'Success') => {
    setJob({ phase: 'Loading', result });
  };
  const reset = () => {
    setJob({ phase: 'Default' });
  };
  return { phase, run, reset };
}

export function Actions({ name, variant, theme }: ExampleProps) {
  const paint = usePreviewPaint(theme);
  const { phase, run, reset } = useJob(variant);
  return (
    <div className="demo-choice-row">
      <button
        type="button"
        {...paint(`Showcase:${name}:control`, {
          backgroundColor: [0, '#2153b0'],
          color: [1, '#faf9f6'],
        })}
        className={`demo-action preview-paint ${name === 'Floating Button' ? 'showcase-float' : ''}`}
        aria-label={
          name === 'Button' ? undefined : name === 'Icon Button' ? 'Save item' : 'Add item'
        }
        disabled={phase === 'Loading'}
        aria-busy={phase === 'Loading'}
        onClick={() => run('Success')}
      >
        {name === 'Button' ? (
          phase === 'Loading' ? (
            'Saving…'
          ) : (
            'Save item'
          )
        ) : name === 'Icon Button' ? (
          <StudioIcon name="palette" />
        ) : (
          <PlusIcon size={18} />
        )}
      </button>
      <span role="status">
        {phase === 'Success' ? 'Saved.' : phase === 'Error' ? 'Could not save.' : ''}
      </span>
      {phase === 'Error' && (
        <button type="button" onClick={reset}>
          Clear error
        </button>
      )}
    </div>
  );
}

export function Content({ name, variant }: ExampleProps) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(false);
  if (name === 'Card')
    return (
      <div className="showcase-card">
        <h4>Project Atlas</h4>
        <p>Brand and navigation guidelines.</p>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Hide details' : 'Show details'}
        </button>
        {open && <p>The latest revision is ready for review.</p>}
      </div>
    );
  if (name === 'Badge')
    return (
      <div className="demo-choice-row">
        <span className="showcase-badge" role="status">
          {current ? 'Published' : 'Draft'}
        </span>
        <button type="button" onClick={() => setCurrent(!current)}>
          Change status
        </button>
      </div>
    );
  if (name === 'Avatar')
    return (
      <div className="demo-choice-row">
        <span aria-hidden="true" className="showcase-avatar">
          {current ? '?' : 'ML'}
        </span>
        <span>{current ? 'Unknown member' : 'Mina Lee'}</span>
        <button type="button" onClick={() => setCurrent(!current)}>
          Change member
        </button>
      </div>
    );
  return (
    <div>
      <span>Draft files</span>
      <hr className="showcase-divider" />
      <span>Published files</span>
      <button
        type="button"
        className="showcase-block"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {open ? 'Hide published files' : 'Show published files'}
      </button>
      {open && <p>{variant === 'Error' ? 'Could not load the list.' : 'Brand guide.pdf'}</p>}
    </div>
  );
}

export function Overlays({ name, theme }: ExampleProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const popover = useRef<HTMLDivElement>(null);
  const paint = usePreviewPaint(theme);
  const [result, setResult] = useState('');
  const [tip, setTip] = useState(false);
  const [tipDismissed, setTipDismissed] = useState(false);
  const [sharing, setSharing] = useState(false);
  const layer = paint(`Showcase:${name}:layer`, {
    backgroundColor: [1, '#faf9f6'],
    color: [2, '#13161e'],
    borderColor: [3, '#7cb9d7'],
  });

  if (name === 'Tooltip')
    return (
      <div className="showcase-tooltip" data-dismissed={tipDismissed}>
        <button
          type="button"
          className="demo-action"
          aria-describedby={id}
          onClick={() => {
            setTip(!tip);
            setTipDismissed(tip);
          }}
          onFocus={() => setTipDismissed(false)}
          onPointerEnter={() => setTipDismissed(false)}
          onBlur={() => setTip(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setTip(false);
              setTipDismissed(true);
            }
          }}
        >
          Delivery details
        </button>
        <span id={id} role="tooltip" {...layer} className="preview-paint" data-visible={tip}>
          Available Monday to Friday.
        </span>
      </div>
    );
  if (name === 'Popover')
    return (
      <div>
        <button type="button" className="demo-action" popoverTarget={id}>
          Edit visibility
        </button>
        <div
          ref={popover}
          id={id}
          popover="auto"
          {...layer}
          className="showcase-popover preview-paint"
        >
          <p>Project visibility</p>
          <button
            type="button"
            onClick={() => {
              setResult('Visible to the team.');
              popover.current?.hidePopover();
            }}
          >
            Make team-visible
          </button>
        </div>
        <output>{result}</output>
      </div>
    );
  const title =
    name === 'Dialog'
      ? 'Archive this project?'
      : name === 'Drawer'
        ? 'Project settings'
        : 'Project details';
  return (
    <div>
      <button type="button" className="demo-action" onClick={() => dialog.current?.showModal()}>
        Open {name.toLowerCase()}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={id}
        {...layer}
        className={`showcase-dialog preview-paint ${name === 'Drawer' ? 'showcase-drawer' : ''}`}
        onClose={(event) => {
          if (event.currentTarget.returnValue === 'confirm') setResult('Project archived.');
          if (event.currentTarget.returnValue === 'save')
            setResult(sharing ? 'Sharing enabled.' : 'Sharing disabled.');
          event.currentTarget.returnValue = '';
        }}
      >
        <h4 id={id}>{title}</h4>
        <p>
          {name === 'Dialog'
            ? 'You can restore it later.'
            : 'Display settings and sharing preferences for Atlas.'}
        </p>
        <form method="dialog" className="demo-choice-row">
          {name === 'Drawer' && (
            <>
              <label>
                <input
                  type="checkbox"
                  checked={sharing}
                  onChange={(event) => setSharing(event.target.checked)}
                />{' '}
                Share with the team
              </label>
              <button type="submit" value="save" className="demo-action">
                Save settings
              </button>
            </>
          )}
          <button type="submit" value="close" className="demo-action">
            {name === 'Dialog' ? 'Cancel' : 'Close'}
          </button>
          {name === 'Dialog' && (
            <button type="submit" value="confirm" className="demo-action">
              Archive
            </button>
          )}
        </form>
      </dialog>
      <output>{result}</output>
    </div>
  );
}

export function Feedback({ name, variant, theme }: ExampleProps) {
  const { phase, run, reset } = useJob(variant);
  const loading = phase === 'Loading';
  const toast = useRef<HTMLDivElement>(null);
  const paint = usePreviewPaint(theme);
  useEffect(() => {
    const message = toast.current;
    if (!message) return;
    if (phase === 'Success' || phase === 'Error') message.showPopover();
    else message.hidePopover();
  }, [phase]);
  return (
    <div>
      {name === 'Progress Bar' && (
        <label>
          Export progress{' '}
          <progress max={100} value={phase === 'Success' ? 100 : loading ? undefined : 0} />
        </label>
      )}
      {name === 'Skeleton' && (loading || phase === 'Default') && (
        <div aria-hidden="true" className="showcase-skeleton">
          <span />
          <span />
          <span />
        </div>
      )}
      {name === 'Loading Spinner' && (loading || phase === 'Default') && (
        <span className="showcase-spinner" aria-hidden="true" />
      )}
      {name === 'Toast' && (
        <div
          ref={toast}
          popover="manual"
          className="showcase-toast preview-paint"
          {...paint('Showcase:Toast:layer', {
            backgroundColor: [2, '#13161e'],
            color: [1, '#faf9f6'],
          })}
        >
          <p role="status">{phase === 'Error' ? 'Could not save.' : 'Changes saved.'}</p>
          <button type="button" onClick={reset}>
            Dismiss toast
          </button>
        </div>
      )}
      {name === 'Alert' && phase === 'Default' && (
        <p className="showcase-notice">Exports are stored for 24 hours.</p>
      )}
      {phase !== 'Default' && (
        <p
          role={phase === 'Error' ? 'alert' : 'status'}
          className={name === 'Alert' || name === 'Toast' ? 'showcase-notice' : undefined}
        >
          {loading
            ? 'Working…'
            : phase === 'Success'
              ? 'Export ready.'
              : 'Export failed. Try again.'}
        </p>
      )}
      <div className="demo-choice-row">
        <button
          type="button"
          className="demo-action"
          disabled={loading}
          onClick={() => run('Success')}
        >
          {name === 'Toast' ? 'Show toast' : 'Start export'}
        </button>
        <button type="button" disabled={loading} onClick={() => run('Error')}>
          Simulate failure
        </button>
        {phase !== 'Default' && (
          <button type="button" onClick={reset}>
            {loading ? 'Cancel' : 'Dismiss'}
          </button>
        )}
      </div>
    </div>
  );
}

const rows = [
  { name: 'Atlas', amount: 780 },
  { name: 'Fieldnotes', amount: 420 },
  { name: 'Ritual', amount: 610 },
];

export function DataExample({ name }: ExampleProps) {
  const [ascending, setAscending] = useState<boolean>();
  const [period, setPeriod] = useState('Week');
  const [point, setPoint] = useState('');
  if (name === 'Table') {
    const shown =
      ascending === undefined
        ? rows
        : [...rows].sort((a, b) => (ascending ? a.amount - b.amount : b.amount - a.amount));
    return (
      <table className="ledger-table">
        <caption>Project revenue</caption>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th
              scope="col"
              aria-sort={ascending === undefined ? 'none' : ascending ? 'ascending' : 'descending'}
            >
              <button type="button" onClick={() => setAscending(!ascending)}>
                Amount
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>${row.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (name === 'Chart')
    return (
      <div>
        <label>
          Chart period{' '}
          <select
            value={period}
            onChange={(event) => {
              setPeriod(event.target.value);
              setPoint('');
            }}
          >
            <option>Week</option>
            <option>Month</option>
          </select>
        </label>
        <ul className="ledger-chart">
          {rows.map((row) => {
            const value = row.amount * (period === 'Week' ? 1 : 4);
            return (
              <li key={row.name}>
                <button
                  className="showcase-chart-row"
                  type="button"
                  onClick={() => setPoint(`${row.name}: $${value}`)}
                >
                  <span>
                    {row.name} · ${value}
                  </span>
                  <meter min={0} max={3200} value={value} aria-label={`${row.name} revenue`} />
                </button>
              </li>
            );
          })}
        </ul>
        <output>{point}</output>
      </div>
    );
  return (
    <section
      className="showcase-scroll"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to focus the scrollable pane.
      tabIndex={0}
      aria-label="Scrollable project updates"
    >
      {[
        'Files uploaded',
        'Palette updated',
        'Layout reviewed',
        'Feedback received',
        'Handoff prepared',
        'Release published',
      ].map((update) => (
        <p key={update}>{update}</p>
      ))}
    </section>
  );
}
