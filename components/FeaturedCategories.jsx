import Link from "next/link";
import Image from "next/image";
import styles from "../styles/FeaturedCategories.module.css";
const categories = [
  { id: 1, name: "Roses", image: "/images/rose-combo.jpg" },
  { id: 2, name: "Tulips", image: "/images/tulip3.jpg" },
  { id: 3, name: "Lilies", image: "/images/lily.jpg" },
];
function FeaturesCategories() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Shop by Category</h2>
      <div className={styles.grid}>
        {categories.map((cat) => (
          <div key={cat.id} className={styles.card}>

            <Image src={cat.image} alt={cat.name} width={300} height={200} />
            <h3>{cat.name}</h3>
            <Link href="/products">
              <button className={styles.button}>Shop Now</button>
            </Link>
            
          </div>
        ))}
      </div>
    </section>
  );
}
export default FeaturesCategories;
