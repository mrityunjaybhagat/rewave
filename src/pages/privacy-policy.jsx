import styles from "./About.module.css";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import {
  privacyPolicy,
  contactDetails,
  brand,
} from "../data/content";

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero
        crumb="Privacy Policy"
        heading={privacyPolicy.heading}
        subtext={privacyPolicy.subtext}
      />

      <section className={styles.who}>
        <div className="container">
          <Reveal>
            <div className={styles.policyContent}>
              <div className={styles.coreItem   }>
              <h2>Privacy Policy of {brand.name}</h2>
                </div>
              <p>{privacyPolicy.intro}</p>

              {privacyPolicy.sections.map((section) => (
                <div key={section.heading} className={styles.coreItem}>
                  <h4>{section.heading}</h4>
                  {section.intro && <p>{section.intro}</p>}
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.items && (
                    <ol>
                      {section.items.map((item, index) => (
                        <li key={index}>
                          {item.title && <strong>{item.title}: </strong>}
                          {item.text}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}

              <h3>Contact Us</h3>

              <p>
                If you have questions or concerns regarding this Privacy
                Policy, please contact:
              </p>

              <address>
                <strong>{brand.name}</strong>
                <br />
                {contactDetails.address}
                <br />
                <br />

                <strong>Email: </strong>
                <a href={contactDetails.emailHref}>
                  {contactDetails.email}
                </a>
                <br />

                <strong>Phone: </strong>
                <a href={contactDetails.phoneHref}>
                  {contactDetails.phone}
                </a>
                <br />

                <strong>WhatsApp: </strong>
                <a
                  href={contactDetails.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contactDetails.whatsapp}
                </a>
              </address>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}