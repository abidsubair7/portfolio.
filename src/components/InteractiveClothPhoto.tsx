import { useEffect, useRef, useState } from 'react';
import { mountClothPhoto } from '../lib/clothSimulation';

interface InteractiveClothPhotoProps {
  src: string;
  alt: string;
  hint?: string;
}

export function InteractiveClothPhoto({
  src,
  alt,
  hint = 'HOLD & DRAG TO BEND',
}: InteractiveClothPhotoProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handle = mountClothPhoto({
      container,
      imageUrl: src,
      onReady: () => setIsReady(true),
      onError: () => setHasError(true),
      onHoverChange: (hovered) => setIsHovered(hovered),
      onDragChange: (dragging) => setIsDragging(dragging),
    });

    return () => {
      handle.destroy();
    };
  }, [src]);

  const stageClassName = [
    'about-cloth-stage',
    isReady ? 'is-ready' : '',
    isHovered ? 'is-hovered' : '',
    isDragging ? 'is-dragging' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="about-cloth-wrap">
      <div
        ref={stageRef}
        className={stageClassName}
        role="img"
        aria-label={alt}
      >
        {(!isReady || hasError) && (
          <img
            src={src}
            alt={alt}
            className="about-cloth-fallback-img"
            draggable={false}
          />
        )}
      </div>

      <p
        className={`cloth-drag-hint ${isDragging ? 'is-active' : ''}`}
        aria-hidden="true"
      >
        <span className="cloth-hint-dot" />
        <span>{hint}</span>
      </p>
    </div>
  );
}
