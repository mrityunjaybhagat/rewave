import { Link } from "react-router-dom";
import Button from "../components/Button";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <span className={styles.code}>404</span>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <Button to="/" variant="primary">Back to Home</Button>
      </div>
    </section>
  );
}
