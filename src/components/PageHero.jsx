import { Link } from "react-router-dom";
import styles from "./PageHero.module.css";

export default function PageHero({ crumb, heading, subtext }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.crumb}>
          <Link to="/">Home</Link>
          <span>/</span>
          <span className={styles.current}>{crumb}</span>
        </div>
        <h1>{heading}</h1>
        {subtext && <p>{subtext}</p>}
      </div>

      <svg className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,10 1440,45 L1440,80 L0,80 Z"
          fill="var(--wave-fill, #ffffff)"
        />
      </svg>
    </section>
  );
}
