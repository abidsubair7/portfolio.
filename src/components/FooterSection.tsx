import { portfolioData } from '../data/portfolioData';

interface FooterSectionProps {
  onNavigateSection: (href: string) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function FooterSection({
  onNavigateSection,
  onOpenContact,
  onOpenResume,
}: FooterSectionProps) {
  const { identity, contact, footer, footerLinks } = portfolioData;
  const githubHref =
    footerLinks.followMe.find((item) => item.label === 'GITHUB')?.href ?? 'https://github.com';
  const linkedinHref =
    footerLinks.followMe.find((item) => item.label === 'LINKEDIN')?.href ?? 'https://linkedin.com';
  const instagramHref =
    footerLinks.followMe.find((item) => item.label === 'INSTAGRAM')?.href ??
    'https://instagram.com';

  return (
    <footer id="contact" className="footer-section">
      <div className="footer-arch-shell">
        <div className="footer-arch-inner">
          <div className="footer-contact-band">
            <div className="footer-contact-center-row">
              <button
                type="button"
                className="footer-micro-link is-left"
                onClick={onOpenContact}
              >
                <span>SEND INQUIRY</span>
                <span className="footer-micro-plus" aria-hidden="true">
                  +
                </span>
              </button>

              <div className="footer-center-contacts">
                <a
                  href={`mailto:${contact.email.toLowerCase()}`}
                  className="footer-hero-link"
                >
                  {contact.email}
                </a>

                <div className="footer-social-dock" aria-label="Social links">
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-tile"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>

                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-tile"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>

                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-social-tile"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>

                  <button
                    type="button"
                    className="footer-social-tile"
                    onClick={onOpenContact}
                    aria-label="Send email inquiry"
                    title="Send inquiry"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="footer-micro-link is-right"
                onClick={onOpenResume}
              >
                <span className="footer-micro-plus" aria-hidden="true">
                  +
                </span>
                <span>VIEW RESUME</span>
              </button>
            </div>
          </div>

          <div className="footer-meta-row">
            <div className="footer-meta-col is-left">
              <span className="footer-meta-bright">{footer.copyright}</span>
              <span className="footer-meta-dim">{footer.legalSub}</span>
            </div>

            <div className="footer-meta-col is-center">
              <span className="footer-meta-bright">{footer.locationLabel}</span>
              <span className="footer-meta-dim">{footer.locationValue}</span>
            </div>

            <div className="footer-meta-col is-right">
              <div className="footer-meta-credit">
                <span className="footer-meta-dim">{footer.creditLabel}</span>{' '}
                <span className="footer-meta-bright">{footer.creditValue}</span>
              </div>
              <div className="footer-meta-links">
                <a
                  href={identity.resumeUrl}
                  download={identity.resumeFileName}
                  className="footer-meta-action"
                >
                  DOWNLOAD CV
                </a>
                <button
                  type="button"
                  className="footer-meta-action"
                  onClick={() => onNavigateSection('#top')}
                >
                  TOP ↑
                </button>
              </div>
            </div>
          </div>

          <div className="footer-brand-stage">
            <p className="footer-brand-tagline">{footer.tagline}</p>
            <div className="footer-wordmark-clip">
              <div className="footer-wordmark-text" aria-hidden="true">
                {footer.wordmark}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
