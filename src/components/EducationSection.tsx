import { portfolioData } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="education-section" aria-labelledby="education-heading">
      <div className="container">
        <div className="education-header">
          <div>
            <span className="stat-pill">04 / ACADEMICS &amp; CREDENTIALS</span>
            <h2 id="education-heading" className="education-heading">
              EDUCATION
            </h2>
          </div>

          <p className="education-header-note">
            FOUNDATIONS, FULL-STACK TRAINING &amp; VERIFIED AI CREDENTIALS
          </p>
        </div>

        <div className="education-grid">
          {portfolioData.educationCredentials.map((card) => (
            <article key={card.id} className="education-card">
              <div>
                <p className="education-card-eyebrow">{card.eyebrow}</p>
                <h3 className="education-card-title">{card.title}</h3>
                <p className="education-card-sub">{card.subtitle}</p>
                <p className="education-card-desc">{card.description}</p>
              </div>

              <div className="education-card-footer">
                {card.metrics ? (
                  card.metrics.map((metric) => (
                    <div key={metric.label} className="education-foot-item">
                      <span className="education-foot-label">{metric.label}</span>
                      <span
                        className={`education-foot-val ${metric.accent ? 'is-accent' : ''}`}
                      >
                        {metric.value}
                      </span>
                    </div>
                  ))
                ) : (
                  <>
                    {card.focusNote && (
                      <span className="education-foot-accent">{card.focusNote}</span>
                    )}
                    {card.locationTag && (
                      <span className="education-foot-tag">{card.locationTag}</span>
                    )}
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
