import { portfolioData } from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenModal: () => void;
}

export function ResumeSection({ onOpenModal }: ResumeSectionProps) {
  const { identity } = portfolioData;

  return (
    <section id="resume" className="resume-section" aria-labelledby="resume-heading">
      <div className="container">
        <article className="resume-card">
          <div>
            <p className="resume-card-eyebrow">05 / CURRICULUM VITAE</p>
            <h2 id="resume-heading" className="resume-card-title">
              Abid Subair — Resume
            </h2>
            <p className="resume-card-sub">
              {identity.roleTitle} · Kozhikode, Kerala · 2026
            </p>
            <p className="resume-card-desc">
              Complete one-page CV detailing Python, Django, Django REST Framework &amp; FastAPI
              projects, MySQL schemas, REST/OAuth2 integrations, academic degree, and AI
              certifications.
            </p>
          </div>

          <div className="resume-card-footer">
            <div className="resume-card-metrics">
              <div className="education-foot-item">
                <span className="education-foot-label">FORMAT</span>
                <span className="education-foot-val is-accent">One-Page PDF</span>
              </div>

              <div className="education-foot-item">
                <span className="education-foot-label">UPDATED</span>
                <span className="education-foot-val">2026 · 87 KB</span>
              </div>
            </div>

            <div className="resume-card-actions">
              <button type="button" className="resume-btn-primary" onClick={onOpenModal}>
                View Resume
              </button>

              <a
                href={identity.resumeUrl}
                download={identity.resumeFileName}
                className="resume-btn-secondary"
              >
                Download ↓
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
