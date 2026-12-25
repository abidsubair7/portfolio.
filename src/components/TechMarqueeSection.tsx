import { useEffect, useRef } from 'react';

const RIBBON_PATH =
  'M -80 278 C 150 225, 310 92, 470 92 C 545 92, 555 226, 635 226 C 745 226, 895 74, 1035 74 C 1105 74, 1110 222, 1185 222 C 1295 222, 1410 148, 1520 118';

const CURVE_ITEMS = [
  'PYTHON',
  'DJANGO',
  'REST API',
  'FASTAPI',
  'REACT',
  'MYSQL',
  'JINJA2',
  'OAUTH2 & JWT',
  'GENERATIVE AI',
];

function RibbonSegment() {
  return (
    <>
      {CURVE_ITEMS.map((item) => (
        <tspan key={item}>
          <tspan fill="#FFFFFF">{item}</tspan>
          <tspan fill="#6B85FF">{'\u00A0\u00A0\u00A0✦\u00A0\u00A0\u00A0'}</tspan>
        </tspan>
      ))}
    </>
  );
}

const COPY_COUNT = 4;

export function TechMarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const textPathRefs = useRef<(SVGTextPathElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const measureEl = measureRef.current;
    if (!section || !measureEl) return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const reducedMotion = motionQuery?.matches ?? false;

    let segmentLen = Math.max(measureEl.getComputedTextLength(), 900);
    let offset = 0;
    let isInView = true;
    let rafId = 0;
    let lastTs = performance.now();

    const applyOffsets = () => {
      for (let i = 0; i < COPY_COUNT; i++) {
        const tp = textPathRefs.current[i];
        if (tp) {
          tp.setAttribute('startOffset', `${(offset + i * segmentLen).toFixed(2)}`);
        }
      }
    };

    const updateMeasurement = () => {
      const measured = measureEl.getComputedTextLength();
      if (measured > 100) {
        segmentLen = measured;
        applyOffsets();
      }
    };

    updateMeasurement();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(updateMeasurement);
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (isInView && segmentLen > 0) {
        offset -= 58 * dt;
        if (offset <= -segmentLen) {
          offset += segmentLen;
        }
        applyOffsets();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 },
      );
      observer.observe(section);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="curved-marquee-section"
      aria-label="Core engineering technologies curved marquee"
    >
      <div className="curved-marquee-wrap">
        <svg
          className="curved-marquee-svg"
          viewBox="0 0 1440 310"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Flowing curved banner showcasing Python, Django, REST API, FastAPI, React, MySQL, Jinja2, OAuth2, and Generative AI"
        >
          <defs>
            <path id="abid-ribbon-curve" d={RIBBON_PATH} />
          </defs>

          {/* Hidden off-canvas text run to compute exact user-unit advance width */}
          <text
            ref={measureRef}
            x="-9999"
            y="-9999"
            className="curved-marquee-text"
            aria-hidden="true"
          >
            <RibbonSegment />
          </text>

          {/* Subtle cobalt depth glow behind the curved track */}
          <path
            d={RIBBON_PATH}
            stroke="rgba(20, 54, 255, 0.16)"
            strokeWidth="76"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Outer crisp parallel rail borders */}
          <path
            d={RIBBON_PATH}
            stroke="rgba(255, 255, 255, 0.24)"
            strokeWidth="58"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Pitch obsidian inner ribbon band */}
          <path
            d={RIBBON_PATH}
            stroke="#06070b"
            strokeWidth="55.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Repeating text copies gliding seamlessly along the curved spline */}
          {Array.from({ length: COPY_COUNT }, (_, idx) => (
            <text
              key={idx}
              dominantBaseline="central"
              className="curved-marquee-text"
              aria-hidden={idx > 0}
            >
              <textPath
                ref={(el) => {
                  textPathRefs.current[idx] = el;
                }}
                href="#abid-ribbon-curve"
                startOffset={idx * 960}
              >
                <RibbonSegment />
              </textPath>
            </text>
          ))}
        </svg>
      </div>
    </section>
  );
}
