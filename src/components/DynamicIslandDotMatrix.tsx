import { useEffect, useRef } from 'react';

interface DynamicIslandDotMatrixProps {
  compact?: boolean;
}

const COLS = 36;
const ROWS = 11;

const DOG_TORSO: [number, number][] = [
  [14, 4],
  [15, 4],
  [15, 5],
  [16, 5],
  [17, 5],
  [18, 5],
  [19, 5],
  [20, 5],
  [21, 5],
  [22, 5],
  [23, 5],
  [16, 6],
  [17, 6],
  [18, 6],
  [19, 6],
  [20, 6],
  [21, 6],
  [22, 6],
  [23, 4],
  [24, 4],
  [23, 3],
  [24, 3],
  [25, 3],
  [26, 3],
  [24, 2],
];

const DOG_LEGS: [number, number][][] = [
  [
    [16, 7],
    [15, 8],
    [21, 7],
    [22, 8],
  ],
  [
    [17, 7],
    [17, 8],
    [20, 7],
    [20, 8],
  ],
];

const TRAIL_DOTS: [number, number][] = [
  [24, 6],
  [25, 6],
  [26, 6],
  [27, 6],
  [12, 6],
  [13, 6],
];

const SHRUB_TEMPLATES = [
  { offset: 4, color: '#78b872' },
  { offset: 15, color: '#78b872' },
  { offset: 24, color: '#de6c34' },
  { offset: 33, color: '#78b872' },
];

export function DynamicIslandDotMatrix({ compact = false }: DynamicIslandDotMatrixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = compact ? 88 : 118;
    const height = compact ? 24 : 28;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cellW = width / COLS;
    const cellH = height / ROWS;
    const radius = compact ? 0.78 : 0.95;

    let frame = 0;
    let rafId = 0;
    let lastDraw = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const drawGrid = (tick: number) => {
      ctx.clearRect(0, 0, width, height);
      const scroll = tick;
      const stride = tick % 2;

      const drawDot = (col: number, row: number, color: string) => {
        if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return;
        ctx.beginPath();
        ctx.arc((col + 0.5) * cellW, (row + 0.5) * cellH, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      };

      // Faint twinkling sky stars
      const stars: [number, number][] = [
        [4, 1],
        [9, 4],
        [30, 2],
      ];
      stars.forEach(([sx, sy], idx) => {
        const bright = (tick + idx * 3) % 7 < 4;
        drawDot(sx, sy, bright ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)');
      });

      // Subtle rust terrain pattern & ground line scrolling left inside pill curvature
      for (let c = 2; c < COLS - 2; c++) {
        const worldX = c + scroll;
        if (worldX % 2 === 1 && c > 2 && c < COLS - 3) {
          drawDot(c, 8, 'rgba(180, 90, 42, 0.34)');
        }
        if (worldX % 2 === 0 && c > 2 && c < COLS - 3) {
          const isPebble = worldX % 14 === 4;
          drawDot(c, 10, isPebble ? '#de6c34' : 'rgba(255,255,255,0.68)');
        }
      }

      // Scrolling green & orange pixel flora
      for (const shrub of SHRUB_TEMPLATES) {
        const worldCycle = 38;
        const cx = ((shrub.offset - scroll) % worldCycle + worldCycle) % worldCycle;
        if (cx < COLS) {
          drawDot(cx, 7, shrub.color);
          drawDot(cx - 1, 8, shrub.color);
          drawDot(cx, 8, shrub.color);
          drawDot(cx + 1, 8, shrub.color);
          drawDot(cx, 9, shrub.color);
        }
      }

      // Dim motion trail
      for (const [tx, ty] of TRAIL_DOTS) {
        drawDot(tx, ty, 'rgba(160, 170, 185, 0.28)');
      }

      // White trotting pixel runner
      for (const [dx, dy] of DOG_TORSO) {
        drawDot(dx, dy, '#ffffff');
      }
      for (const [lx, ly] of DOG_LEGS[stride]) {
        drawDot(lx, ly, '#ffffff');
      }
    };

    drawGrid(frame);
    if (reducedMotion) return;

    const loop = (now: number) => {
      if (now - lastDraw >= 150) {
        lastDraw = now;
        frame += 1;
        drawGrid(frame);
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [compact]);

  return <canvas ref={canvasRef} className="island-matrix-canvas" aria-hidden="true" />;
}
