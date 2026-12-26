import { useCallback, useEffect, useRef, useState } from 'react';
import { portfolioData, type WorkItem } from '../data/portfolioData';

interface WorksAndServicesSectionProps {
  onSelectWork: (work: WorkItem) => void;
}

export function WorksAndServicesSection({ onSelectWork }: WorksAndServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const lastWheelAtRef = useRef(0);

  const { curatedWorks } = portfolioData;
  const total = curatedWorks.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Automatic smooth slide
  useEffect(() => {
    if (isPaused || isDragging || total <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      goNext();
    }, 2000);

    return () => window.clearInterval(timer);
  }, [goNext, isPaused, isDragging, total]);

  const getRelativeSlot = (index: number): 'center' | 'left' | 'right' | 'back' => {
    const diff = (index - activeIndex + total) % total;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === total - 1) return 'left';
    return 'back';
  };

  const handleCardClick = (
    work: WorkItem,
    slot: 'center' | 'left' | 'right' | 'back',
    index: number,
  ) => {
    if (didDragRef.current) return;
    if (slot === 'center') {
      onSelectWork(work);
      return;
    }
    setActiveIndex(index);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    if (Math.abs(delta) > 8) {
      didDragRef.current = true;
    }
    // Clamp live drag feedback for smooth rubberband feel
    const clampedDelta = Math.max(-180, Math.min(180, delta));
    setDragOffset(clampedDelta);
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = event.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (Math.abs(delta) >= 42) {
      if (delta > 0) {
        goPrev();
      } else {
        goNext();
      }
    }

    window.setTimeout(() => {
      didDragRef.current = false;
    }, 60);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) < 24 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const now = performance.now();
    if (now - lastWheelAtRef.current < 420) return;
    lastWheelAtRef.current = now;
    if (event.deltaX > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <section id="works" className="works-section container">
      <h2 className="section-heading">SELECTED WORK</h2>

      {/* Pure Black 3D Auto-Sliding & Swipeable Project Showcase */}
      <div
        className={`project-stage ${isDragging ? 'is-dragging' : ''}`}
        tabIndex={0}
        aria-label="Project showcase carousel. Swipe or drag horizontally to browse projects."
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') goPrev();
          if (e.key === 'ArrowRight') goNext();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={handleWheel}
      >
        <div
          className="project-carousel-track"
          style={{
            transform: dragOffset !== 0 ? `translate3d(${dragOffset * 0.45}px, 0, 0)` : undefined,
            transition: isDragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {curatedWorks.map((work, index) => {
            const slot = getRelativeSlot(index);
            return (
              <article
                key={work.id}
                aria-hidden={slot === 'back'}
                className={`project-3d-card slot-${slot}`}
                onClick={() => handleCardClick(work, slot, index)}
              >
                <img
                  src={work.image}
                  alt={work.imageAlt}
                  className="project-card-img"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <div className="project-card-scrim">
                  <div className="project-card-meta">
                    <div className="project-card-title">{work.title}</div>
                    <div className="project-card-sub">{work.category}</div>
                  </div>

                  <button
                    type="button"
                    tabIndex={slot === 'back' ? -1 : 0}
                    className="project-card-btn"
                    aria-label={`View project details for ${work.title}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(index);
                      onSelectWork(work);
                    }}
                  >
                    <span>VIEW DETAILS</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
