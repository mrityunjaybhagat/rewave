import { Link } from "react-router-dom";
import Logo from "./Logo";
import styles from "./Footer.module.css";
import { footerLinks, footerBlurb, copyrightLine, developerHref, socials } from "../data/content";

function FooterLink({ item }) {
  if (item.href) {
    return <a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}</a>;
  }
  return <Link to={item.to}>{item.label}</Link>;
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Logo variant="light" />
          <p className={styles.blurb}>{footerBlurb}</p>
          {/* <div className={styles.socialRow}>
            <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zM8.5 8h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.64-.03-3.75-2.28-3.75-2.29 0-2.64 1.79-2.64 3.63V23h-4V8z"/></svg>
            </a>
          </div> */}
        </div>

        <div className={styles.linkCol}>
          <h4>Product</h4>
          <ul>{footerLinks.product.map((l) => <li key={l.label}><FooterLink item={l} /></li>)}</ul>
        </div>
        <div className={styles.linkCol}>
          <h4>Company</h4>
          <ul>{footerLinks.company.map((l) => <li key={l.label}><FooterLink item={l} /></li>)}</ul>
        </div>
        <div className={styles.linkCol}>
          <h4>Legal</h4>
          <ul>{footerLinks.legal.map((l) => <li key={l.label}><FooterLink item={l} /></li>)}</ul>
        </div>

        <div className={styles.subscribeCol}>
          <h4>Subscribe</h4>
          <form
            className={styles.subscribeForm}
            onSubmit={(e) => { e.preventDefault(); e.target.reset(); }}
          >
            <input type="email" placeholder="Email address" required aria-label="Email address" />
            <button type="submit" aria-label="Subscribe">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </form>
        </div>
      </div>

      <div className={`container ${styles.bottom}`} style={{opacity:0}}>
        <p>{copyrightLine.split("Developed By")[0]}Developed By{" "}
          <a href={developerHref} target="_blank" rel="noopener noreferrer">WebSparKs Technologies Pvt Ltd</a>
        </p>
      </div>
    </footer>
  );
}
