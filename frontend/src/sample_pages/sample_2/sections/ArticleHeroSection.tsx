import { PaintText, Region, type SampleProps } from '../../SampleLayout';

import type { Story } from '../stories';

export function ArticleHeroSection({ theme, story }: SampleProps & { story?: Story }) {
  return (
    <Region theme={theme} region="ArticleHeroSection" className="demo-pad demo-split journal-hero">
      <div>
        <p className="demo-meta">
          {story
            ? `${story.topic} / ${story.date} / ${story.read}`
            : 'An independent design journal'}
        </p>
        <h1>
          <PaintText theme={theme} region="ArticleHeroSection:title">
            {story?.title ?? 'Notes on designing for people.'}
          </PaintText>
        </h1>
        <p>{story?.intro ?? 'Essays on the small decisions behind thoughtful digital work.'}</p>
      </div>
      <Region
        as="div"
        theme={theme}
        tone="accent"
        region="ArticleHeroSection:badge"
        className="journal-art"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </Region>
    </Region>
  );
}
