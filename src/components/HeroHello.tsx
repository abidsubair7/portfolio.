import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { HELLO_GREETINGS, type HelloStroke } from '../data/helloGreetings';

interface HeroHelloProps {
  isActive: boolean;
}

interface TimedStroke {
  stroke: HelloStroke;
  delayMs: number;
  durMs: number;
}

const HOLD_MS = 1400;
const FADE_MS = 320;
const STROKE_GAP_MS = 22;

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

function buildGreetingTimeline(strokes: HelloStroke[]): {
  timeline: TimedStroke[];
  writeMs: number;
} {
  const totalLen = Math.max(
    1,
    strokes.reduce((sum, s) => sum + s.length, 0),
  );
  const totalWrite = Math.min(2250, Math.max(1400, Math.round(totalLen * 0.17)));
  let cursorMs = 0;
  const items: TimedStroke[] = [];

  for (const stroke of strokes) {
    const dur =
      stroke.kind === 'dot'
        ? 160
        : Math.max(105, Math.round((stroke.length / totalLen) * totalWrite));
    items.push({
      stroke,
      delayMs: cursorMs,
      durMs: dur,
    });
    cursorMs += (stroke.kind === 'dot' ? 95 : dur) + STROKE_GAP_MS;
  }

  return {
    timeline: items,
    writeMs: Math.max(totalWrite, cursorMs),
  };
}

export function HeroHello({ isActive }: HeroHelloProps) {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const greeting = HELLO_GREETINGS[index];

  const { timeline, writeMs } = useMemo(
    () => buildGreetingTimeline(greeting.strokes),
    [greeting],
  );

  useEffect(() => {
    if (!isActive) return;

    const visibleMs = reducedMotion ? 2600 : writeMs + HOLD_MS;

    const fadeTimer = window.setTimeout(() => {
      setIsFading(true);
    }, visibleMs);

    const nextTimer = window.setTimeout(() => {
      setIsFading(false);
      setIndex((prev) => (prev + 1) % HELLO_GREETINGS.length);
      setCycle((prev) => prev + 1);
    }, visibleMs + FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(nextTimer);
    };
  }, [isActive, index, cycle, writeMs, reducedMotion]);

  const handleNext = () => {
    setIsFading(false);
    setIndex((prev) => (prev + 1) % HELLO_GREETINGS.length);
    setCycle((prev) => prev + 1);
  };

  return (
    <div className="hero-hello-row">
      <button
        type="button"
        className={`hero-hello-btn${isFading ? ' is-fading' : ''}`}
        onClick={handleNext}
        aria-label={`Greeting: ${greeting.word} in ${greeting.label}. Click to switch language.`}
        title={`${greeting.label} — click for next`}
      >
        <svg
          key={`${greeting.code}-${cycle}`}
          className={`hero-hello-svg${!isActive ? ' is-paused' : ''}${reducedMotion ? ' is-reduced' : ''}`}
          width={greeting.viewWidth}
          height={greeting.viewHeight}
          viewBox={`0 0 ${greeting.viewWidth} ${greeting.viewHeight}`}
          style={{ aspectRatio: `${greeting.viewWidth} / ${greeting.viewHeight}` }}
          fill="none"
          aria-hidden="true"
        >
          {timeline.map((item, idx) =>
            item.stroke.kind === 'dot' ? (
              <circle
                key={idx}
                className="hero-hello-dot"
                cx={item.stroke.cx}
                cy={item.stroke.cy}
                r={30}
                fill="currentColor"
                style={{ '--hello-delay': `${item.delayMs}ms` } as CSSProperties}
              />
            ) : (
              <path
                key={idx}
                className="hero-hello-path"
                d={item.stroke.d}
                pathLength={1000}
                stroke="currentColor"
                strokeWidth={60}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={
                  {
                    '--hello-delay': `${item.delayMs}ms`,
                    '--hello-dur': `${item.durMs}ms`,
                  } as CSSProperties
                }
              />
            ),
          )}
        </svg>

        <span className="hero-hello-lang">{greeting.label.toUpperCase()}</span>
      </button>
    </div>
  );
}
