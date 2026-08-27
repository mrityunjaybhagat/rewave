import { Link } from "react-router-dom";
import styles from "./Button.module.css";

/**
 * Polymorphic button: renders a <Link> when `to` is given, an <a> when
 * `href` is given, otherwise a <button>. variant: primary | outline | ghost
 */
export default function Button({
  to,
  href,
  variant = "primary",
  icon = false,
  className = "",
  children,
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant] || ""} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </>
  );

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>{content}</a>;
  return <button className={cls} {...rest}>{content}</button>;
}
