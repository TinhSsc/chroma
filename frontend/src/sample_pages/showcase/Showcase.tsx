import { useState } from 'react';
import { usePreviewPaint } from '@/preview/previewPaint';

import { jumpTo, PaintText, Region, type SampleProps } from '../SampleLayout';

import {
  type ExampleName,
  groups,
  isContextState,
  type ShowcaseGroup,
  type ShowcaseState,
  states,
} from './catalog';
import { Actions, Content, DataExample, Feedback, Overlays } from './Examples';
import { Inputs } from './Inputs';
import { Navigation } from './Navigation';

const examples = {
  actions: Actions,
  inputs: Inputs,
  navigation: Navigation,
  content: Content,
  overlays: Overlays,
  feedback: Feedback,
  data: DataExample,
};

function StatePicker({
  state,
  onChange,
}: {
  state: ShowcaseState;
  onChange: (state: ShowcaseState) => void;
}) {
  return (
    <label>
      Compare state{' '}
      <select
        value={state}
        onChange={(event) => {
          const selected = states.find((item) => item === event.target.value);
          if (selected) onChange(selected);
        }}
      >
        {states.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </label>
  );
}

function Example({
  theme,
  group,
  name,
  state,
}: SampleProps & { group: ShowcaseGroup; name: ExampleName; state: ShowcaseState }) {
  const paint = usePreviewPaint(theme);
  const Component = examples[group.id];
  const contextual = isContextState(name, state);
  const groupName = `Showcase:${name}`;
  return (
    <Region as="article" theme={theme} region={groupName} className="showcase-example">
      <div className="showcase-example-head">
        <h3>
          <span
            {...paint(`${groupName}:title`, { color: [2, '#13161e'] })}
            className="preview-paint"
          >
            {name}
          </span>
        </h3>
        <span className="showcase-state-chip">{state}</span>
      </div>
      <fieldset
        {...paint(`${groupName}:border`, { borderColor: [3, '#7cb9d7'] })}
        aria-label={`${name} demo`}
        disabled={state === 'Disabled'}
        data-example-state={state}
        data-context-state={contextual}
        className="showcase-stage preview-paint"
      >
        <Component name={name} theme={theme} variant={state} />
      </fieldset>
      <p className="showcase-state-note">
        {state === 'Default'
          ? 'Interactive preview'
          : contextual
            ? `Container state · ${state}`
            : `Component state · ${state}`}
      </p>
    </Region>
  );
}

function GroupContent({
  theme,
  group,
  state,
}: SampleProps & { group: ShowcaseGroup; state: ShowcaseState }) {
  return (
    <Region
      theme={theme}
      tone="wash"
      region={`Showcase:group:${group.id}`}
      id={`showcase-${group.id}`}
      tabIndex={-1}
      className="demo-pad showcase-group"
    >
      <div className="demo-row showcase-group-head">
        <div>
          <p className="demo-meta">Component group / 0{groups.indexOf(group) + 1}</p>
          <h2>{group.label}</h2>
        </div>
        <span className="showcase-state-chip">{group.items.length} examples</span>
      </div>
      <div className="showcase-grid">
        {group.items.map((name) => (
          <Example key={`${name}:${state}`} name={name} group={group} state={state} theme={theme} />
        ))}
      </div>
    </Region>
  );
}

function ShowcasePart({ theme, group }: SampleProps & { group: ShowcaseGroup }) {
  const [state, setState] = useState<ShowcaseState>('Default');
  return (
    <div className="demo-page showcase-demo">
      <Region as="header" theme={theme} region="Showcase:header" tone="ink" className="demo-bar">
        <strong>{group.label}</strong>
        <StatePicker state={state} onChange={setState} />
      </Region>
      <GroupContent theme={theme} group={group} state={state} />
    </div>
  );
}

const ActionsPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[0]} />;
const InputsPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[1]} />;
const NavigationPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[2]} />;
const ContentPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[3]} />;
const OverlaysPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[4]} />;
const FeedbackPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[5]} />;
const DataPart = (props: SampleProps) => <ShowcasePart {...props} group={groups[6]} />;
const parts = [
  ActionsPart,
  InputsPart,
  NavigationPart,
  ContentPart,
  OverlaysPart,
  FeedbackPart,
  DataPart,
] as const;
export const SHOWCASE_PARTS = groups.map((group, index) => ({
  id: group.id,
  labelKey: group.id,
  Component: parts[index],
}));
export function Showcase({
  theme,
  initialState = 'Default',
}: SampleProps & { initialState?: ShowcaseState }) {
  const [state, setState] = useState<ShowcaseState>(initialState);
  return (
    <div className="demo-page showcase-demo">
      <Region as="header" theme={theme} region="Showcase:header" tone="ink" className="demo-pad">
        <p className="demo-meta">Design system / Component library</p>
        <h1>
          <PaintText theme={theme} region="Showcase:header:title">
            UI Showcase
          </PaintText>
        </h1>
        <p>Try each component or compare one state across the entire palette.</p>
        <div className="showcase-overview">
          <span>
            <strong>35</strong> Components
          </span>
          <span>
            <strong>07</strong> Groups
          </span>
          <span>
            <strong>10</strong> States
          </span>
        </div>
        <div className="demo-row showcase-nav">
          <StatePicker state={state} onChange={setState} />
          <nav aria-label="Component groups" className="demo-choice-row">
            {groups.map((group) => (
              <button
                type="button"
                key={group.id}
                onClick={(event) => jumpTo(event, `showcase-${group.id}`)}
              >
                {group.label}
              </button>
            ))}
          </nav>
        </div>
      </Region>
      {groups.map((group) => (
        <GroupContent key={group.id} group={group} theme={theme} state={state} />
      ))}
    </div>
  );
}
