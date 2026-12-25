import { portfolioData } from '../data/portfolioData';

export function StatsSection() {
  return (
    <section className="stats-section container" aria-label="Experience metrics">
      <div className="stats-grid">
        {portfolioData.stats.map((stat) => (
          <div key={stat.badge} className="stat-card">
            <span className="stat-pill">{stat.badge}</span>
            <div className="stat-number">{stat.value}</div>
            <p className="stat-caption">{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="partner-statement-wrap">
        <p className="partner-statement">{portfolioData.partnerStatement}</p>
      </div>
    </section>
  );
}
