import { useEffect, useRef } from 'react';

const CELL = 9;
const GLYPHS = ['·', '+', ':', 'x', '0', '#'] as const;

type KoiPalette = 'silver' | 'cobalt' | 'gold';

interface SpineSample {
  x: number;
  y: number;
  r: number;
  palette: KoiPalette;
}

interface RippleWave {
  x: number;
  y: number;
  bornMs: number;
}

interface KoiConfig {
  cxRatio: number;
  cyRatio: number;
  rxRatio: number;
  ryRatio: number;
  speed: number;
  angleOffset: number;
  phaseOffset: number;
  scale: number;
  lengthAngle: number;
  palette: KoiPalette;
  accent: KoiPalette;
}

const KOI_SCHOOL: readonly KoiConfig[] = [
  {
    cxRatio: 0.48,
    cyRatio: 0.48,
    rxRatio: 0.27,
    ryRatio: 0.23,
    speed: 0.48,
    angleOffset: 0.2,
    phaseOffset: 0,
    scale: 1.05,
    lengthAngle: 2.0,
    palette: 'silver',
    accent: 'gold',
  },
  {
    cxRatio: 0.52,
    cyRatio: 0.52,
    rxRatio: 0.29,
    ryRatio: 0.24,
    speed: 0.44,
    angleOffset: Math.PI + 0.35,
    phaseOffset: 1.5,
    scale: 1.0,
    lengthAngle: 1.95,
    palette: 'silver',
    accent: 'cobalt',
  },
  {
    cxRatio: 0.34,
    cyRatio: 0.32,
    rxRatio: 0.2,
    ryRatio: 0.14,
    speed: -0.62,
    angleOffset: 1.1,
    phaseOffset: 2.7,
    scale: 0.72,
    lengthAngle: 1.7,
    palette: 'cobalt',
    accent: 'silver',
  },
  {
    cxRatio: 0.68,
    cyRatio: 0.68,
    rxRatio: 0.22,
    ryRatio: 0.16,
    speed: -0.56,
    angleOffset: 4.1,
    phaseOffset: 0.9,
    scale: 0.76,
    lengthAngle: 1.75,
    palette: 'silver',
    accent: 'cobalt',
  },
  {
    cxRatio: 0.5,
    cyRatio: 0.5,
    rxRatio: 0.38,
    ryRatio: 0.32,
    speed: 0.36,
    angleOffset: 2.35,
    phaseOffset: 4.1,
    scale: 0.62,
    lengthAngle: 1.55,
    palette: 'gold',
    accent: 'silver',
  },
];

