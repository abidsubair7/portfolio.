import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { DynamicIslandDotMatrix } from './DynamicIslandDotMatrix';
import { DynamicIslandGames, type IslandGameId } from './DynamicIslandGames';

interface TopNotchNavProps {
  activePage: 'home' | 'about';
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigateSection: (href: string) => void;
  onOpenContact: () => void;
  onOpenPlayground: () => void;
  onOpenResume: () => void;
  onReplayLoader: () => void;
  formattedTime: string;
}

type IslandTab = IslandGameId | 'info';

const navSections = [
  { label: 'HOME', href: '#top' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#works' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EDUCATION', href: '#education' },
  { label: 'RESUME', href: '#resume' },
  { label: 'CONTACT', href: '#contact' },
];

export function TopNotchNav({
  activePage,
  isOpen,
  onToggle,
  onClose,
  onNavigateSection,
  onOpenContact,
  onOpenPlayground,
  onOpenResume,
  onReplayLoader,
  formattedTime,
}: TopNotchNavProps) {
  const [isIslandExpanded, setIsIslandExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<IslandTab>('runner');
  const islandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen && !isIslandExpanded) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        setIsIslandExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isIslandExpanded, onClose]);

  useEffect(() => {
    if (!isIslandExpanded) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (islandRef.current && !islandRef.current.contains(event.target as Node)) {
        setIsIslandExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isIslandExpanded]);

  const handleNavigate = (href: string) => {
    onClose();
    setIsIslandExpanded(false);
    onNavigateSection(href);
  };

  return (
    <>
      <div
        className={`dynamic-island-dock ${isIslandExpanded ? 'has-expanded' : ''}`}
        ref={islandRef}
      >
        {/* Left Circle Sunrise / Menu Trigger */}
        <button
          type="button"
          className={`island-circle-btn ${isOpen ? 'is-active' : ''}`}
          onClick={() => {
            setIsIslandExpanded(false);
            onToggle();
          }}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isOpen ? (
            <span style={{ fontSize: '12px', lineHeight: 1 }}>✕</span>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 17H19" stroke="#F26B36" strokeWidth="1.9" strokeLinecap="round" />
              <path
                d="M8.5 17A3.5 3.5 0 0 1 15.5 17"
                stroke="#F26B36"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M12 5V10.5M9.5 8.5L12 11L14.5 8.5"
                stroke="#F26B36"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.8 11.2L8.2 12.6M17.2 11.2L15.8 12.6M4.8 14.5H6.6M17.4 14.5H19.2"
                stroke="#F26B36"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>

        {/* Right Dot-Matrix Dynamic Island Capsule */}
        <div className={`island-pill-shell ${isIslandExpanded ? 'is-expanded' : ''}`}>
          {!isIslandExpanded ? (
            <button
              type="button"
              className="island-pill-trigger"
              onClick={() => {
                onClose();
                setIsIslandExpanded(true);
              }}
              aria-expanded={false}
              aria-label="Open Dynamic Island games and status"
            >
              <DynamicIslandDotMatrix />
            </button>
          ) : (
            <div className="island-expanded-card" role="region" aria-label="Dynamic Island arcade and status">
              <div className="island-expanded-head">
                <div className="island-tab-bar" role="tablist" aria-label="Dynamic Island modes">
                  {(['runner', 'snake', 'pong', 'info'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className={`island-tab-btn ${activeTab === tab ? 'is-active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="island-collapse-btn"
                  onClick={() => setIsIslandExpanded(false)}
                  aria-label="Collapse Dynamic Island"
                >
                  ✕
                </button>
              </div>

              {activeTab === 'info' ? (
                <>
                  <div className="island-expanded-brand">
                    <div className="island-mini-matrix">
                      <DynamicIslandDotMatrix compact />
                    </div>
                    <div>
                      <div className="island-brand-name">{portfolioData.identity.name}</div>
                      <div className="island-brand-role">
                        <span className="island-live-dot" aria-hidden="true" />
                        PYTHON FULL-STACK · {formattedTime}
                      </div>
                    </div>
                  </div>

                  <div className="island-expanded-actions">
                    {navSections.map((item) => {
                      const isCurrent =
                        (activePage === 'about' && item.href === '#about') ||
                        (activePage === 'home' && item.href === '#top');
                      return (
                        <button
                          key={item.href}
                          type="button"
                          className={`island-action-chip ${isCurrent ? 'is-current' : ''}`}
                          onClick={() => handleNavigate(item.href)}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      className="island-action-chip island-action-cta"
                      onClick={() => {
                        setIsIslandExpanded(false);
                        onOpenContact();
                      }}
                    >
                      BOOK CALL
                    </button>
                  </div>
                </>
              ) : (
                <DynamicIslandGames key={activeTab} game={activeTab} />
              )}
            </div>
          )}
        </div>
      </div>

      {isOpen && (
        <div
          className="nav-drawer-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={onClose}
        >
          <div className="nav-drawer-inner" onClick={(e) => e.stopPropagation()}>
            <nav className="nav-drawer-links" aria-label="Main navigation">
              {navSections.map((item) => {
                const isCurrent =
                  (activePage === 'about' && item.href === '#about') ||
                  (activePage === 'home' && item.href === '#top');
                return (
                  <button
                    key={item.href}
                    type="button"
                    className={`nav-drawer-link ${isCurrent ? 'is-current' : ''}`}
                    onClick={() => handleNavigate(item.href)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="nav-drawer-meta">
              <p style={{ color: '#ffffff', marginBottom: '12px' }}>
                {portfolioData.identity.name} — {portfolioData.identity.roleTitle}
              </p>
              <p>LOCAL TIME: {formattedTime}</p>
              <p>DIRECT: {portfolioData.contact.email}</p>
              <p>{portfolioData.contact.address}</p>

              <div style={{ display: 'flex', gap: '14px', marginTop: '24px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="hero-cta-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                >
                  BOOK A CALL
                </button>
                <button
                  type="button"
                  className="utility-link"
                  style={{ alignSelf: 'center', fontSize: '11px' }}
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                >
                  VIEW RESUME
                </button>
                <button
                  type="button"
                  className="utility-link"
                  style={{ alignSelf: 'center', fontSize: '11px' }}
                  onClick={() => {
                    onClose();
                    onOpenPlayground();
                  }}
                >
                  OPEN PLAYGROUND
                </button>
                <button
                  type="button"
                  className="utility-link"
                  style={{ alignSelf: 'center', fontSize: '11px' }}
                  onClick={() => {
                    onClose();
                    onReplayLoader();
                  }}
                >
                  REPLAY LOADER
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
