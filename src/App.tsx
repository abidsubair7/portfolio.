import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { EducationSection } from './components/EducationSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import {
  CaseStudyModal,
  ContactModal,
  PlaygroundModal,
  ResumeModal,
} from './components/PortfolioModals';
import { Preloader } from './components/Preloader';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { StatsSection } from './components/StatsSection';
import { TechMarqueeSection } from './components/TechMarqueeSection';
import { TopNotchNav } from './components/TopNotchNav';
import { WorksAndServicesSection } from './components/WorksAndServicesSection';
import { portfolioData, type WorkItem } from './data/portfolioData';

function formatLiveTime(timezone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString('en-US');
  }
}

function getInitialPage(): 'home' | 'about' {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash === '#/about' || hash === '#about' || path === '/about') {
    return 'about';
  }
  return 'home';
}

export function App() {
  const [loaderKey, setLoaderKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [activePage, setActivePage] = useState<'home' | 'about'>(getInitialPage);
  const [formattedTime, setFormattedTime] = useState(() =>
    formatLiveTime(portfolioData.identity.timezone),
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [isPlaygroundOpen, setIsPlaygroundOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [contactState, setContactState] = useState<{
    open: boolean;
    topic?: string;
  }>({ open: false });

  useEffect(() => {
    const syncFromUrl = () => {
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFormattedTime(formatLiveTime(portfolioData.identity.timezone));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main > section, main > footer, .about-cloth-wrap, .about-content, .about-pillars-section, .education-card, .resume-card, .tech-category-block, .stat-card',
      ),
    );

    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const pending: HTMLElement[] = [];
    for (const el of targets) {
      el.classList.remove('reveal-pending', 'is-revealed');
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('reveal-pending');
        pending.push(el);
      }
    }

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    );

    for (const el of pending) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [activePage, isLoading]);

  const openContact = (topic = '') => {
    setContactState({ open: true, topic });
  };

  const scrollToTarget = useCallback((href: string) => {
    if (!href || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateSection = useCallback(
    (href: string) => {
      if (href === '#about') {
        setActivePage('about');
        if (window.location.hash !== '#/about') {
          window.history.pushState(null, '', '#/about');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const wasAbout = activePage === 'about';
      setActivePage('home');
      const nextUrl =
        href && href !== '#top' ? href : window.location.pathname || '/';
      window.history.pushState(null, '', nextUrl);

      if (wasAbout) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => scrollToTarget(href), 24);
        });
      } else {
        scrollToTarget(href);
      }
    },
    [activePage, scrollToTarget],
  );

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleReplayLoader = () => {
    setLoaderKey((prev) => prev + 1);
    setIsLoading(true);
  };

  return (
    <div className="page-shell">
      {isLoading && <Preloader key={loaderKey} onComplete={handleLoaderComplete} />}

      <TopNotchNav
        activePage={activePage}
        isOpen={isMenuOpen}
        onToggle={() => setIsMenuOpen((prev) => !prev)}
        onClose={() => setIsMenuOpen(false)}
        onNavigateSection={handleNavigateSection}
        onOpenContact={() => openContact()}
        onOpenPlayground={() => setIsPlaygroundOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onReplayLoader={handleReplayLoader}
        formattedTime={formattedTime}
      />

      <main>
        {activePage === 'about' ? (
          <AboutPage
            formattedTime={formattedTime}
            onBackHome={(sectionHash = '#top') => handleNavigateSection(sectionHash)}
            onOpenContact={() => openContact()}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        ) : (
          <>
            <HeroSection
              key={loaderKey}
              isHeroActive={!isLoading}
              formattedTime={formattedTime}
              onOpenAbout={() => handleNavigateSection('#about')}
              onOpenContact={() => openContact()}
            />

            <TechMarqueeSection />

            <StatsSection />

            <WorksAndServicesSection onSelectWork={(work) => setSelectedWork(work)} />

            <SkillsSection />

            <EducationSection />

            <ResumeSection onOpenModal={() => setIsResumeOpen(true)} />
          </>
        )}
      </main>

      {activePage !== 'about' && (
        <FooterSection
          onNavigateSection={handleNavigateSection}
          onOpenContact={() => openContact()}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      )}

      {selectedWork && (
        <CaseStudyModal
          work={selectedWork}
          onClose={() => setSelectedWork(null)}
        />
      )}

      {isPlaygroundOpen && <PlaygroundModal onClose={() => setIsPlaygroundOpen(false)} />}

      {isResumeOpen && <ResumeModal onClose={() => setIsResumeOpen(false)} />}

      {contactState.open && (
        <ContactModal
          initialTopic={contactState.topic}
          onClose={() => setContactState({ open: false })}
        />
      )}

      <PortfolioChatbot
        onOpenAbout={() => handleNavigateSection('#about')}
        onOpenContact={() => openContact()}
        onOpenEducation={() => handleNavigateSection('#education')}
        onOpenPlayground={() => setIsPlaygroundOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenSkills={() => handleNavigateSection('#skills')}
        onOpenWorks={() => handleNavigateSection('#works')}
      />
    </div>
  );
}

export default App;
