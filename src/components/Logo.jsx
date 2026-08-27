import { Link } from "react-router-dom";
import styles from "./Logo.module.css";
import mark from "../assets/rewave-mark.png";

/**
 * Client-supplied ReWave mark (stylized R + wave), with the "ReWave FZ-LLC"
 * wordmark set in real text (not baked into the image) so it can recolor
 * for light and dark backgrounds — the image lockup's dark-navy wordmark
 * isn't legible on the navy header/footer, so the icon and text are kept
 * as separate layers here.
 */
export default function Logo({ variant = "light", to = "/" }) {
  const isLight = variant === "light"; // light = for use on dark backgrounds
  return (
    <Link to={to} className={styles.logo} aria-label="ReWave FZ-LLC — home">
      <img src={mark} alt="" className={styles.mark} width="46" height="27" />
      <span className={`${styles.word} ${isLight ? styles.wordLight : styles.wordDark}`}>
        Re<span className={styles.waveText}>Wave</span>
        <span className={styles.suffix}>FZ-LLC</span>
      </span>
    </Link>
  );
}
