import type { Story } from '../data/stories';
import { ArrowUpRightIcon } from './Icons';
import { MarchArtwork } from './MarchArtwork';
import { ResponsivePicture } from './ResponsivePicture';

interface StoryCardProps {
  story: Story;
  onSelect: (story: Story, triggerEl: HTMLButtonElement) => void;
  revealDelayMs?: number;
}

const EMBERS = [
  { left: '16%', bottom: '18%', dur: '7.4s', del: '0s', drift: '18px' },
  { left: '29%', bottom: '10%', dur: '9.1s', del: '-2.2s', drift: '-14px' },
  { left: '46%', bottom: '14%', dur: '6.8s', del: '-4.1s', drift: '22px' },
  { left: '61%', bottom: '8%', dur: '8.4s', del: '-1.3s', drift: '-18px' },
  { left: '74%', bottom: '20%', dur: '7.8s', del: '-3.6s', drift: '14px' },
  { left: '84%', bottom: '12%', dur: '9.5s', del: '-5.2s', drift: '-12px' },
];

export function StoryCard({ story, onSelect, revealDelayMs = 0 }: StoryCardProps) {
  const statusId = `story-status-${story.slug}`;
  const genreId = `story-genre-${story.slug}`;

  return (
    <article
      className="story-card"
      data-cursor="story"
      data-visual={story.visualKind}
      data-reveal="visible"
      style={{ '--reveal-delay': `${revealDelayMs}ms` } as React.CSSProperties}
    >
      <div className="story-frame">
        <div className="story-cover-media">
          {story.coverImage ? (
            <ResponsivePicture
              image={story.coverImage}
              alt=""
              className="story-cover-img"
              sizes="(max-width: 859px) 92vw, 44vw"
              loading="lazy"
            />
          ) : (
            <MarchArtwork variant="card" />
          )}

          {/* Genre-specific living atmosphere */}
          {story.visualKind === 'college' && (
            <div className="story-atmosphere atmosphere-college" aria-hidden="true" />
          )}

          {story.visualKind === 'apocalypse' && (
            <div className="story-atmosphere atmosphere-apocalypse" aria-hidden="true">
              {EMBERS.map((ember, idx) => (
                <span
                  key={idx}
                  className="ember-speck"
                  style={
                    {
                      left: ember.left,
                      bottom: ember.bottom,
                      '--dur': ember.dur,
                      '--del': ember.del,
                      '--drift': ember.drift,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          {story.visualKind === 'office' && (
            <div className="story-atmosphere atmosphere-office" aria-hidden="true" />
          )}
        </div>

        <div className="story-frame-scrim" aria-hidden="true" />

        <div className="story-frame-top">
          <span className="story-issue-badge">NO. {story.issueNumber}</span>
          <span id={statusId} className="story-status-pill" data-status={story.status}>
            {story.status}
          </span>
        </div>

        <div className="story-frame-bottom">
          <p className="story-hook-preview">{story.hookLine}</p>
          <span className="story-open-chip" aria-hidden="true">
            <span>{story.status === 'Finished' ? 'Read intro' : 'Read teaser'}</span>
            <ArrowUpRightIcon />
          </span>
        </div>
      </div>

      <div className="story-meta-below">
        <p id={genreId} className="story-genre-line">
          {story.genre}
        </p>
        <h4 className="story-card-title">
          <button
            type="button"
            className="story-card-trigger"
            onClick={(e) => onSelect(story, e.currentTarget)}
            aria-haspopup="dialog"
            aria-describedby={`${statusId} ${genreId}`}
          >
            {story.title}
          </button>
        </h4>
      </div>
    </article>
  );
}
