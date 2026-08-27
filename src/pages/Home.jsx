import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import StatsBar from "../components/StatsBar";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import QuoteCarousel from "../components/QuoteCarousel";
import {
  hero,
  whoWeAre,
  whyChooseUs,
  scrapIndustries,
} from "../data/content";

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className={styles.hero}>
        <div
          className={styles.heroBg}
          style={{ backgroundImage: "url('https://evoratraders.com/images/about_bg.png')" }}
        />
        <div className={styles.heroOverlay} />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.heroEyebrow}>{hero.eyebrow}</span>
          <h1 className={styles.heroHeading}>{hero.heading}</h1>
          <p className={styles.heroSub}>{hero.subtext}</p>
          <div className={styles.heroCta}>
            <Button to={hero.cta.to} variant="primary" icon>{hero.cta.label}</Button>
            <Button to={hero.secondaryCta.to} variant="outline">{hero.secondaryCta.label}</Button>
          </div>
        </div>

        <svg className={styles.heroWave} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,45 C220,95 480,0 720,35 C980,72 1220,10 1440,50 L1440,90 L0,90 Z" fill="var(--navy-950)" />
        </svg>
      </section>

      <StatsBar variant="dark" />

      {/* ================= WHO WE ARE ================= */}
      <section className={styles.who}>
        <div className={`container ${styles.whoGrid}`}>
          <Reveal className={styles.whoMedia}>
            <img src={whoWeAre.image} alt="ReWave FZ-LLC recycling operations" />
            <div className={styles.statChip}>
              <strong>30+</strong>
              <span>Countries Reached</span>
            </div>
          </Reveal>
          <Reveal delay={1} className={styles.whoCopy}>
            <span className={styles.eyebrow}>Who We Are?</span>
            <h2>Pioneering a sustainable future in global recycling</h2>
            <p>{whoWeAre.body}</p>
            <Button to={whoWeAre.cta.to} variant="ghost">{whoWeAre.cta.label}</Button>
          </Reveal>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className={styles.why}>
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us?"
            heading={whyChooseUs.subheading}
            align="center"
          />
          <div className={styles.whyGrid}>
            {whyChooseUs.items.map((item, i) => (
              <Reveal as="div" key={item.title} delay={(i % 4) + 1} className={styles.whyItem}>
                <div className={styles.whyIcon}><Icon name={item.icon} size={22} /></div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SCRAP INDUSTRIES ================= */}
      <section className={styles.industries}>
        <div className="container">
          <SectionHeading
            eyebrow="Our Scrap Industries"
            heading={scrapIndustries.subheading}
            align="center"
          />
          <div className={styles.industriesGrid}>
            {scrapIndustries.items.map((item, i) => (
              <Reveal as="div" key={item.name} delay={i + 1}>
                <Link to="/products" className={styles.industryCard}>
                  <img src={item.image} alt={item.name} />
                  <div className={styles.industryOverlay} />
                  <div className={styles.industryContent}>
                    <h4>{item.name}</h4>
                    <span>View Products <Icon name="arrow" size={14} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUOTES ================= */}
      <section className={styles.quotes}>
        <div className="container">
          <QuoteCarousel />
        </div>
      </section>
    </>
  );
}
