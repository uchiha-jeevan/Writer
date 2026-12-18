import { STORIES, type Story } from '../data/stories';
import { StoryCard } from './StoryCard';

interface StoriesShowcaseProps {
  onSelectStory: (story: Story, triggerEl: HTMLButtonElement) => void;
}

export function StoriesShowcase({ onSelectStory }: StoriesShowcaseProps) {
  const finishedStories = STORIES.filter((story) => story.section === 'finished');
  const wipStories = STORIES.filter((story) => story.section === 'wip');

  return (
    <section id="stories" className="stories-section" aria-labelledby="stories-heading">
      <div className="container">
        <header className="section-header-editorial" data-reveal="visible">
          <div>
            <p className="eyebrow">Selected Fiction &amp; Live Drafts</p>
            <h2 id="stories-heading" className="section-title">
              My Stories
            </h2>
          </div>
          <p className="section-lead">
            Finished romances soaked in sunlight and memory, alongside darker late-night worlds
            still taking shape on my desk. Click any frame to step inside the story.
          </p>
        </header>
      </div>

      {/* Chapter I — Finished Stories */}
      <div className="chapter-band">
        <div className="container">
          <div className="chapter-header" data-reveal="visible">
            <h3 className="chapter-heading">
              <span className="chapter-heading-rule" aria-hidden="true" />
              <span>Finished Stories</span>
            </h3>
            <p className="chapter-subnote">Completed worlds · Sunlight, youth &amp; first love</p>
          </div>

          <div className="stories-spread stories-spread--finished">
            {finishedStories.map((story, idx) => (
              <StoryCard
                key={story.slug}
                story={story}
                onSelect={onSelectStory}
                revealDelayMs={idx * 120}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Chapter II — Works In Progress */}
      <div className="chapter-band chapter-band--wip">
        <div className="container">
          <div className="chapter-header" data-reveal="visible">
            <h3 className="chapter-heading">
              <span className="chapter-heading-rule" aria-hidden="true" />
              <span>Works in Progress</span>
            </h3>
            <p className="chapter-subnote">Currently writing · Ash skies &amp; after-hours shadows</p>
          </div>

          <div className="stories-spread stories-spread--wip">
            {wipStories.map((story, idx) => (
              <StoryCard
                key={story.slug}
                story={story}
                onSelect={onSelectStory}
                revealDelayMs={idx * 120}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
