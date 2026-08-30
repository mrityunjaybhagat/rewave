import styles from "./About.module.css";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import StatsBar from "../components/StatsBar";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { aboutIntro, whoWeAre, coreValues, globalReach } from "../data/content";
import worldmap from "../assets/world_map_nobg.png";

export default function About() {
  const flags = Array.from({ length: globalReach.flagCount }, (_, i) => i + 1);

  return (
    <>
      <PageHero crumb="About Us" heading={aboutIntro.heading} subtext={aboutIntro.subtext} />

      {/* ================= WHO WE ARE ================= */}
      <section className={styles.who}>
        <div className={`container ${styles.whoGrid}`}>
          <Reveal className={styles.whoMedia}>
            <img src={whoWeAre.image} alt="ReWave FZ-LLC operations" />
          </Reveal>
          <Reveal delay={1} className={styles.whoCopy}>
            <span className={styles.eyebrow}>Our Story</span>
            <h2>{whoWeAre.heading}</h2>
            <p>{whoWeAre.body}</p>
          </Reveal>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className={styles.core} id="core-values">
        <div className="container">
          <SectionHeading
            eyebrow={coreValues.heading}
            heading={coreValues.subheading}
            align="center"
          />
          <div className={styles.coreGrid}>
            {coreValues.items.map((item, i) => (
              <Reveal as="div" key={item.title} delay={(i % 4) + 1} className={styles.coreItem}>
                <div className={styles.coreIcon}><Icon name={item.icon} size={22} /></div>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GLOBAL REACH ================= */}
      <section className={styles.reach}>
        <div className="container">
          <SectionHeading
            eyebrow="Worldwide Presence"
            heading={globalReach.heading}
            subheading={globalReach.subheading}
            align="center"
          />
          <img src={worldmap} alt="" loading="lazy" className={styles.map}/>
          <Reveal className={styles.flagGrid}>
            {/* {flags.map((n) => (
              <img
                key={n}
                src={`${globalReach.flagBase}${n}.svg`}
                alt=""
                loading="lazy"
              />
            ))} */}
            
          </Reveal>
        </div>
      </section>

      <StatsBar />
    </>
  );
}
