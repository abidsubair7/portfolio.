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
            ✕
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
  const githubHref =
    work.githubUrl ??
    portfolioData.footerLinks.followMe.find((item) => item.label === 'GITHUB')?.href ??
    'https://github.com';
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

      <a
        href={githubHref}
        target="_blank"
        rel="noreferrer"
        className="hero-cta-btn"
        style={{ marginTop: 0, gap: '9px' }}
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
    </ModalShell>
  );
}

interface PlaygroundModalProps {
  onClose: () => void;
}

export function PlaygroundModal({ onClose }: PlaygroundModalProps) {
  const [gridDensity, setGridDensity] = useState<'tight' | 'editorial'>('editorial');
  const [glowHue, setGlowHue] = useState<'violet' | 'cobalt' | 'emerald'>('violet');

  const glowColors = {
    violet: 'rgba(140, 108, 240, 0.35)',
    cobalt: 'rgba(20, 54, 255, 0.38)',
    emerald: 'rgba(16, 185, 129, 0.32)',
  };

  return (
    <ModalShell eyebrow="EXPERIMENTAL PLAYGROUND // UI LAB" onClose={onClose}>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10.5px',
          lineHeight: 1.6,
          color: 'rgba(255,255,255,0.68)',
          marginBottom: '20px',
        }}
      >
        LIVE INTERACTION STUDIES &amp; DESIGN TOKENS POWERING THIS PORTFOLIO ARCHITECTURE.
      </p>

      <div
        style={{
          padding: gridDensity === 'tight' ? '18px' : '28px',
          border: '1px solid rgba(255,255,255,0.14)',
          background: `radial-gradient(ellipse at 78% 0%, ${glowColors[glowHue]}, transparent 64%), #050507`,
          marginBottom: '20px',
          transition: 'padding 0.25s ease',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)',
            fontSize: '9.5px',
            color: 'rgba(255,255,255,0.58)',
            marginBottom: '16px',
          }}
        >
          <span>SPECIMEN // 01</span>
          <span>TOKEN: {glowHue.toUpperCase()}</span>
        </div>
        <div style={{ fontSize: '28px', letterSpacing: '-0.04em', marginBottom: '8px' }}>
          Minimal Brutalist Surface
        </div>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 }}>
          Zero-clutter #000000 canvas paired with 1px hairline structure, tabular monospace rhythm,
          and directional top-edge sheen.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          {(['violet', 'cobalt', 'emerald'] as const).map((hue) => (
            <button
              key={hue}
              type="button"
              onClick={() => setGlowHue(hue)}
              style={{
                padding: '7px 12px',
                border:
                  glowHue === hue
                    ? '1px solid #ffffff'
                    : '1px solid rgba(255,255,255,0.15)',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                textTransform: 'uppercase',
              }}
            >
              {hue}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setGridDensity((d) => (d === 'editorial' ? 'tight' : 'editorial'))}
          style={{
            padding: '7px 12px',
            border: '1px solid rgba(255,255,255,0.2)',
            fontFamily: 'var(--font-mono)',
            fontSize: '10px',
            textTransform: 'uppercase',
          }}
        >
          DENSITY: {gridDensity}
        </button>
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
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const targetEmail = portfolioData.contact.email.toLowerCase();
  const web3formsKey =
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    portfolioData.contact.web3formsAccessKey.trim();

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
    );
    return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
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

    setIsSending(true);
    setErrorMsg('');
    setNeedsActivation(false);

    try {
      if (web3formsKey) {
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
          setSubmitted(true);
          return;
        }

        setErrorMsg(
          typeof data.message === 'string' && data.message.trim()
            ? data.message.trim()
            : 'Could not send directly right now.',
        );
        return;
      }

      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess =
        response.ok && (data.success === true || data.success === 'true');

      if (isSuccess) {
        setSubmitted(true);
        return;
      }

      const serverMsg =
        typeof data.message === 'string' && data.message.trim()
          ? data.message.trim()
          : 'Could not send directly right now.';

      if (/activation/i.test(serverMsg)) {
        setNeedsActivation(true);
        setErrorMsg(
          `One-time activation needed: open ${targetEmail} (check Inbox, Promotions, or Spam) and click the "Activate Form" link from FormSubmit. Once clicked, this form delivers directly to your inbox.`,
        );
      } else {
        setErrorMsg(serverMsg);
      }
    } catch {
      setErrorMsg(
        'Unable to reach the mail delivery service. You can send directly via your email app below.',
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <ModalShell eyebrow="BOOK A CALL / CONTACT" onClose={onClose}>
      {submitted ? (
        <div style={{ padding: '18px 0' }}>
          <h3 style={{ fontSize: '22px', fontWeight: 400, marginBottom: '10px' }}>
            Message sent.
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.66)', lineHeight: 1.6 }}>
            Thanks {name || 'there'} — your inquiry has been delivered to{' '}
            <a
              href={`mailto:${targetEmail}`}
              style={{ textDecoration: 'underline', color: '#ffffff' }}
            >
              {portfolioData.contact.email}
            </a>
            . I&apos;ll get back to you soon.
          </p>
          <button type="button" className="hero-cta-btn" onClick={onClose}>
            BACK TO PORTFOLIO
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 14px',
              border: '1px solid rgba(255,255,255,0.12)',
              marginBottom: '20px',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10.5px' }}>
              {portfolioData.contact.email}
            </span>
            <button
              type="button"
              className="utility-link"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px' }}
              onClick={handleCopyEmail}
            >
              {copied ? 'COPIED ✓' : 'COPY EMAIL'}
            </button>
          </div>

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
              placeholder="Tell me about your product, timeline, and goals..."
              className="field-textarea"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              style={{
                padding: '11px 13px',
                border: needsActivation
                  ? '1px solid rgba(107, 133, 255, 0.38)'
                  : '1px solid rgba(248, 113, 113, 0.35)',
                background: needsActivation
                  ? 'rgba(20, 54, 255, 0.1)'
                  : 'rgba(248, 113, 113, 0.08)',
                marginBottom: '14px',
                fontSize: '12px',
                lineHeight: 1.55,
                color: needsActivation ? '#c7d2fe' : '#fca5a5',
              }}
            >
              <div>{errorMsg}</div>
              <a
                href={buildMailtoHref()}
                className="utility-link"
                style={{
                  marginTop: '8px',
                  display: 'inline-block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: '#ffffff',
                }}
              >
                OPEN IN EMAIL APP ↗
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="hero-cta-btn"
            style={{
              marginTop: '6px',
              opacity: isSending ? 0.7 : 1,
              cursor: isSending ? 'wait' : 'pointer',
            }}
          >
            {isSending ? 'SENDING...' : 'SEND INQUIRY →'}
          </button>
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
