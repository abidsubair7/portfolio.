import { portfolioData } from '../data/portfolioData';
import { InteractiveClothPhoto } from './InteractiveClothPhoto';

interface AboutSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export function AboutSection({ onOpenContact, onOpenResume }: AboutSectionProps) {
  const { about } = portfolioData;

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-header">
          <div>
            <span className="stat-pill">{about.eyebrow}</span>
            <h2 id="about-heading" className="about-heading">
              {about.pageTitle}
            </h2>
          </div>

          <p className="about-header-note">{about.headerNote}</p>
        </div>

        <div className="about-grid">
          <InteractiveClothPhoto
            src={about.image}
            alt={about.imageAlt}
          />

          <div className="about-content">
            <p className="about-lead">{about.lead}</p>

            <div className="about-story">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="about-philosophy">
              <span className="about-philosophy-label">PHILOSOPHY</span>
              <p>{about.philosophy}</p>
            </blockquote>

            <div className="about-highlights">
              {about.highlights.map((item) => (
                <div key={item.label} className="education-foot-item">
                  <span className="education-foot-label">{item.label}</span>
                  <span className={`education-foot-val ${item.accent ? 'is-accent' : ''}`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="about-actions">
              <button type="button" className="resume-btn-primary" onClick={onOpenResume}>
                View Resume
              </button>
              <button type="button" className="resume-btn-secondary" onClick={onOpenContact}>
                Get in touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
