import { jumpTo, Region, type SampleProps } from '../../SampleLayout';

export function ContentSection({ theme }: SampleProps) {
  return (
    <Region theme={theme} region="ContentSection" tone="wash" className="demo-pad ritual-content">
      <div id="ritual-how" tabIndex={-1}>
        <p className="demo-meta">01 / The method</p>
        <h2>From crowded day to clear plan</h2>
        <ol className="demo-steps">
          <li>
            <h3>Pick one task</h3>
            <p>Write down the outcome you want before the session begins.</p>
          </li>
          <li>
            <h3>Reserve a block</h3>
            <p>Choose a duration that leaves room to finish and reflect.</p>
          </li>
          <li>
            <h3>Review the work</h3>
            <p>Decide what to keep, what to revise, and what belongs in tomorrow’s plan.</p>
          </li>
        </ol>
      </div>
      <Region theme={theme} region="Ritual:uses" className="demo-inset ritual-uses">
        <p className="demo-meta">02 / Everyday rituals</p>
        <h2>Make it fit your day</h2>
        <div className="demo-steps">
          <article>
            <h3>Write before meetings</h3>
            <p>
              Reserve a quiet block for a draft while the brief is fresh. Use the closing minutes to
              note what still needs review.
            </p>
          </article>
          <article>
            <h3>Protect design time</h3>
            <p>
              Set a block for one question, such as which layout best supports a first visit. Leave
              comparisons for a separate review.
            </p>
          </article>
          <article>
            <h3>Finish the handoff</h3>
            <p>
              Group the files, check naming and add one note on what another person should do next.
            </p>
          </article>
        </div>
      </Region>
      <Region as="div" theme={theme} region="Ritual:pricing" className="demo-inset">
        <div id="ritual-price" tabIndex={-1}>
          <p className="demo-meta">03 / Membership</p>
          <h2>Compare plans</h2>
          <div className="ritual-prices">
            <Region
              theme={theme}
              region="Ritual:pricing:personal"
              as="div"
              className="ritual-price-card"
            >
              <p className="demo-meta">Personal</p>
              <h3>Free</h3>
              <p>Focus planner and daily review</p>
              <button
                type="button"
                className="demo-action"
                onClick={(event) => jumpTo(event, 'ritual-planner')}
              >
                Try the planner
              </button>
            </Region>
            <Region
              theme={theme}
              region="Ritual:pricing:studio"
              tone="ink"
              as="div"
              className="ritual-price-card"
            >
              <div className="demo-row">
                <p className="demo-meta">Studio</p>
                <span className="demo-pill">For teams</span>
              </div>
              <h3>
                $8 <small>/ month</small>
              </h3>
              <p>Shared plans and weekly summaries</p>
              <button
                type="button"
                className="demo-action"
                onClick={(event) => jumpTo(event, 'ritual-planner')}
              >
                Explore the planner
              </button>
            </Region>
          </div>
        </div>
        <div id="ritual-faq" tabIndex={-1}>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Do I need an account for the demo?</summary>
            <p>You can try the planner directly on this page.</p>
          </details>
          <details>
            <summary>Can I change a planned block?</summary>
            <p>Yes. Choose a new duration before starting your session.</p>
          </details>
        </div>
      </Region>
      <Region theme={theme} region="Ritual:final-action" tone="ink" className="demo-inset">
        <h2>Plan your next focus block.</h2>
        <p>Start with one task and a time you can protect today.</p>
        <button
          type="button"
          className="demo-action"
          onClick={(event) => jumpTo(event, 'ritual-planner')}
        >
          Back to the planner
        </button>
      </Region>
    </Region>
  );
}
