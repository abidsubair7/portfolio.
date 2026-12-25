import { portfolioData } from '../data/portfolioData';
import { SkillIcon } from './SkillIcons';

export function SkillsSection() {
  return (
    <section id="skills" className="tech-stack-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="tech-stack-grid">
          <div className="tech-stack-left">
            <span className="stat-pill">03 / EXPERTISE</span>
            <h2 id="skills-heading" className="tech-stack-title">
              TECH STACK
            </h2>
            <p className="tech-stack-lead">
              A CURATED INDEX OF LANGUAGES, FRAMEWORKS, AND API INTEGRATIONS USED TO BUILD
              DATABASE-DRIVEN PYTHON WEB APPLICATIONS AND PRACTICAL AI PLATFORMS.
            </p>
          </div>

          <div className="tech-stack-right">
            <div className="tech-stack-categories">
              {portfolioData.techStack.map((group, index) => (
                <div key={group.category} className="tech-category-block">
                  <div className="tech-category-head">
                    <span className="tech-category-num">0{index + 1}</span>
                    <h3 className="tech-category-label">{group.category}</h3>
                  </div>

                  <div className="tech-chip-list">
                    {group.items.map((item) => (
                      <span key={item.name} className="tech-chip">
                        <SkillIcon name={item.name} />
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
