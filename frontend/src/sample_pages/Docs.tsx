import { useState } from 'react';

import { jumpTo, PaintText, Region, type SampleProps } from './SampleLayout';

const lessons = [
  {
    title: 'Install the CLI',
    intro: 'Create a local project folder and run the installer from inside it.',
    heading: 'Verify the installation',
    command: 'npm install --save-dev @example/beacon-cli',
    check: 'Then run npx beacon --version. The output should show the installed CLI version.',
  },
  {
    title: 'Configure a project',
    intro: 'Initialize Beacon and set a source folder for the content you want to publish.',
    heading: 'Set the source',
    command: 'npx beacon init --source ./content',
    check: 'Open beacon.config.json and confirm that source points to ./content.',
  },
  {
    title: 'Build a preview',
    intro: 'Start a local server so you can review the generated site before sharing it.',
    heading: 'Start the server',
    command: 'npx beacon preview --port 4173',
    check: 'Open localhost:4173 and make sure your first page is visible.',
  },
];

export function GuideArticle({
  theme,
  lesson = lessons[0],
}: SampleProps & { lesson?: (typeof lessons)[number] }) {
  const [status, setStatus] = useState('');
  return (
    <Region as="article" theme={theme} region="Beacon:article" className="demo-pad">
      <p className="demo-meta beacon-crumb">
        Docs <span aria-hidden="true">/</span> Getting started <span aria-hidden="true">/</span>{' '}
        {lesson.title}
      </p>
      <h1>
        <PaintText theme={theme} region="Beacon:article:title">
          {lesson.title}
        </PaintText>
      </h1>
      <p>{lesson.intro}</p>
      <nav aria-label="On this page" className="beacon-toc">
        <strong className="demo-meta">On this page</strong>
        <button type="button" onClick={(event) => jumpTo(event, 'beacon-command')}>
          {lesson.heading}
        </button>
        <button type="button" onClick={(event) => jumpTo(event, 'beacon-check')}>
          Check the result
        </button>
      </nav>
      <h2 id="beacon-command" tabIndex={-1}>
        {lesson.heading}
      </h2>
      <Region
        as="div"
        theme={theme}
        tone="ink"
        region="Beacon:code"
        className="demo-inset beacon-code"
      >
        <div className="demo-row beacon-code-head">
          <span className="demo-meta">Terminal</span>
          <span className="demo-meta">Shell</span>
        </div>
        <pre>
          <code>{lesson.command}</code>
        </pre>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(lesson.command);
              setStatus('Command copied.');
            } catch {
              setStatus('Select the command to copy it manually.');
            }
          }}
        >
          Copy command
        </button>
        <span role="status">{status}</span>
      </Region>
      <h2 id="beacon-check" tabIndex={-1}>
        Check the result
      </h2>
      <Region as="div" theme={theme} region="Beacon:callout" tone="wash" className="beacon-callout">
        <p className="demo-meta">Verification / Tip</p>
        <p>{lesson.check}</p>
      </Region>
      <h2>Troubleshooting</h2>
      <details>
        <summary>The command isn’t available</summary>
        <p>
          Check that you are in the directory with your project manifest and that the CLI is listed
          in its development dependencies.
        </p>
      </details>
      <details>
        <summary>The preview is empty</summary>
        <p>Verify the configured source folder contains a page, then restart the preview server.</p>
      </details>
    </Region>
  );
}

export function Docs({ theme }: SampleProps) {
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <div className="demo-page beacon-demo">
      <Region as="header" theme={theme} tone="ink" region="Beacon:header" className="demo-bar">
        <strong>Beacon Docs</strong>
        <span>CLI handbook</span>
      </Region>
      <div className="beacon-layout">
        <Region
          as="aside"
          theme={theme}
          tone="wash"
          region="Beacon:navigation"
          className="demo-inset"
        >
          <p className="demo-meta">Handbook / 01</p>
          <strong>Getting started</strong>
          <label className="demo-form">
            Find a chapter{' '}
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <nav aria-label="Guide chapters">
            {lessons.map(
              ({ title }, position) =>
                title.toLowerCase().includes(query.trim().toLowerCase()) && (
                  <button
                    type="button"
                    key={title}
                    aria-current={position === index ? 'step' : undefined}
                    onClick={() => {
                      setIndex(position);
                      setCompleted(false);
                    }}
                  >
                    <span className="demo-meta">0{position + 1}</span> {title}
                  </button>
                ),
            )}
          </nav>
        </Region>
        <div>
          <GuideArticle key={index} theme={theme} lesson={lessons[index]} />
          <Region as="footer" theme={theme} region="Beacon:pagination" className="demo-bar">
            {index > 0 && (
              <button
                type="button"
                onClick={() => {
                  setIndex(index - 1);
                  setCompleted(false);
                }}
              >
                Previous lesson
              </button>
            )}
            {index < lessons.length - 1 ? (
              <button type="button" onClick={() => setIndex(index + 1)}>
                Next lesson
              </button>
            ) : (
              <button type="button" onClick={() => setCompleted(true)} disabled={completed}>
                Finish guide
              </button>
            )}
            {completed && <span role="status">Guide complete.</span>}
          </Region>
        </div>
      </div>
    </div>
  );
}
