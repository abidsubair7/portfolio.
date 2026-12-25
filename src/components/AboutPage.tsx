import { portfolioData } from '../data/portfolioData';
import { InteractiveClothPhoto } from './InteractiveClothPhoto';

interface AboutPageProps {
  formattedTime: string;
  onBackHome: (sectionHash?: string) => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function AboutPage({
  formattedTime,
  onBackHome,
  onOpenContact,
  onOpenResume,
}: AboutPageProps) {
  const { about, identity } = portfolioData;

  return (
    <section className="about-page container" aria-labelledby="about-page-heading">
      <div className="about-page-topbar">
        <button
          type="button"
          className="utility-link"
          onClick={() => onBackHome('#top')}
        >
          ← BACK TO HOME
        </button>

        <span className="about-page-crumb">01 // PROFILE</span>

        <span className="about-page-time" aria-live="polite">
          <span className="about-live-dot" aria-hidden="true" />
          IST · {formattedTime}
        </span>
      </div>

      <div className="about-stage">
        <div className="about-grid">
          <InteractiveClothPhoto
            src={about.image}
            alt={about.imageAlt}
          />

          <div className="about-content">
            <p className="about-kicker">
              <span className="about-kicker-dot" aria-hidden="true" />
              <span>ABOUT ME</span>
            </p>

            <h1 id="about-page-heading" className="about-name-title">
              {identity.name}
            </h1>

            <p className="about-role-sub">
              {about.headerNote}
            </p>

            <div className="about-story">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="about-philosophy-line">
              {about.philosophy}
            </blockquote>

            <div className="about-ledger">
              {about.metrics.map((item) => (
                <div key={item.label} className="about-ledger-cell">
                  <span className={`about-ledger-val ${item.accent ? 'is-accent' : ''}`}>
                    {item.value}
                  </span>
                  <span className="about-ledger-label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <button
                type="button"
                className="about-cta-primary"
                onClick={() => onBackHome('#works')}
              >
                <span>EXPLORE PROJECTS</span>
                <span aria-hidden="true">↗</span>
              </button>

              <button
                type="button"
                className="about-cta-secondary"
                onClick={onOpenResume}
              >
                <span>VIEW RESUME</span>
              </button>

              <button
                type="button"
                className="about-cta-secondary"
                onClick={onOpenContact}
              >
                <span>GET IN TOUCH</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
