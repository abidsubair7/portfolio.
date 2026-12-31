import { useEffect, useState, type ReactNode } from 'react';
import { portfolioData, type WorkItem } from '../data/portfolioData';
import { ResumeDocumentPanel } from './ResumeDocumentPanel';

interface ModalShellProps {
  eyebrow: string;
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
}

function ModalShell({ eyebrow, onClose, wide = false, children }: ModalShellProps) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={eyebrow}
      onClick={onClose}
    >
      <div
        className={`modal-panel ${wide ? 'modal-panel-wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-top-bar">
          <span className="modal-eyebrow">{eyebrow}</span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3.25 3.25L10.75 10.75M10.75 3.25L3.25 10.75"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

interface CaseStudyModalProps {
  work: WorkItem;
  onClose: () => void;
}

export function CaseStudyModal({ work, onClose }: CaseStudyModalProps) {
  const githubHref = work.githubUrl;
  return (
    <ModalShell eyebrow={`CASE STUDY // ${work.year}`} onClose={onClose} wide>
      <img
        src={work.image}
        alt={work.imageAlt}
        style={{ width: '100%', aspectRatio: '16 / 9.5', objectFit: 'cover', marginBottom: '22px' }}
      />

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '16px',
          marginBottom: '16px',
        }}
      >
        <div>
          <h3 style={{ fontSize: '24px', fontWeight: 400, letterSpacing: '-0.02em' }}>
            {work.title}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.08em',
              color: 'rgba(255,255,255,0.48)',
              marginTop: '4px',
            }}
          >
            {work.client.toUpperCase()} — {work.year} — {work.category}
          </p>
        </div>

        <span
          style={{
            alignSelf: 'flex-start',
            padding: '5px 10px',
            border: '1px solid rgba(255,255,255,0.16)',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            color: 'rgba(255,255,255,0.8)',
          }}
        >
          {work.metrics}
        </span>
      </div>

      <p
        style={{
          fontSize: '13.5px',
          lineHeight: 1.65,
          color: 'rgba(255,255,255,0.72)',
          marginBottom: '20px',
        }}
      >
        {work.summary}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
        {work.deliverables.map((item) => (
          <span key={item} className="service-tag" style={{ fontSize: '10px', padding: '4px 10px' }}>
            {item.toUpperCase()}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        {work.liveUrl && (
          <a
            href={work.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="hero-cta-btn"
            style={{ marginTop: 0, gap: '8px' }}
          >
            <span>VISIT LIVE SITE</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        {githubHref && (
          <a
            href={githubHref}
            target="_blank"
            rel="noreferrer"
            className="hero-cta-btn"
            style={{
              marginTop: 0,
              gap: '9px',
              background: work.liveUrl ? 'rgba(255, 255, 255, 0.08)' : undefined,
              border: work.liveUrl ? '1px solid rgba(255, 255, 255, 0.2)' : undefined,
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>VIEW ON GITHUB</span>
          </a>
        )}
      </div>
    </ModalShell>
  );
}

interface ContactModalProps {
  initialTopic?: string;
  onClose: () => void;
}

export function ContactModal({ initialTopic = '', onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(initialTopic);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<'none' | 'api' | 'draft'>('none');
  const [copied, setCopied] = useState(false);

  const targetEmail = portfolioData.contact.email.toLowerCase();
  const web3formsKey =
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    portfolioData.contact.web3formsAccessKey.trim();

  const buildEmailParts = () => {
    const senderName = name.trim() || 'Visitor';
    const senderEmail = email.trim();
    const msgBody = message.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nProject Details:\n${msgBody}`,
    );
    return { subject, body };
  };

  const buildMailtoHref = () => {
    const { subject, body } = buildEmailParts();
    return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const buildGmailHref = () => {
    const { subject, body } = buildEmailParts();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(targetEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSending) return;

    setErrorMsg('');

    if (!web3formsKey) {
      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobile) {
        window.location.href = buildMailtoHref();
      } else {
        const win = window.open(buildGmailHref(), '_blank', 'noopener,noreferrer');
        if (!win) {
          window.location.href = buildMailtoHref();
        }
      }
      setSubmitted('draft');
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          subject: `Portfolio Inquiry from ${name.trim()}`,
          from_name: name.trim(),
          replyto: email.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setSubmitted('api');
        return;
      }

      setErrorMsg(
        typeof data.message === 'string' && data.message.trim()
          ? data.message.trim()
          : 'Could not send via API. Use Gmail or Mail App below.',
      );
    } catch {
      setErrorMsg('Unable to reach delivery server. Send directly via Gmail or Mail App below.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <ModalShell eyebrow="FREELANCE & PROJECT INQUIRY // CONTACT" onClose={onClose}>
      {submitted !== 'none' ? (
        <div className="contact-success-card">
          <span className="contact-status-pill">
            <span className="contact-status-dot" aria-hidden="true" />
            <span>
              {submitted === 'api' ? 'INQUIRY DELIVERED' : 'EMAIL DRAFT READY'}
            </span>
          </span>
          <h3 className="contact-modal-title">
            {submitted === 'api'
              ? 'Message sent cleanly.'
              : `Opened compose to ${targetEmail}`}
          </h3>
          <p className="contact-modal-sub">
            {submitted === 'api' ? (
              <>
                Thanks {name || 'there'} — your note has been delivered to{' '}
                <a href={`mailto:${targetEmail}`} className="contact-inline-link">
                  {targetEmail}
                </a>
                . I&apos;ll get back to you soon.
              </>
            ) : (
              <>
                Your Name, Email, and Project Details are pre-filled for{' '}
                <strong style={{ color: '#ffffff' }}>{targetEmail}</strong>. Just press Send in
                your mail window, or launch Gmail / your Mail app below:
              </>
            )}
          </p>
          <div className="contact-success-actions">
            {submitted === 'draft' && (
              <>
                <a
                  href={buildGmailHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-submit-btn"
                >
                  <span>Open Gmail ↗</span>
                </a>
                <a href={buildMailtoHref()} className="contact-secondary-btn">
                  Open Mail App ↗
                </a>
              </>
            )}
            <button
              type="button"
              className={submitted === 'draft' ? 'contact-secondary-btn' : 'contact-submit-btn'}
              onClick={onClose}
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="contact-modal-head">
            <span className="contact-status-pill">
              <span className="contact-status-dot" aria-hidden="true" />
              <span>IDUKKI, KERALA · AVAILABLE FOR FREELANCE &amp; ROLES</span>
            </span>
            <h3 className="contact-modal-title">Let&apos;s build something together.</h3>
            <p className="contact-modal-sub">
              Share your freelance project, web app idea, or engineering role below.
            </p>
          </div>

          <div className="contact-direct-bar">
            <a href={`mailto:${targetEmail}`} className="contact-direct-email">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect
                  x="1.75"
                  y="3.25"
                  width="12.5"
                  height="9.5"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.35"
                />
                <path
                  d="M2.25 4.25L8 8.5L13.75 4.25"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{targetEmail}</span>
            </a>

            <div className="contact-direct-actions">
              <a
                href={`tel:${portfolioData.contact.phone.replace(/\s+/g, '')}`}
                className="contact-chip-btn"
              >
                Call
              </a>
              <button
                type="button"
                className={`contact-chip-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied ✓' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="contact-field-row">
            <div className="field-group">
              <label htmlFor="contact-name" className="field-label">
                YOUR NAME
              </label>
              <input
                id="contact-name"
                type="text"
                required
                disabled={isSending}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="field-input"
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-email" className="field-label">
                EMAIL ADDRESS
              </label>
              <input
                id="contact-email"
                type="email"
                required
                disabled={isSending}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="field-input"
              />
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="contact-message" className="field-label">
              PROJECT DETAILS
            </label>
            <textarea
              id="contact-message"
              required
              disabled={isSending}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your freelance project, website, timeline, and goals..."
              className="field-textarea"
            />
          </div>

          {errorMsg && (
            <div role="alert" className="contact-alert is-error">
              <div>{errorMsg}</div>
              <div className="contact-success-actions">
                <a
                  href={buildGmailHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-inline-link"
                >
                  Open Gmail ↗
                </a>
                <a href={buildMailtoHref()} className="contact-inline-link">
                  Open Mail App ↗
                </a>
              </div>
            </div>
          )}

          <div className="contact-submit-row">
            <span className="contact-reply-note">
              Sends to {targetEmail} via Gmail / Mail app
            </span>
            <button
              type="submit"
              disabled={isSending}
              className="contact-submit-btn"
            >
              <span>{isSending ? 'Sending...' : 'Send Inquiry'}</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3.25 8H12.75M8.75 4L12.75 8L8.75 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

interface ResumeModalProps {
  onClose: () => void;
}

export function ResumeModal({ onClose }: ResumeModalProps) {
  return (
    <ModalShell eyebrow="RESUME // ABID SUBAIR" onClose={onClose} wide>
      <ResumeDocumentPanel defaultMode="pdf" />
    </ModalShell>
  );
}
