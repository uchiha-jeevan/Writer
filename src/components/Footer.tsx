import { isLiveUrl, siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();
  const hasLiveInstagram = isLiveUrl(siteConfig.instagramUrl);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-wordmark">J.K. Jay — Writer | Storyteller</p>
          <p className="footer-colophon">
            © {year} J.K. Jay · Crafted for stories that refuse to leave your head.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#home">Home</a>
          <a href="#stories">Stories</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          {hasLiveInstagram ? (
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : null}
          <a href={`mailto:${siteConfig.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
