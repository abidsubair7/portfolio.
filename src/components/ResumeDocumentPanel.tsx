import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

interface ResumeDocumentPanelProps {
  defaultMode?: 'pdf' | 'summary';
}

export function ResumeDocumentPanel({ defaultMode = 'pdf' }: ResumeDocumentPanelProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>(defaultMode);
  const { identity, contact, techStack, educationCredentials, resumeProjects } = portfolioData;

  return (
    <div>
      <div className="resume-modal-toolbar">
        <div className="resume-mode-tabs" role="tablist" aria-label="Resume view mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'pdf'}
            className={`resume-mode-tab ${viewMode === 'pdf' ? 'is-active' : ''}`}
            onClick={() => setViewMode('pdf')}
          >
            PDF DOCUMENT
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'summary'}
            className={`resume-mode-tab ${viewMode === 'summary' ? 'is-active' : ''}`}
            onClick={() => setViewMode('summary')}
          >
            SUMMARY VIEW
          </button>
        </div>

        <div className="resume-modal-actions">
          <a
            href={identity.resumeUrl}
            download={identity.resumeFileName}
            className="hero-cta-btn resume-action-btn"
          >
            DOWNLOAD ↓
          </a>
        </div>
      </div>

      {viewMode === 'pdf' ? (
        <div className="resume-pdf-wrap">
          <iframe
            src={`${identity.resumeUrl}#view=FitH`}
            title="Abid Subair Resume PDF"
            className="resume-pdf-frame"
          />
          <div className="resume-pdf-fallback">
            <span>IF EMBEDDED PDF DOES NOT SCROLL ON MOBILE, USE SUMMARY VIEW OR SAVE COPY.</span>
            <a
              href={identity.resumeUrl}
              download={identity.resumeFileName}
              className="utility-link"
            >
              SAVE COPY ↓
            </a>
          </div>
        </div>
      ) : (
        <div className="resume-summary-sheet">
          <div className="resume-summary-head">
            <div>
              <h3 className="resume-summary-name">{identity.name}</h3>
              <p className="resume-summary-role">{identity.roleTitle.toUpperCase()}</p>
            </div>
            <div className="resume-summary-contact">
              <span>{contact.phone}</span>
              <span>{contact.email}</span>
              <span>{contact.address}</span>
            </div>
          </div>

          <div className="resume-summary-section">
            <h4 className="resume-summary-label">PROFESSIONAL SUMMARY</h4>
            {identity.bioParagraphs.map((paragraph, idx) => (
              <p key={idx} className="resume-summary-copy">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="resume-summary-section">
            <h4 className="resume-summary-label">TECHNICAL SKILLS</h4>
            <div className="resume-summary-grid">
              {techStack.map((group) => (
                <div key={group.category} className="resume-summary-group">
                  <span className="resume-summary-sub">{group.category}</span>
                  <p className="resume-summary-copy">
                    {group.items.map((item) => item.name).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-summary-section">
            <h4 className="resume-summary-label">PROJECTS</h4>
            <div className="resume-summary-list">
              {resumeProjects.map((project) => (
                <div key={project.name} className="resume-summary-item">
                  <div className="resume-summary-row">
                    <strong>{project.name}</strong>
                    <span>{project.year}</span>
                  </div>
                  <span className="resume-summary-stack">{project.stack}</span>
                  <p className="resume-summary-copy">{project.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-summary-section">
            <h4 className="resume-summary-label">EXPERIENCE, EDUCATION &amp; CERTIFICATIONS</h4>
            <div className="resume-summary-list">
              {educationCredentials.map((item) => (
                <div key={item.id} className="resume-summary-item">
                  <div className="resume-summary-row">
                    <strong>{item.title}</strong>
                    <span>{item.eyebrow}</span>
                  </div>
                  <span className="resume-summary-stack">{item.subtitle}</span>
                  <p className="resume-summary-copy">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
