import { useState } from 'react';
import { usePreviewPaint } from '@/preview/previewPaint';

import { PaintText, Region, type SampleProps } from '../../SampleLayout';

export function HeroSection({ theme }: SampleProps) {
  const paint = usePreviewPaint(theme);
  const [trial, setTrial] = useState(false);
  const [minutes, setMinutes] = useState('25');

  return (
    <Region theme={theme} region="HeroSection" className="demo-pad demo-split ritual-hero">
      <div>
        <p className="demo-meta">A focus planner for independent work</p>
        <h1>
          <PaintText theme={theme} region="HeroSection:title">
            Make room for your <span className="ritual-emphasis">best work.</span>
          </PaintText>
        </h1>
        <p>Plan a block of quiet time, give it a purpose, and get back to the work that matters.</p>
        <button
          type="button"
          className="demo-action preview-paint"
          {...paint('HeroSection:collection', {
            backgroundColor: [0, '#2153b0'],
            color: [1, '#faf9f6'],
          })}
          onClick={() => setTrial(true)}
        >
          Try the planner
        </button>
        <p className="ritual-footnote">One task. One block. A little more breathing room.</p>
      </div>
      <Region
        as="div"
        theme={theme}
        tone="ink"
        region="HeroSection:studio"
        id="ritual-planner"
        tabIndex={-1}
        className="ritual-planner"
      >
        <div className="demo-row ritual-planner-top">
          <p className="demo-meta">Focus block</p>
          <span className="demo-pill">Today</span>
        </div>
        <output aria-live="polite" className="ritual-time">
          {minutes}:00
        </output>
        <div className="ritual-track" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        {trial ? (
          <label>
            Session length
            <select value={minutes} onChange={(event) => setMinutes(event.target.value)}>
              <option value="15">15 minutes</option>
              <option value="25">25 minutes</option>
              <option value="45">45 minutes</option>
            </select>
          </label>
        ) : (
          <p>Draft the first version</p>
        )}
        <div className="ritual-planner-bottom demo-row">
          <span>01 / Deep work</span>
          <span>Ready to focus</span>
        </div>
      </Region>
    </Region>
  );
}
