import styles from "./SectionHeading.module.css";
import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "center",
  light = false,
}) {
  return (
    <Reveal
      className={`${styles.head} ${align === "left" ? styles.left : styles.center} ${light ? styles.light : ""}`}
    >
      {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
      {heading && <h2 className={styles.heading}>{heading}</h2>}
      {subheading && <p className={styles.subheading}>{subheading}</p>}
    </Reveal>
  );
}
