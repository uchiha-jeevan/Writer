import { useCallback, useEffect, useRef } from 'react';
import type { Story } from '../data/stories';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';
import { MarchArtwork } from './MarchArtwork';
import { ResponsivePicture } from './ResponsivePicture';

interface StoryModalProps {
  story: Story | null;
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onCloseComplete: () => void;
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

export function StoryModal({
  story,
  stories,
  onSelectStory,
  onCloseComplete,
}: StoryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bodyScrollRef = useRef<HTMLDivElement>(null);

  const requestAnimatedClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }, []);

  // Open modal natively whenever `story` becomes non-null
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (story) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (bodyScrollRef.current) {
        bodyScrollRef.current.scrollTop = 0;
      }
    } else if (dialog.open) {
      void requestAnimatedClose();
    }
  }, [story, requestAnimatedClose]);

  // Wire native close, cancel (Esc), and closedby="any" fallback for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = '';
      onCloseComplete();
    };

    const onCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        void requestAnimatedClose();
      }
    };

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        void requestAnimatedClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', onClose);
    dialog.addEventListener('cancel', onCancel);

    if (!supportsClosedBy) {
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
    }

    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('cancel', onCancel);
      if (!supportsClosedBy) {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      }
    };
  }, [onCloseComplete, requestAnimatedClose]);

  const currentIndex = story ? stories.findIndex((s) => s.slug === story.slug) : -1;
  const prevStory =
    currentIndex >= 0 ? stories[(currentIndex - 1 + stories.length) % stories.length] : null;
  const nextStory =
    currentIndex >= 0 ? stories[(currentIndex + 1) % stories.length] : null;

  return (
    <dialog
      ref={dialogRef}
      className="story-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="story-dialog-title"
    >
      {story && (
        <div className="story-dialog-layout">
          <div className="story-dialog-media">
            {story.coverImage ? (
              <ResponsivePicture
                image={story.coverImage}
                alt={story.coverAlt}
                className="story-cover-img"
                sizes="(max-width: 779px) 95vw, 430px"
                loading="eager"
              />
            ) : (
              <MarchArtwork variant="modal" />
            )}

            {story.visualKind === 'college' && (
              <div className="story-atmosphere atmosphere-college" aria-hidden="true" />
            )}
            {story.visualKind === 'office' && (
              <div className="story-atmosphere atmosphere-office" aria-hidden="true" />
            )}

            <div className="story-frame-top">
              <span className="story-issue-badge">NO. {story.issueNumber}</span>
              <span className="story-status-pill" data-status={story.status}>
                {story.status}
              </span>
            </div>
          </div>

          <div ref={bodyScrollRef} className="story-dialog-body">
            <div>
              <div className="story-dialog-topbar">
                <p className="story-genre-line">{story.genre}</p>
                <button
                  type="button"
                  className="story-dialog-close"
                  aria-label="Close story details"
                  autoFocus
                  onClick={() => void requestAnimatedClose()}
                >
                  <CloseIcon />
                </button>
              </div>

              <h1 id="story-dialog-title" className="story-dialog-title">
                {story.title}
              </h1>

              <p className="story-dialog-hook">“{story.hookLine}”</p>

              <div className="story-dialog-prose">
                {story.introParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="story-dialog-tags" aria-label="Story atmosphere">
                {story.atmosphereNotes.map((note) => (
                  <span key={note} className="story-dialog-tag">
                    {note}
                  </span>
                ))}
              </div>

              <aside className="story-author-note" aria-label="Author's desk note">
                <p className="story-author-note-label">Author’s Desk Note</p>
                <p className="story-author-note-text">{story.authorNote}</p>
              </aside>
            </div>

            <div className="story-dialog-footer">
              {prevStory && (
                <button
                  type="button"
                  className="story-nav-btn"
                  onClick={() => onSelectStory(prevStory)}
                >
                  <ChevronLeftIcon />
                  <span>{prevStory.issueNumber}. {prevStory.title.split('–')[0].trim()}</span>
                </button>
              )}

              {nextStory && (
                <button
                  type="button"
                  className="story-nav-btn"
                  onClick={() => onSelectStory(nextStory)}
                >
                  <span>{nextStory.issueNumber}. {nextStory.title.split('–')[0].trim()}</span>
                  <ChevronRightIcon />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