function cellHash(gx: number, gy: number): number {
  const n = Math.sin(gx * 127.1 + gy * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function buildKoiSamples(
  koi: KoiConfig,
  width: number,
  height: number,
  tSec: number,
  scaleFactor: number,
): SpineSample[] {
  const samples: SpineSample[] = [];
  const steps = 28;
  const cx = width * koi.cxRatio;
  const cy = height * koi.cyRatio;
  const minDim = Math.min(width, height);
  const rx = minDim * koi.rxRatio;
  const ry = minDim * koi.ryRatio;
  const headAngle = koi.angleOffset + tSec * koi.speed;
  const dirSign = koi.speed >= 0 ? 1 : -1;
  const s = koi.scale * scaleFactor;

  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const sweep = headAngle - dirSign * u * koi.lengthAngle;
    const sway = Math.sin(tSec * 2.6 + koi.phaseOffset - u * 5.6) * (5 + u * 18) * s;

    const px = cx + Math.cos(sweep) * (rx + sway);
    const py = cy + Math.sin(sweep) * (ry + sway * 0.8);

    let radius: number;
    if (u < 0.16) {
      radius = (10 + (u / 0.16) * 18) * s;
    } else if (u < 0.65) {
      const mid = (u - 0.16) / 0.49;
      radius = (28 - mid * 19) * s;
    } else if (u < 0.8) {
      radius = (9 - ((u - 0.65) / 0.15) * 3.5) * s;
    } else {
      const tail = (u - 0.8) / 0.2;
      radius = (6 + tail * 17) * s;
    }

    const useAccent = (i % 4 === 0 && u > 0.2 && u < 0.72) || u > 0.84;
    samples.push({
      x: px,
      y: py,
      r: radius,
      palette: useAccent ? koi.accent : koi.palette,
    });

    if (i === 7) {
      const nx = Math.cos(sweep);
      const ny = Math.sin(sweep);
      samples.push(
        { x: px + nx * 21 * s, y: py + ny * 21 * s, r: 12 * s, palette: koi.accent },
        { x: px - nx * 21 * s, y: py - ny * 21 * s, r: 12 * s, palette: koi.accent },
      );
    }

    if (i === steps) {
      const nx = Math.cos(sweep);
      const ny = Math.sin(sweep);
      samples.push(
        { x: px + nx * 14 * s, y: py + ny * 14 * s, r: 10.5 * s, palette: koi.accent },
        { x: px - nx * 14 * s, y: py - ny * 14 * s, r: 10.5 * s, palette: koi.accent },
      );
    }
  }

  return samples;
}

export function ChatbotMosaicCanvas({ dimmed = false }: { dimmed?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastRippleAt = 0;
    const ripples: RippleWave[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) return;
      const now = performance.now();
      if (now - lastRippleAt < 180) return;
      lastRippleAt = now;
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        bornMs: now,
      });
      if (ripples.length > 4) {
        ripples.shift();
      }
    };

    const drawFrame = (nowMs: number) => {
      const tSec = nowMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);
      const alphaScale = dimmed ? 0.32 : 0.88;

      // Subtle background dot specks
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.045 * alphaScale).toFixed(3)})`;
      for (let gy = 0; gy < rows; gy += 2) {
        for (let gx = 0; gx < cols; gx += 2) {
          if (cellHash(gx, gy) > 0.962) {
            ctx.fillRect(gx * CELL, gy * CELL, 2.5, 2.5);
          }
        }
      }

      const scaleFactor = Math.max(0.58, Math.min(1.15, Math.min(width, height) / 760));
      const allSamples: SpineSample[] = [];
      for (let k = 0; k < KOI_SCHOOL.length; k++) {
        allSamples.push(...buildKoiSamples(KOI_SCHOOL[k], width, height, tSec, scaleFactor));
      }

      const cellMap = new Map<number, number>();
      const paletteMap = new Map<number, KoiPalette>();

      for (let s = 0; s < allSamples.length; s++) {
        const sample = allSamples[s];
        const minGx = Math.max(0, Math.floor((sample.x - sample.r) / CELL));
        const maxGx = Math.min(cols - 1, Math.ceil((sample.x + sample.r) / CELL));
        const minGy = Math.max(0, Math.floor((sample.y - sample.r) / CELL));
        const maxGy = Math.min(rows - 1, Math.ceil((sample.y + sample.r) / CELL));

        for (let gy = minGy; gy <= maxGy; gy++) {
          for (let gx = minGx; gx <= maxGx; gx++) {
            const dx = (gx + 0.5) * CELL - sample.x;
            const dy = (gy + 0.5) * CELL - sample.y;
            const dist = Math.hypot(dx, dy);
            if (dist <= sample.r) {
              const norm = 1 - dist / sample.r;
              const key = gy * 2048 + gx;
              const cur = cellMap.get(key) ?? 0;
              if (norm > cur) {
                cellMap.set(key, norm);
                paletteMap.set(key, sample.palette);
              }
            }
          }
        }
      }

      // Interactive pointer ripples across mosaic tiles
      for (let r = ripples.length - 1; r >= 0; r--) {
        const wave = ripples[r];
        const age = (nowMs - wave.bornMs) / 1000;
        if (age > 1.35) {
          ripples.splice(r, 1);
          continue;
        }
        const radius = age * 145;
        const fade = 1 - age / 1.35;
        const minGx = Math.max(0, Math.floor((wave.x - radius - 14) / CELL));
        const maxGx = Math.min(cols - 1, Math.ceil((wave.x + radius + 14) / CELL));
        const minGy = Math.max(0, Math.floor((wave.y - radius - 14) / CELL));
        const maxGy = Math.min(rows - 1, Math.ceil((wave.y + radius + 14) / CELL));

        for (let gy = minGy; gy <= maxGy; gy++) {
          for (let gx = minGx; gx <= maxGx; gx++) {
            const dist = Math.hypot((gx + 0.5) * CELL - wave.x, (gy + 0.5) * CELL - wave.y);
            const ringDiff = Math.abs(dist - radius);
            if (ringDiff < 11) {
              const ringBoost = (1 - ringDiff / 11) * 0.55 * fade;
              const key = gy * 2048 + gx;
              const cur = cellMap.get(key) ?? 0;
              if (ringBoost > cur) {
                cellMap.set(key, ringBoost);
                paletteMap.set(key, 'cobalt');
              }
            }
          }
        }
      }

      ctx.font = '6px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      cellMap.forEach((intensity, key) => {
        const gx = key % 2048;
        const gy = (key - gx) / 2048;
        const h = cellHash(gx, gy);
        const pulse = 0.8 + 0.2 * Math.sin(tSec * 2.8 + h * 6.28);
        const level = Math.min(1, intensity * pulse);
        const px = gx * CELL + 1;
        const py = gy * CELL + 1;
        const size = CELL - 2;
        const pal = paletteMap.get(key) ?? 'silver';

        if (pal === 'cobalt') {
          ctx.fillStyle = `rgba(107, 133, 255, ${(level * 0.52 * alphaScale).toFixed(3)})`;
        } else if (pal === 'gold' && h > 0.3) {
          ctx.fillStyle = `rgba(255, 198, 86, ${(level * 0.44 * alphaScale).toFixed(3)})`;
        } else {
          const shade = Math.round(75 + level * 158);
          ctx.fillStyle = `rgba(${shade}, ${shade + 6}, ${shade + 16}, ${(level * 0.5 * alphaScale).toFixed(3)})`;
        }
        ctx.fillRect(px, py, size, size);

        if (level > 0.45) {
          const glyph = GLYPHS[Math.floor(h * GLYPHS.length) % GLYPHS.length];
          ctx.fillStyle = `rgba(255, 255, 255, ${(level * 0.58 * alphaScale).toFixed(3)})`;
          ctx.fillText(glyph, px + size / 2, py + size / 2 + 0.5);
        }
      });
    };

    resize();
    drawFrame(performance.now());

    const tick = (now: number) => {
      if (!document.hidden) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [dimmed]);

  return <canvas ref={canvasRef} className="chatbot-mosaic-canvas" aria-hidden="true" />;
}
