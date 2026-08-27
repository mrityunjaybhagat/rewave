import styles from "./StatsBar.module.css";
import Reveal from "./Reveal";
import { stats } from "../data/content";

export default function StatsBar({ variant = "light" }) {
  return (
    <section className={`${styles.bar} ${variant === "dark" ? styles.dark : ""}`}>
      <div className={`container ${styles.grid}`}>
        {stats.map((s, i) => (
          <Reveal as="div" key={s.label} delay={i + 1} className={styles.stat}>
            <h3 className={s.accent ? styles.accent : ""}>{s.value}</h3>
            <p>{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
