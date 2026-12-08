import { useState } from 'react';
import { Region, type SampleProps } from '../SampleLayout';
import { ArticleBodySection } from './sections/ArticleBodySection';
import { ArticleHeroSection } from './sections/ArticleHeroSection';
import { BlogFooterSection } from './sections/BlogFooterSection';
import { RelatedStoriesSection } from './sections/RelatedStoriesSection';
import type { Story } from './stories';

export function Sample2({ theme }: SampleProps) {
  const [story, setStory] = useState<Story>();
  function navigate(next?: Story) {
    setStory(next);
  }

  return (
    <div className="demo-page journal-demo">
      <Region as="header" theme={theme} region="Journal:masthead" className="demo-bar">
        <div>
          <p className="demo-meta">Independent design journal</p>
          <strong>Fieldnotes</strong>
        </div>
        <span className="journal-edition">Issue 06 / Design &amp; culture</span>
        {story && (
          <button type="button" onClick={() => navigate()}>
            All stories
          </button>
        )}
      </Region>
      <ArticleHeroSection theme={theme} story={story} />
      {story && <ArticleBodySection theme={theme} story={story} />}
      <RelatedStoriesSection theme={theme} current={story} onOpen={navigate} />
      <BlogFooterSection theme={theme} />
    </div>
  );
}
