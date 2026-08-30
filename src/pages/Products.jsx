import styles from "./Products.module.css";
import PageHero from "../components/PageHero";
import StatsBar from "../components/StatsBar";
import ProductRotator from "../components/ProductRotator";
import { productsIntro, productCategories } from "../data/content";

export default function Products() {
  return (
    <>
      <PageHero crumb="Products" heading={productsIntro.heading} subtext={productsIntro.subtext} />

      <section className={styles.section}>
        <div className="container">
          <ProductRotator categories={productCategories} />
        </div>
      </section>

      <StatsBar />
    </>
  );
}