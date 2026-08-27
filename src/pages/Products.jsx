import styles from "./Products.module.css";
import PageHero from "../components/PageHero";
import StatsBar from "../components/StatsBar";
import Reveal from "../components/Reveal";
import { productsIntro, productCategories } from "../data/content";

export default function Products() {
  return (
    <>
      <PageHero crumb="Products" heading={productsIntro.heading} subtext={productsIntro.subtext} />

      <section className={styles.section}>
        <div className="container">
          {productCategories.map((cat, i) => (
            <Reveal as="div" key={cat.name} className={styles.category}>
              <div className={styles.catLead}>
                <span className={styles.catIndex}>0{i + 1}</span>
                <div className={styles.catImg}>
                  <img src={cat.image} alt={cat.name} />
                </div>
                <h3>{cat.name}</h3>
              </div>

              <div className={styles.itemsGrid}>
                {cat.items.map((item) => (
                  <div className={styles.item} key={item.name}>
                    <div className={styles.itemImg}>
                      <img src={item.image} alt={item.name} />
                    </div>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <StatsBar />
    </>
  );
}
