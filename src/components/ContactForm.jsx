import { useState } from "react";
import styles from "./ContactForm.module.css";
import { contactDetails } from "../data/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3>Send Us a Message</h3>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="fname">First Name</label>
          <input id="fname" type="text" placeholder="First name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="lname">Last Name</label>
          <input id="lname" type="text" placeholder="Last name" required />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="Email" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="subject">Contact Us</label>
          <input id="subject" type="text" placeholder="Contact us" />
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" placeholder="Contact us" required />
      </div>

      <div className={styles.footerRow}>
        <p className={styles.address}>{contactDetails.address}</p>
        <button type="submit" className={styles.submit}>
          {sent ? "Message Sent" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
