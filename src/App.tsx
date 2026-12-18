import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { StoriesShowcase } from './components/StoriesShowcase';
import { StoryModal } from './components/StoryModal';
import { STORIES, type Story } from './data/stories';

export function App() {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  // Sync manual motion toggle onto root element
  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? 'paused' : 'active';
  }, [motionPaused]);

  // Open story directly if URL hash targets #story=<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#story=([a-z0-9-]+)$/i);
      if (match) {
        const found = STORIES.find((s) => s.slug === match[1]);
        if (found) setSelectedStory(found);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Scroll progress hairline fallback for browsers without animation-timeline: scroll()
  useEffect(() => {
    if (CSS.supports('animation-timeline: scroll()')) return;

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', String(ratio));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Subtle IntersectionObserver reveal for below-the-fold editorial blocks
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduced || motionPaused) {
      nodes.forEach((el) => {
        el.dataset.reveal = 'visible';
      });
      return;
    }

    const revealVisibleAndAbove = () => {
      nodes.forEach((el) => {
        if (el.dataset.reveal === 'visible') return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.98) {
          el.dataset.reveal = 'visible';
          observer.unobserve(el);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            (entry.target as HTMLElement).dataset.reveal = 'visible';
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px 8% 0px', threshold: 0.01 },
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.98) {
        el.dataset.reveal = 'pending';
        observer.observe(el);
      } else {
        el.dataset.reveal = 'visible';
      }
    });

    window.addEventListener('scroll', revealVisibleAndAbove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleAndAbove);
    };
  }, [motionPaused]);

  const handleSelectStory = useCallback((story: Story) => {
    setSelectedStory(story);
    window.history.replaceState(null, '', `#story=${story.slug}`);
  }, []);

  const handleCloseComplete = useCallback(() => {
    setSelectedStory(null);
    if (window.location.hash.startsWith('#story=')) {
      window.history.replaceState(null, '', '#stories');
    }
  }, []);

  return (
    <>
      <a href="#hero-title" className="skip-link">
        Skip to main content
      </a>

      <div className="scroll-progress" aria-hidden="true" />
      <div className="paper-grain" aria-hidden="true" />
      <CustomCursor motionPaused={motionPaused} />

      <Navbar
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((prev) => !prev)}
      />

      <main>
        <Hero />
        <StoriesShowcase onSelectStory={(story) => handleSelectStory(story)} />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      <StoryModal
        story={selectedStory}
        stories={STORIES}
        onSelectStory={handleSelectStory}
        onCloseComplete={handleCloseComplete}
      />
    </>
  );
}

export default App;
