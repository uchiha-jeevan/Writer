import { useState } from 'react';
import aboutDeskImg from '../assets/images/about-desk.jpg';
import aboutDesk520 from '../assets/images/about-desk-520w.webp';
import aboutDesk864 from '../assets/images/about-desk-864w.webp';
import { siteConfig } from '../data/siteConfig';
import { DoodleUnderline } from './Icons';
import { ResponsivePicture } from './ResponsivePicture';

const MARGIN_NOTES = [
  '“The next chapter will only take 20 minutes.” (It took three hours.)',
  'Day job: IT tickets. Night job: inventing problems for fictional people.',
  'Plot twist status: still arguing with my own characters at 1:15 AM.',
  'Tea refilled. Notebook open. Overthinking mode: active.',
];

export function AboutSection() {
  const [noteIndex, setNoteIndex] = useState(0);

  const cycleNote = () => {
    setNoteIndex((prev) => (prev + 1) % MARGIN_NOTES.length);
  };

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-photo-stage" data-reveal="visible">
          <div className="tape-strip" aria-hidden="true" />
          <figure className="polaroid-card">
            <ResponsivePicture
              image={{ fallback: aboutDeskImg, webp520: aboutDesk520, webp864: aboutDesk864 }}
              alt="A warm lamp-lit wooden writing desk at night with an open laptop, steaming ceramic chai cup, fountain pen, and open notebook."
              className="polaroid-img"
              sizes="(max-width: 899px) 88vw, 410px"
              loading="lazy"
            />
            <figcaption className="polaroid-caption">
              <span>Late-night desk · AP, India</span>
              <span>#drafting</span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="doodle-note-card"
            onClick={cycleNote}
            data-cursor="interactive"
            aria-label={`Writer sticky note: ${MARGIN_NOTES[noteIndex]}. Click for another note.`}
          >
            <p className="doodle-note-heading">Margin Note (tap to flip)</p>
            <p className="doodle-note-body">{MARGIN_NOTES[noteIndex]}</p>
          </button>
        </div>

        <div className="about-content" data-reveal="visible">
          <div>
            <p className="eyebrow">Behind the Pages</p>
            <div className="about-heading-wrap">
              <h2 id="about-heading" className="section-title">
                About Me
              </h2>
              <DoodleUnderline className="about-doodle-underline" />
            </div>
          </div>

          <div className="about-prose">
            {siteConfig.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="about-badges" aria-label="Quick writer facts">
            <span className="about-pill">IT by day · Fiction by night</span>
            <span className="about-pill">Andhra Pradesh, India</span>
            <span className="about-pill">Romance · Fantasy · Thriller</span>
          </div>
        </div>
      </div>
    </section>
  );
}
