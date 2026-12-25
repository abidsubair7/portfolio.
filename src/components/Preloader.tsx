import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

const DIGIT_STRIP = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
const HUNDREDS_STRIP = ['0', '1'];

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [reducedMotion] = useState(getPrefersReducedMotion);
  const [progress, setProgress] = useState(() => (reducedMotion ? 100 : 0));
  const [phase, setPhase] = useState<'loading' | 'morph' | 'exit'>(() =>
    reducedMotion ? 'morph' : 'loading',
  );
  const completedRef = useRef(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (reducedMotion) {
      const exitTimer = window.setTimeout(() => setPhase('exit'), 350);
      const doneTimer = window.setTimeout(() => {
        document.body.style.overflow = previousOverflow;
        onComplete();
      }, 750);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    // Warm up hero portrait so first reveal is crisp
    const preloadImg = new Image();
    preloadImg.src = portfolioData.identity.heroImage;

    const durationMs = 1750;
    const startTime = performance.now();
    let rafId = 0;
    let morphTimer = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out curve so final digits visibly decelerate before 100
      const eased = 1 - Math.pow(1 - t, 2.15);
      const current = eased * 100;

      setProgress(current);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!completedRef.current) {
        completedRef.current = true;
        setProgress(100);
        morphTimer = window.setTimeout(() => setPhase('morph'), 90);
        exitTimer = window.setTimeout(() => setPhase('exit'), 760);
        doneTimer = window.setTimeout(() => {
          document.body.style.overflow = previousOverflow;
          onComplete();
        }, 1360);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(rafId);
      window.clearTimeout(morphTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, reducedMotion]);

  const clamped = Math.max(0, Math.min(100, progress));
  const isComplete = clamped >= 100;

  // Odometer offsets for 3 slots: 000 -> 100
  const hundredsIndex = isComplete ? 1 : 0;
  const tensIndex = isComplete ? 10 : Math.floor(clamped / 10);
  const onesOffset = isComplete ? 10 : clamped % 10;

  return (
    <div
      className={`preloader-overlay ${phase === 'exit' ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${Math.round(clamped)} percent`}
    >
      {/* Center Horizontal Bar -> L Mark */}
      <div className={`preloader-center-stage ${phase !== 'loading' ? 'is-morphed' : ''}`}>
        {phase === 'loading' ? (
          <div className="preloader-bar-track" aria-hidden="true">
            <div
              className="preloader-bar-fill"
              style={{ transform: `scaleX(${clamped / 100})` }}
            />
          </div>
        ) : (
          <div className="preloader-mark-morph" aria-hidden="true">
            <span className="preloader-block-stem" />
            <span className="preloader-block-foot" />
          </div>
        )}
      </div>

      {/* Bottom-Left 3-Slot Odometer Counter */}
      <div className="preloader-counter" aria-hidden="true">
        <span className="odometer-slot">
          <span
            className="odometer-strip odometer-strip-smooth"
            style={{ transform: `translate3d(0, -${hundredsIndex}em, 0)` }}
          >
            {HUNDREDS_STRIP.map((digit, index) => (
              <span key={index} className="odometer-digit">
                {digit}
              </span>
            ))}
          </span>
        </span>

        <span className="odometer-slot">
          <span
            className="odometer-strip odometer-strip-smooth"
            style={{ transform: `translate3d(0, -${tensIndex}em, 0)` }}
          >
            {DIGIT_STRIP.map((digit, index) => (
              <span key={index} className="odometer-digit">
                {digit}
              </span>
            ))}
          </span>
        </span>

        <span className="odometer-slot">
          <span
            className="odometer-strip"
            style={{ transform: `translate3d(0, -${onesOffset}em, 0)` }}
          >
            {DIGIT_STRIP.map((digit, index) => (
              <span key={index} className="odometer-digit">
                {digit}
              </span>
            ))}
          </span>
        </span>
      </div>
    </div>
  );
}
