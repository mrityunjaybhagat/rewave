import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ProductRotator.module.css";
import { remoteImageProps } from "../utils/Remoteimage";
import mark from "../assets/rewave-mark.png";

const R = 250; // wheel radius, SVG user units
const CX = 260;
const CY = 260;
const MS_PER_REVOLUTION = 42000; // one full turn every 42s — slow, continuous
const SNAP_TRANSITION_MS = 900;

function wedgePath(index, count) {
  const a0 = (index * 360) / count;
  const a1 = ((index + 1) * 360) / count;
  const rad = (deg) => (deg * Math.PI) / 180;
  const x0 = CX + R * Math.cos(rad(a0));
  const y0 = CY + R * Math.sin(rad(a0));
  const x1 = CX + R * Math.cos(rad(a1));
  const y1 = CY + R * Math.sin(rad(a1));
  const largeArc = a1 - a0 > 180 ? 1 : 0;
  return `M ${CX} ${CY} L ${x0} ${y0} A ${R} ${R} 0 ${largeArc} 1 ${x1} ${y1} Z`;
}

const prefersReducedMotion =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * One big photographic "pie wheel". Unlike a step-and-pause carousel, this
 * spins continuously and slowly all the time; whichever wedge is currently
 * at the fixed right-hand anchor drives the content panel. Prev/Next (and
 * dots / arrow keys) smoothly snap to a target wedge, then hand control
 * back to the continuous spin.
 */
export default function ProductRotator({ categories }) {
  const count = categories.length;
  const step = 360 / count;
  const degPerMs = 360 / MS_PER_REVOLUTION;

  const [index, setIndex] = useState(0);
  const svgRef = useRef(null);
  const rotationRef = useRef(-(step / 2)); // matches wedge 0 centred at the anchor
  const rafRef = useRef(null);
  const lastTsRef = useRef(null);
  const pausedRef = useRef(false); // paused on hover/focus
  const snappingRef = useRef(false); // true while a manual snap transition runs

  const angleToIndex = useCallback(
    (rotation) => {
      const a = (((-rotation) % 360) + 360) % 360;
      return Math.floor(a / step) % count;
    },
    [count, step]
  );

  const applyRotation = (deg) => {
    rotationRef.current = deg;
    if (svgRef.current) svgRef.current.style.transform = `rotate(${deg}deg)`;
  };

  // Continuous idle rotation loop
  useEffect(() => {
    if (prefersReducedMotion) {
      applyRotation(rotationRef.current);
      return;
    }
    const tick = (ts) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = ts - lastTsRef.current;
      lastTsRef.current = ts;

      if (!pausedRef.current && !snappingRef.current) {
        const nextAngle = rotationRef.current - degPerMs * dt;
        applyRotation(nextAngle);
        const newIndex = angleToIndex(nextAngle);
        setIndex((prev) => (prev !== newIndex ? newIndex : prev));
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const snapTo = useCallback(
    (targetIndex) => {
      const normalized = ((targetIndex % count) + count) % count;
      snappingRef.current = true;

      const targetAngle = -(normalized * step + step / 2);
      const current = rotationRef.current;
      const delta = (((targetAngle - current) % 360) + 540) % 360 - 180;
      const finalAngle = current + delta;

      if (svgRef.current) {
        svgRef.current.style.transition = `transform ${SNAP_TRANSITION_MS}ms cubic-bezier(.25,.85,.35,1)`;
      }
      applyRotation(finalAngle);
      setIndex(normalized);

      window.setTimeout(() => {
        if (svgRef.current) svgRef.current.style.transition = "";
        rotationRef.current = ((finalAngle % 360) + 360) % 360; // keep the number bounded
        snappingRef.current = false;
        lastTsRef.current = null; // avoid a big dt jump on the next tick
      }, SNAP_TRANSITION_MS + 30);
    },
    [count, step]
  );

  const next = () => snapTo(index + 1);
  const prev = () => snapTo(index - 1);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  const current = categories[index];

  return (
    <div
      className={styles.wrap}
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      onFocus={() => (pausedRef.current = true)}
      onBlur={() => (pausedRef.current = false)}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label="Product categories"
    >
      <div className={styles.wheelZone}>
        <svg
          ref={svgRef}
          className={styles.wheel}
          viewBox="0 0 520 520"
          style={{ transform: `rotate(${rotationRef.current}deg)` }}
        >
          <defs>
            {categories.map((cat, i) => (
              <clipPath key={cat.name} id={`wedge-${i}`}>
                <path d={wedgePath(i, count)} />
              </clipPath>
            ))}
          </defs>

          <circle cx={CX} cy={CY} r={R} className={styles.wheelBase} />

          {categories.map((cat, i) => (
            <g key={cat.name} clipPath={`url(#wedge-${i})`}>
              <image
                href={cat.image}
                x={CX - R}
                y={CY - R}
                width={R * 2}
                height={R * 2}
                preserveAspectRatio="xMidYMid slice"
                {...remoteImageProps}
              />
              <path d={wedgePath(i, count)} className={styles.wedgeStroke} />
            </g>
          ))}

          <circle cx={CX} cy={CY} r={R} className={styles.wheelRing} />
        </svg>

        {/* Fixed centre badge — does not rotate with the wheel */}
        <div className={styles.badge}>
          <img src={mark} alt="" />
        </div>

        {/* Fixed pointer marking the active-wedge anchor */}
        <div className={styles.anchorMark} aria-hidden="true" />
      </div>

      <div className={styles.panel}>
        <span className={styles.counter}>
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <h3 className={styles.categoryName}>{current.name}</h3>

        <div className={styles.itemsRow} key={current.name}>
          {current.items.map((item) => (
            <div className={styles.item} key={item.name}>
              <div className={styles.itemPhoto}>
                <img src={item.image} alt={item.name} {...remoteImageProps} />
              </div>
              <span>{item.name}</span>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          <button type="button" className={styles.ctrlBtn} onClick={prev} aria-label="Previous category">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" className={`${styles.ctrlBtn} ${styles.ctrlNext}`} onClick={next} aria-label="Next category">
            <span>Next</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <div className={styles.dots}>
            {categories.map((cat, i) => (
              <button
                key={cat.name}
                type="button"
                className={i === index ? styles.dotActive : styles.dot}
                aria-label={`Go to ${cat.name}`}
                onClick={() => snapTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}