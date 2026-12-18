import { useState } from 'react';
import { isLiveUrl, siteConfig } from '../data/siteConfig';
import { ArrowUpRightIcon, InstagramIcon, MailIcon } from './Icons';

export function ContactSection() {
  const [showInstagramHint, setShowInstagramHint] = useState(false);

  const hasLiveInstagram = isLiveUrl(siteConfig.instagramUrl);
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Hello J.K. Jay!')}`;

  const handleInstagramClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasLiveInstagram) {
      e.preventDefault();
      setShowInstagramHint(true);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-card" data-reveal="visible">
          <div>
            <p className="eyebrow">Let’s Connect</p>
            <h2 id="contact-heading" className="contact-heading">
              {siteConfig.contactHeading}
            </h2>
            <p className="contact-subcopy">{siteConfig.contactSubcopy}</p>

            <div className="contact-actions-row">
              <a
                href={mailtoHref}
                className="btn-editorial"
                data-cursor="interactive"
              >
                <span>Say Hello via Email</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <div className="contact-channels">
            <a
              href={hasLiveInstagram ? siteConfig.instagramUrl : '#contact'}
              target={hasLiveInstagram ? '_blank' : undefined}
              rel={hasLiveInstagram ? 'noopener noreferrer' : undefined}
              className="channel-tile"
              data-cursor="interactive"
              onClick={handleInstagramClick}
            >
              <span className="channel-icon-box" aria-hidden="true">
                <InstagramIcon />
              </span>
              <span className="channel-meta">
                <span className="channel-label">Instagram</span>
                <span className="channel-value">{siteConfig.instagramUrl}</span>
              </span>
              <ArrowUpRightIcon aria-hidden="true" style={{ marginInlineStart: 'auto' }} />
            </a>

            <a
              href={mailtoHref}
              className="channel-tile"
              data-cursor="interactive"
            >
              <span className="channel-icon-box" aria-hidden="true">
                <MailIcon />
              </span>
              <span className="channel-meta">
                <span className="channel-label">Email</span>
                <span className="channel-value">{siteConfig.email}</span>
              </span>
              <ArrowUpRightIcon aria-hidden="true" style={{ marginInlineStart: 'auto' }} />
            </a>

            {showInstagramHint && !hasLiveInstagram && (
              <p className="placeholder-notice" role="status">
                Placeholder link active — set <code>instagramUrl</code> in{' '}
                <code>src/data/siteConfig.ts</code> to your Instagram URL to open your profile directly.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
