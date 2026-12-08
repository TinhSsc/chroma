import { useId, useState } from 'react';
import { usePreviewPaint } from '@/preview/previewPaint';
import type { Theme } from '@/theme/theme';
import type { ExampleName, ShowcaseState } from './catalog';

const channels = ['Email', 'In-app', 'Both'];

export function Inputs({
  name,
  variant,
  theme,
}: {
  name: ExampleName;
  variant: ShowcaseState;
  theme: Theme;
}) {
  const group = useId();
  const paint = usePreviewPaint(theme);
  const surface = paint(`Showcase:${name}:control`, {
    backgroundColor: [1, '#faf9f6'],
    color: [2, '#13161e'],
    borderColor: [3, '#7cb9d7'],
  });
  const [text, setText] = useState('');
  const [enabled, setEnabled] = useState<boolean>();
  const [choice, setChoice] = useState('');
  const [sliderValue, setSliderValue] = useState<string>();
  const [result, setResult] = useState('');
  const selected = variant === 'Selected';
  const invalid = variant === 'Error';
  const shownChoice = choice || (selected ? channels[0] : '');

  if (name === 'Input' || name === 'Textarea') {
    return (
      <form
        className="demo-form"
        onSubmit={(event) => {
          event.preventDefault();
          setResult(text.trim() ? 'Saved.' : 'Enter a value first.');
        }}
      >
        <label htmlFor={group}>
          {name === 'Input' ? 'Project name' : 'Project notes'}
          {name === 'Input' ? (
            <input
              {...surface}
              id={group}
              value={text}
              aria-invalid={invalid || undefined}
              onChange={(event) => {
                setText(event.target.value);
                setResult('');
              }}
            />
          ) : (
            <textarea
              {...surface}
              id={group}
              value={text}
              rows={3}
              aria-invalid={invalid || undefined}
              onChange={(event) => {
                setText(event.target.value);
                setResult('');
              }}
            />
          )}
        </label>
        <button type="submit" className="demo-action">
          Save
        </button>
        <output>{result}</output>
      </form>
    );
  }
  if (name === 'Select')
    return (
      <label>
        Delivery channel
        <select
          {...surface}
          value={shownChoice}
          onChange={(event) => setChoice(event.target.value)}
        >
          <option value="">Choose a channel</option>
          {channels.map((channel) => (
            <option key={channel}>{channel}</option>
          ))}
        </select>
      </label>
    );
  if (name === 'Radio Button')
    return (
      <fieldset>
        <legend>Send updates by</legend>
        {channels.map((channel) => (
          <label className="showcase-choice" key={channel}>
            <input
              type="radio"
              name={group}
              checked={shownChoice === channel}
              onChange={() => setChoice(channel)}
            />{' '}
            {channel}
          </label>
        ))}
      </fieldset>
    );
  if (name === 'Slider') {
    const value = sliderValue ?? (selected ? '70' : '40');
    return (
      <label>
        Volume{' '}
        <input
          type="range"
          value={value}
          onChange={(event) => setSliderValue(event.target.value)}
        />
        <output>{value}%</output>
      </label>
    );
  }
  return (
    <label className="showcase-choice">
      <input
        type="checkbox"
        role={name === 'Switch' ? 'switch' : undefined}
        checked={enabled ?? selected}
        onChange={(event) => setEnabled(event.target.checked)}
      />{' '}
      Email updates
    </label>
  );
}
