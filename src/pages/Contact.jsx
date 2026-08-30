import styles from "./Contact.module.css";
import PageHero from "../components/PageHero";
import StatsBar from "../components/StatsBar";
import ContactForm from "../components/ContactForm";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import { contactIntro, contactDetails, socials } from "../data/content";

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact Us" heading={contactIntro.heading} subtext={contactIntro.subtext} />

      <section className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <Reveal className={styles.info}>
            <span className={styles.eyebrow}>Get In Touch</span>
            <h2>Hi! We are always here to help you</h2>
            <p className={styles.introText}>
              Reach out through any of the channels below, or send us a message and our team
              will get back to you shortly.
            </p>

            <ul className={styles.itemList}>
              <li>
                <span className={styles.itemIcon}><Icon name="phone" size={18} /></span>
                <div>
                  <p className={styles.label}>Contact</p>
                  <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
                </div>
              </li>
              <li>
                <span className={styles.itemIcon}><Icon name="whatsapp" size={18} filled /></span>
                <div>
                  <p className={styles.label}>WhatsApp No.</p>
                  <a href={contactDetails.whatsappHref} target="_blank" rel="noopener noreferrer">{contactDetails.whatsapp}</a>
                </div>
              </li>
              {/* <li>
                <span className={styles.itemIcon}><Icon name="botim" size={18} /></span>
                <div>
                  <p className={styles.label}>Botim No.</p>
                  <span>{contactDetails.botim}</span>
                </div>
              </li> */}
              <li>
                <span className={styles.itemIcon}><Icon name="mail" size={18} /></span>
                <div>
                  <p className={styles.label}>Email</p>
                  <a href={contactDetails.emailHref}>{contactDetails.email}</a>
                </div>
              </li>
            </ul>

            <div className={styles.divider} />
            <p className={styles.label}>Contact With Us</p>
            {/* <div className={styles.socialRow}>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
              </a>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8.5 8h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.64-.03-3.75-2.28-3.75-2.29 0-2.64 1.79-2.64 3.63V23h-4V8z"/></svg>
              </a>
            </div> */}
          </Reveal>

          <Reveal delay={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <StatsBar />
    </>
  );
}
