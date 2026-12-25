import { useEffect, useRef } from 'react';

interface HeroEyesButtonProps {
  onClick: () => void;
  label?: string;
  hoverLabel?: string;
}

export function HeroEyesButton({
  onClick,
  label = 'Get in touch',
  hoverLabel = "Let's talk ↗",
}: HeroEyesButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const leftEyeRef = useRef<HTMLSpanElement>(null);
  const rightEyeRef = useRef<HTMLSpanElement>(null);
  const leftPupilRef = useRef<HTMLSpanElement>(null);
  const rightPupilRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateEye = (
      eyeEl: HTMLSpanElement | null,
      pupilEl: HTMLSpanElement | null,
    ) => {
      if (!eyeEl || !pupilEl) return;
      const rect = eyeEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = pointerX - centerX;
      const dy = pointerY - centerY;
      const dist = Math.hypot(dx, dy);

      if (dist < 0.5) {
        pupilEl.style.transform = 'translate3d(0px, 0px, 0)';
        return;
      }

      const maxOffset = Math.max(4, rect.width * 0.24);
      const angle = Math.atan2(dy, dx);
      const travel = Math.min(maxOffset, dist * 0.085);
      const tx = (Math.cos(angle) * travel).toFixed(2);
      const ty = (Math.sin(angle) * travel).toFixed(2);
      pupilEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    };

    const updateMagnet = () => {
      const btn = buttonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const localX = pointerX - rect.left;
      const localY = pointerY - rect.top;
      btn.style.setProperty('--mx', `${localX.toFixed(1)}px`);
      btn.style.setProperty('--my', `${localY.toFixed(1)}px`);

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = pointerX - centerX;
      const dy = pointerY - centerY;
      const nearX = Math.abs(dx) <= rect.width / 2 + 24;
      const nearY = Math.abs(dy) <= rect.height / 2 + 24;

      if (nearX && nearY) {
        const magX = Math.max(-5, Math.min(5, dx * 0.06));
        const magY = Math.max(-3.5, Math.min(3.5, dy * 0.09));
        btn.style.setProperty('--mag-x', `${magX.toFixed(2)}px`);
        btn.style.setProperty('--mag-y', `${magY.toFixed(2)}px`);
      } else {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      }
    };

    const updateAll = () => {
      rafId = 0;
      updateEye(leftEyeRef.current, leftPupilRef.current);
      updateEye(rightEyeRef.current, rightPupilRef.current);
      updateMagnet();
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateAll);
      }
    };

    const resetMagnet = () => {
      const btn = buttonRef.current;
      if (!btn) return;
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', resetMagnet);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', resetMagnet);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      className="hero-eyes-cta"
      onClick={onClick}
      aria-label={label}
    >
      <span className="hero-eyes-dot" aria-hidden="true" />

      <span className="hero-eyes-text">
        <span className="hero-eyes-label">{label}</span>
        <span className="hero-eyes-label is-hover" aria-hidden="true">
          {hoverLabel}
        </span>
      </span>

      <span className="hero-eyes-pair" aria-hidden="true">
        <span ref={leftEyeRef} className="hero-eye">
          <span ref={leftPupilRef} className="hero-eye-pupil" />
        </span>
        <span ref={rightEyeRef} className="hero-eye">
          <span ref={rightPupilRef} className="hero-eye-pupil" />
        </span>
      </span>
    </button>
  );
}

