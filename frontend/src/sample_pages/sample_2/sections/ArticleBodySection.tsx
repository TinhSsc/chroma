import { jumpTo, Region, type SampleProps } from '../../SampleLayout';
import { type Story, stories } from '../stories';

export function ArticleBodySection({ theme, story = stories[0] }: SampleProps & { story?: Story }) {
  return (
    <Region
      as="article"
      theme={theme}
      region="ArticleBodySection"
      className="demo-pad journal-body"
    >
      <nav aria-label="In this story">
        <strong>In this story</strong>
        {story.sections.map(({ heading }, index) => (
          <button
            type="button"
            key={heading}
            onClick={(event) => jumpTo(event, `story-part-${index}`)}
          >
            {heading}
          </button>
        ))}
      </nav>
      <div>
        <p className="journal-byline demo-meta">
          Fieldnotes editors · {story.date} · {story.read} read
        </p>
        <blockquote>{story.intro}</blockquote>
        {story.sections.map(({ heading, text }, index) => (
          <section key={heading} id={`story-part-${index}`} tabIndex={-1}>
            <h2>{heading}</h2>
            <p className={index === 0 ? 'journal-dropcap' : undefined}>{text}</p>
          </section>
        ))}
      </div>
    </Region>
  );
}
