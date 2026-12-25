import { useEffect, useState } from 'react';

interface HeroMatrixButtonProps {
  onClick: () => void;
  label?: string;
}

type MatrixFrame = readonly string[];

// Level key: '0' dim base, '1' low amber, '2' medium orange, '3' bright gold
const FRAMES: readonly MatrixFrame[] = [
  // Frame 0 — Constellation matching reference matrix
  [
    '0000000',
    '0023100',
    '0012100',
    '0023200',
    '0012232',
    '0311000',
    '0000000',
  ],
  // Frame 1 — Diagonal shift upward-right
  [
    '0001000',
    '0012310',
    '0001210',
    '0123200',
    '0021320',
    '0012000',
    '0000000',
  ],
  // Frame 2 — Center neural bloom
  [
    '0000000',
    '0013200',
    '0123310',
    '0023210',
    '0132120',
    '0010100',
    '0000000',
  ],
  // Frame 3 — Outward spark ripple
  [
    '0010010',
    '0022100',
    '0131220',
    '0013110',
    '0121320',
    '0210110',
    '0000000',
  ],
  // Frame 4 — Descending cascade back to rest
  [
    '0000000',
    '0012100',
    '0123200',
    '0023310',
    '0012221',
    '0231000',
    '0000000',
  ],
];

// Hover constellation — crisp 45° diagonal arrow inside 7×7 grid
const ARROW_FRAME: MatrixFrame = [
  '0000000',
  '0023330',
  '0000330',
  '0003020',
  '0030000',
  '0300000',
  '0000000',
];

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function HeroMatrixButton({
  onClick,
  label = "Let's contact",
}: HeroMatrixButtonProps) {
  const [frameIdx, setFrameIdx] = useState(0);
  const [isActiveState, setIsActiveState] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || isActiveState) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % FRAMES.length);
    }, 360);
    return () => window.clearInterval(timer);
  }, [reducedMotion, isActiveState]);

  const activeFrame = isActiveState ? ARROW_FRAME : FRAMES[frameIdx];

  return (
    <button
      type="button"
      className="hero-matrix-cta"
      onClick={onClick}
      onMouseEnter={() => setIsActiveState(true)}
      onMouseLeave={() => setIsActiveState(false)}
      onFocus={() => setIsActiveState(true)}
      onBlur={() => setIsActiveState(false)}
      aria-label={label}
    >
      <span className="hero-matrix-grid" aria-hidden="true">
        {activeFrame.flatMap((row, r) =>
          Array.from(row).map((level, c) => (
            <span key={`${r}-${c}`} className={`hero-matrix-led level-${level}`} />
          )),
        )}
      </span>

      <span className="hero-matrix-label">{label}</span>
    </button>
  );
}
