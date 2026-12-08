import { useId, useRef, useState } from 'react';
import type { ExampleName, ShowcaseState } from './catalog';

const destinations = ['Overview', 'Activity', 'Settings'];
const content = ['Your project summary.', 'Two updates this week.', 'Your project preferences.'];

export function Navigation({ name, variant }: { name: ExampleName; variant: ShowcaseState }) {
  const id = useId();
  const menu = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();
  const index = active ?? (variant === 'Selected' ? 1 : 0);
  const [action, setAction] = useState('');

  if (name === 'Accordion')
    return (
      <div>
        <details name={id}>
          <summary>Delivery</summary>
          <p>Delivery takes three to five business days.</p>
        </details>
        <details name={id}>
          <summary>Returns</summary>
          <p>Return unused items within 30 days.</p>
        </details>
      </div>
    );
  if (name === 'Dropdown Menu' || name === 'Context Menu')
    return (
      <div className="showcase-menu">
        <button
          type="button"
          className="demo-action"
          popoverTarget={id}
          onContextMenu={(event) => {
            if (name === 'Context Menu' && variant !== 'Disabled') {
              event.preventDefault();
              menu.current?.showPopover();
            }
          }}
        >
          {name === 'Context Menu' ? 'Item actions' : 'Sort options'}
        </button>
        <div id={id} ref={menu} popover="auto" className="showcase-popover">
          {(name === 'Context Menu'
            ? ['Rename', 'Duplicate', 'Archive']
            : ['Newest', 'Oldest', 'Name']
          ).map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => {
                setAction(item);
                menu.current?.hidePopover();
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <output aria-live="polite">{action}</output>
      </div>
    );
  if (name === 'Tabs')
    return (
      <div>
        <div role="tablist" aria-label="Project views" className="demo-choice-row">
          {destinations.map((destination, position) => (
            <button
              type="button"
              key={destination}
              id={`${id}-tab-${position}`}
              role="tab"
              aria-selected={index === position}
              aria-controls={`${id}-panel`}
              tabIndex={index === position ? 0 : -1}
              onClick={() => setActive(position)}
              onKeyDown={(event) => {
                const next =
                  event.key === 'ArrowRight'
                    ? (position + 1) % destinations.length
                    : event.key === 'ArrowLeft'
                      ? (position + destinations.length - 1) % destinations.length
                      : event.key === 'Home'
                        ? 0
                        : event.key === 'End'
                          ? destinations.length - 1
                          : undefined;
                if (next === undefined) return;
                event.preventDefault();
                setActive(next);
                document.getElementById(`${id}-tab-${next}`)?.focus();
              }}
            >
              {destination}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`}>
          {content[index]}
        </div>
      </div>
    );
  const labels =
    name === 'Pagination'
      ? ['1', '2', '3']
      : name === 'Breadcrumb'
        ? ['Home', 'Projects', 'Launch']
        : destinations;
  return (
    <div>
      <nav aria-label={name} className={name === 'Sidebar' ? 'showcase-choice' : 'demo-choice-row'}>
        {labels.map((label, position) => (
          <button
            type="button"
            key={label}
            aria-current={index === position ? 'page' : undefined}
            onClick={() => setActive(position)}
          >
            {label}
          </button>
        ))}
      </nav>
      <p aria-live="polite">
        {name === 'Pagination'
          ? `Showing page ${index + 1} of 3.`
          : name === 'Breadcrumb'
            ? `Viewing ${labels[index]}.`
            : content[index]}
      </p>
    </div>
  );
}
