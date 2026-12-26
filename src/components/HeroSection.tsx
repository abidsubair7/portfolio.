import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { HeroHello } from './HeroHello';
import { HeroMatrixButton } from './HeroMatrixButton';
import { HeroWordmark } from './HeroWordmark';

interface HeroSectionProps {
  isHeroActive: boolean;
  formattedTime: string;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  isHeroActive,
  formattedTime,
  onOpenAbout,
  onOpenContact,
}: HeroSectionProps) {
  const { identity, about } = portfolioData;
  const [isHoverOpen, setIsHoverOpen] = useState(false);
  const [isTouchOpen, setIsTouchOpen] = useState(false);

  const anchorRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pointerTypeRef = useRef<string>('mouse');

  const isPreviewOpen = isHoverOpen || isTouchOpen;
  const useCustomWordmark = identity.name.trim().toUpperCase() === 'ABID SUBAIR';

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!isPreviewOpen) return;

    const handleOutsidePointer = (event: PointerEvent) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target as Node)) {
        setIsHoverOpen(false);
        setIsTouchOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsHoverOpen(false);
        setIsTouchOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPreviewOpen]);

  const handleAboutClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    const isTouchTap = event.detail !== 0 && pointerTypeRef.current !== 'mouse';
    if (isTouchTap && !isTouchOpen) {
      setIsTouchOpen(true);
      return;
    }
    clearCloseTimer();
    setIsHoverOpen(false);
    setIsTouchOpen(false);
    onOpenAbout();
  };

  const handleOpenPreview = () => {
    clearCloseTimer();
    setIsHoverOpen(false);
    setIsTouchOpen(false);
    onOpenAbout();
  };

  return (
    <header id="top" className="hero-section container">
      {useCustomWordmark ? (
        <h1 className="hero-wordmark-wrap">
          <span className="sr-only">{identity.name}</span>
          <HeroWordmark />
        </h1>
      ) : (
        <h1 className="hero-display-name">{identity.name}</h1>
      )}

      <div className="hero-role-header">
        <span className="hero-role-title">{identity.roleTitle.toUpperCase()}</span>
        <span className="hero-role-meta">DJANGO · FASTAPI · MYSQL · REACT</span>
      </div>

      <div className="utility-bar">
        <div className="utility-left">
          <div
            ref={anchorRef}
            className="about-preview-anchor"
            onMouseEnter={() => {
              if (pointerTypeRef.current === 'touch') return;
              clearCloseTimer();
              setIsHoverOpen(true);
            }}
            onMouseLeave={() => {
              clearCloseTimer();
              closeTimerRef.current = window.setTimeout(() => {
                setIsHoverOpen(false);
              }, 110);
            }}
            onFocusCapture={() => {
              if (pointerTypeRef.current === 'touch') return;
              clearCloseTimer();
              setIsHoverOpen(true);
            }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                clearCloseTimer();
                setIsHoverOpen(false);
              }
            }}
          >
            <a
              href="#/about"
              className={`utility-link about-utility-trigger ${isPreviewOpen ? 'is-preview-active' : ''}`}
              aria-expanded={isPreviewOpen}
              aria-label="Open About Abid Subair page"
              onPointerDown={(event) => {
                pointerTypeRef.current = event.pointerType;
              }}
              onClick={handleAboutClick}
            >
              <span className="about-link-text">ABOUT</span>
              <svg
                className="about-link-arrow"
                width="13"
                height="13"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.25 10.75L10.75 3.25M4.5 3.25H10.75V9.5"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <div
              className={`about-preview-card ${isPreviewOpen ? 'is-open' : ''}`}
              aria-hidden={!isPreviewOpen}
            >
              <button
                type="button"
                tabIndex={isPreviewOpen ? 0 : -1}
                className="about-preview-hitarea"
                onClick={handleOpenPreview}
                aria-label="Open About Abid Subair page"
              >
                <img
                  src={about.image}
                  alt={about.imageAlt}
                  className="about-preview-img"
                />
                <div className="about-preview-scrim">
                  <span className="about-preview-cta">
                    <span className="about-preview-star" aria-hidden="true">
                      ✦
                    </span>
                    <span>EXPLORE BIOGRAPHY</span>
                  </span>
                  <span className="about-preview-route">abidsubair / about ↗</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="utility-right" aria-live="polite">
          {identity.timeLabel} {formattedTime}
        </div>
      </div>

      <div className="hero-grid">
        <div className="hero-bio-col">
          <HeroHello isActive={isHeroActive} />

          <div className="hero-bio-copy">
            {identity.bioParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <HeroMatrixButton onClick={onOpenContact} label="Let's contact" />
        </div>

        <div className="hero-portrait-stage">
          <div className="hero-portrait-frame">
            <img
              src={identity.heroImage}
              alt={identity.heroImageAlt}
              className="hero-portrait-img"
            />
          </div>
          <span className="hero-portrait-signature" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
