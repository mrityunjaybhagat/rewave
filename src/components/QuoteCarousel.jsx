import { useEffect, useState, useCallback } from "react";
import styles from "./QuoteCarousel.module.css";
import { quotes } from "../data/content";

export default function QuoteCarousel() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => setIndex((i) => (i + 1) % quotes.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className={styles.slider}>
      <svg className={styles.quoteMark} viewBox="0 0 40 32" fill="none" aria-hidden="true">
        <path d="M0 32V19.5C0 8.5 6 1.5 16 0l1.5 4.5C11 6 8 10 8 15h8v17H0Zm22 0V19.5C22 8.5 28 1.5 38 0l1.5 4.5C33 6 30 10 30 15h8v17H22Z" fill="currentColor"/>
      </svg>
      {quotes.map((q, i) => (
        <blockquote
          key={q.text}
          className={`${styles.slide} ${i === index ? styles.active : ""}`}
          aria-hidden={i !== index}
        >
          <p>{q.text}</p>
          <cite>— {q.author}</cite>
        </blockquote>
      ))}
      <div className={styles.dots}>
        {quotes.map((q, i) => (
          <button
            key={q.text}
            className={i === index ? styles.dotActive : styles.dot}
            aria-label={`Show quote ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
