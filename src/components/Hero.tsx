import { siteConfig } from '../data/siteConfig';
import { ArrowDownIcon } from './Icons';

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      {/* Subtle animated atmospheric backdrop */}
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-orb hero-orb--warm" />
        <div className="hero-orb hero-orb--burgundy" />
        <div className="hero-manuscript-lines" />

        {/* Rotating literary compass / zine stamp */}
        <svg className="hero-ambient-ring" viewBox="0 0 200 200" fill="none">
          <defs>
            <path
              id="heroOrbitPath"
              d="M 100, 100 m -72, 0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
            />
          </defs>
          <g className="hero-ambient-ring-spin">
            <circle
              cx="100"
              cy="100"
              r="88"
              stroke="#564134"
              strokeOpacity="0.22"
              strokeDasharray="3 7"
            />
            <text
              fill="#564134"
              fillOpacity="0.65"
              fontSize="10.2"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="3.4"
            >
              <textPath href="#heroOrbitPath">
                FICTION · ROMANCE · THRILLER · FANTASY ·
              </textPath>
            </text>
          </g>
          <circle cx="100" cy="100" r="5" fill="#C85A32" fillOpacity="0.85" />
          <path
            d="M100 84v32M84 100h32"
            stroke="#1C1917"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="container hero-inner">
        <div className="hero-meta-strip hero-reveal-line" style={{ '--delay': '40ms' } as React.CSSProperties}>
          <span className="hero-live-pill">
            <span className="hero-live-pulse" aria-hidden="true" />
            <span>Late-night fiction desk · {siteConfig.location}</span>
          </span>
          <span>Issue No. 01 — Personal Anthology</span>
        </div>

        <div className="hero-headline-wrap">
          <h1
            id="hero-title"
            className="hero-title hero-reveal-line"
            tabIndex={-1}
            style={{ '--delay': '110ms' } as React.CSSProperties}
          >
            J.K. <span className="hero-title-accent">JAY</span>
          </h1>

          <p
            className="hero-tagline hero-reveal-line"
            style={{ '--delay': '190ms' } as React.CSSProperties}
          >
            “{siteConfig.tagline}”
          </p>
        </div>

        <div
          className="hero-bottom-grid hero-reveal-line"
          style={{ '--delay': '270ms' } as React.CSSProperties}
        >
          <div>
            <p className="hero-disciplines">{siteConfig.disciplineLine}</p>
            <p className="hero-intro">{siteConfig.heroIntro}</p>
          </div>

          <div className="hero-cta-cluster">
            <a href="#stories" className="btn-editorial" data-cursor="interactive">
              <span>Explore my stories</span>
              <span className="btn-editorial-arrow">
                <ArrowDownIcon />
              </span>
            </a>

            <a href="#stories" className="scroll-cue" aria-label="Scroll down to stories">
              <span className="scroll-cue-line" aria-hidden="true" />
              <span>Scroll</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
