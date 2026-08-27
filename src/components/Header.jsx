import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Button from "./Button";
import styles from "./Header.module.css";
import { nav } from "../data/content";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [location.pathname]);

  return (
    <>
      <header className={`${styles.header} ${solid ? styles.solid : ""}`}>
        <div className={`container ${styles.inner}`}>
          <Logo variant="light" />

          <nav className={styles.nav} aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.actions}>
            <Button to="/contact" variant="primary" className={styles.cta}>
              Get In Touch
            </Button>
            <button
              className={styles.burger}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`${styles.mobileNav} ${menuOpen ? styles.open : ""}`}>
        <div className={styles.mobileTop}>
          <Logo variant="light" />
          <button className={styles.closeBtn} aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            &times;
          </button>
        </div>
        <nav className={styles.mobileLinks}>
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.mobileActive : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button to="/contact" variant="primary" onClick={() => setMenuOpen(false)}>
          Get In Touch
        </Button>
      </div>
    </>
  );
}
