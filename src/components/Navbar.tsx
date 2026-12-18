import { useEffect, useRef, useState } from 'react';
import { CloseIcon, MenuIcon } from './Icons';

interface NavbarProps {
  motionPaused: boolean;
  onToggleMotion: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', index: '00' },
  { id: 'stories', label: 'Stories', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'contact', label: 'Contact', index: '03' },
] as const;

export function Navbar({ motionPaused, onToggleMotion }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  // Track sticky blur threshold and active section highlight
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = async () => {
    const dialog = drawerRef.current;
    if (!dialog || !dialog.open) return;

    const supportsExit =
      window.CSS?.supports?.('overlay', 'auto') &&
      window.CSS?.supports?.('transition-behavior', 'allow-discrete');

    if (!supportsExit) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 400)),
        ]);
      }
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
    setDrawerOpen(false);
  };

  // Fallback light-dismiss + animated cancel handling on mobile drawer
  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    const onCancel = (e: Event) => {
      e.preventDefault();
      void closeDrawer();
    };

    const onClose = () => {
      setDrawerOpen(false);
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target === dialog) pressedOutside = true;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && e.target === dialog) {
        void closeDrawer();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);

    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleMobileNavClick = (id: string) => {
    void closeDrawer();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="container nav-bar">
          <a href="#home" className="nav-brand" data-cursor="interactive">
            <span className="nav-brand-mark">J.K. Jay</span>
            <span className="nav-brand-tag">Fiction</span>
          </a>

          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="nav-link"
                    data-active={activeId === item.id}
                    data-cursor="interactive"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="motion-toggle"
              aria-pressed={motionPaused}
              onClick={onToggleMotion}
              data-cursor="interactive"
              title="Pause or resume ambient background motion"
            >
              <span className="motion-dot" aria-hidden="true" />
              <span className="motion-label-prefix">Motion: </span>
              <span>{motionPaused ? 'Still' : 'Alive'}</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
            >
              <MenuIcon />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-panel">
          <div>
            <div className="mobile-drawer-top">
              <span className="nav-brand-mark">J.K. Jay</span>
              <button
                type="button"
                className="drawer-close-btn"
                aria-label="Close navigation menu"
                autoFocus
                onClick={() => void closeDrawer()}
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile">
              <ul className="mobile-drawer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="mobile-drawer-link"
                      onClick={(e) => {
                        e.preventDefault();
                        handleMobileNavClick(item.id);
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-drawer-index">{item.index}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p className="mobile-drawer-footer">
            Independent Fiction Writer · Romance, Fantasy &amp; Thriller
          </p>
        </div>
      </dialog>
    </>
  );
}
