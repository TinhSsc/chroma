import { useState } from 'react';
import { Region, type SampleProps } from '../../SampleLayout';
import { type Story, stories } from '../stories';
import { ArticleBodySection } from './ArticleBodySection';

export function RelatedStoriesSection({
  theme,
  current,
  onOpen,
}: SampleProps & { current?: Story; onOpen?: (story: Story) => void }) {
  const [opened, setOpened] = useState<Story>();
  const [topic, setTopic] = useState('All topics');
  return (
    <Region theme={theme} region="RelatedStoriesSection" tone="wash" className="demo-pad">
      <div className="demo-row">
        <h2>{current ? 'Related stories' : 'Latest stories'}</h2>
        {!current && (
          <label>
            Topic{' '}
            <select value={topic} onChange={(event) => setTopic(event.target.value)}>
              {['All topics', ...new Set(stories.map((story) => story.topic))].map((choice) => (
                <option key={choice}>{choice}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="journal-list">
        {stories
          .filter(
            (story) =>
              story !== current && (current || topic === 'All topics' || story.topic === topic),
          )
          .map((story) => (
            <Region
              as="article"
              theme={theme}
              key={story.title}
              region={`RelatedStoriesSection:${story.title}`}
              className="demo-list-row journal-card"
            >
              <Region
                as="div"
                theme={theme}
                region={`RelatedStoriesSection:${story.title}:art`}
                tone={
                  story.topic === 'Color' ? 'accent' : story.topic === 'Typography' ? 'ink' : 'wash'
                }
                className={`journal-thumb journal-thumb-${story.topic.toLowerCase()}`}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </Region>
              <p className="demo-meta">
                {story.topic} / {story.date} / {story.read}
              </p>
              <h3>
                <button
                  type="button"
                  onClick={(event) => {
                    (onOpen ?? setOpened)(story);
                    event.currentTarget
                      .closest('.studio-page')
                      ?.querySelector('h1')
                      ?.scrollIntoView({ block: 'nearest' });
                  }}
                >
                  {story.title}
                </button>
              </h3>
              <p>{story.intro}</p>
            </Region>
          ))}
      </div>
      {opened && <ArticleBodySection theme={theme} story={opened} />}
    </Region>
  );
}
