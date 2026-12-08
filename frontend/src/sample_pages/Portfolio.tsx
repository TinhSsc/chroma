import { useState } from 'react';

import { jumpTo, PaintText, Region, type SampleProps } from './SampleLayout';

const projects = [
  {
    name: 'Open Shelf',
    field: 'Identity and editorial',
    brief:
      'A neighborhood library needed an identity that worked on both shelf labels and its public program.',
    approach:
      'We based the mark on a pair of bookends and used a modular grid across signs, posters and program guides.',
    delivery:
      'A visual identity, signage templates and a guide the library team can update in-house.',
  },
  {
    name: 'Night Market',
    field: 'Event campaign',
    brief:
      'A market collective needed a campaign that could identify individual vendors while tying pop-up events together.',
    approach:
      'A flexible wordmark and alternating bands create a consistent layout with room for each vendor’s name.',
    delivery: 'A poster series, a vendor map and reusable social templates for each event.',
  },
  {
    name: 'Stillwater',
    field: 'Digital design',
    brief: 'A walking group needed a site where visitors could find a route before heading out.',
    approach:
      'We organized each route around distance, terrain and a clear starting point, then tested the hierarchy on narrow screens.',
    delivery: 'A route directory, detail templates and a set of map conventions.',
  },
];

export function ProjectGallery({ theme }: SampleProps) {
  const [project, setProject] = useState<(typeof projects)[number]>();
  return (
    <Region theme={theme} region="Form:projects" className="demo-pad" id="form-work" tabIndex={-1}>
      <div className="demo-row form-section-head">
        <h2>Selected work</h2>
        <span className="demo-meta">01–03 / Recent projects</span>
      </div>
      {project ? (
        <Region as="article" theme={theme} tone="wash" region="Form:case" className="demo-inset">
          <button type="button" onClick={() => setProject(undefined)}>
            Back to projects
          </button>
          <p className="demo-meta">{project.field}</p>
          <h3>{project.name}</h3>
          <dl className="demo-steps">
            <div>
              <dt>Brief</dt>
              <dd>{project.brief}</dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>{project.approach}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{project.delivery}</dd>
            </div>
          </dl>
        </Region>
      ) : (
        <div className="form-gallery">
          {projects.map((item, index) => (
            <article key={item.name}>
              <Region
                as="div"
                theme={theme}
                tone={index === 0 ? 'accent' : index === 1 ? 'ink' : 'wash'}
                region={`Form:art:${index}`}
                className={`form-art form-art-${index}`}
                aria-hidden="true"
              >
                <span>{item.name}</span>
              </Region>
              <div className="form-project-caption">
                <span className="demo-meta">0{index + 1}</span>
                <div>
                  <h3>
                    <button type="button" onClick={() => setProject(item)}>
                      {item.name}
                    </button>
                  </h3>
                  <p>{item.field}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </Region>
  );
}

export function StudioServices({ theme }: SampleProps) {
  return (
    <Region
      theme={theme}
      tone="wash"
      region="Form:services"
      className="demo-pad"
      id="form-services"
      tabIndex={-1}
    >
      <h2>Services</h2>
      <p>Visual identity, editorial systems and digital design for cultural organizations.</p>
      <h2>How we work</h2>
      <ol className="demo-steps">
        <li>
          <strong>Listen</strong>
          <p>Agree on the audience and deliverables.</p>
        </li>
        <li>
          <strong>Explore</strong>
          <p>Review two directions using real content.</p>
        </li>
        <li>
          <strong>Deliver</strong>
          <p>Hand off the system and show your team how to use it.</p>
        </li>
      </ol>
    </Region>
  );
}

export function Portfolio({ theme }: SampleProps) {
  const [copied, setCopied] = useState(false);
  const [contact, setContact] = useState(false);
  return (
    <div className="demo-page form-demo">
      <Region as="header" theme={theme} region="Form:header" className="demo-bar">
        <strong>Form Office</strong>
        <nav aria-label="Form Office">
          <button type="button" onClick={(event) => jumpTo(event, 'form-work')}>
            Work
          </button>
          <button type="button" onClick={(event) => jumpTo(event, 'form-services')}>
            Services
          </button>
          <button type="button" onClick={(event) => jumpTo(event, 'form-contact')}>
            Contact
          </button>
        </nav>
      </Region>
      <Region theme={theme} region="Form:hero" className="demo-pad form-hero">
        <p className="demo-meta">Independent graphic design / Selected work</p>
        <h1>
          <PaintText theme={theme} region="Form:hero:title">
            Design for places people share.
          </PaintText>
        </h1>
        <p>
          Form Office is an independent graphic design studio working with libraries, venues and
          public spaces.
        </p>
        <div className="form-hero-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </Region>
      <ProjectGallery theme={theme} />
      <Region
        theme={theme}
        region="Form:engagements"
        tone="accent"
        className="demo-pad form-engagements"
      >
        <h2>Ways to work together</h2>
        <div className="demo-steps">
          <article>
            <h3>Design review</h3>
            <p>
              A short engagement to review an existing identity or website and agree on the next
              improvements.
            </p>
          </article>
          <article>
            <h3>Brand system</h3>
            <p>Identity, typography and templates your team can use from opening day onward.</p>
          </article>
          <article>
            <h3>Digital publication</h3>
            <p>A flexible site for exhibitions, public programs and editorial collections.</p>
          </article>
        </div>
      </Region>
      <StudioServices theme={theme} />
      <Region
        as="footer"
        theme={theme}
        tone="ink"
        region="Form:contact"
        className="demo-pad"
        id="form-contact"
        tabIndex={-1}
      >
        <h2>Tell us about your project.</h2>
        <button
          type="button"
          className="demo-action"
          onClick={() => setContact(!contact)}
          aria-expanded={contact}
        >
          Contact details
        </button>
        {contact && (
          <div>
            <p>hello@form-office.example</p>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText('hello@form-office.example');
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              Copy email
            </button>
            <span role="status">{copied ? ' Email copied.' : ''}</span>
          </div>
        )}
      </Region>
    </div>
  );
}
