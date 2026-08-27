import { useEffect, useRef, useState } from "react";

/**
 * Lightweight scroll-reveal hook. Adds `is-visible` once the element enters
 * the viewport, then disconnects — no dependency on animation libraries.
 * Respects prefers-reduced-motion via CSS (see index.css .reveal rules).
 */
export default function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px", ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return [ref, visible];
}
