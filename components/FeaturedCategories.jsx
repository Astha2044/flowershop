import styles from "../styles/FeaturedCategories.module.css";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Roses",
    image: "/images/rose2.jpg",
    link: "/shop?category=Rose",
  },
  {
    name: "Tulips",
    image: "/images/tulip.png",
    link: "/shop?category=Tulip",
  },
  {
    name: "Lilies",
    image: "/images/lily.jpg",
    link: "/shop?category=Lily",
  },
  {
    name: "Special",
    image: "/images/special2.jpg",
    link: "/shop?category=Special",
  },
];

export default function FeaturedCategories() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>🌸 Featured Categories</h2>

      <div className={styles.grid}>
        {categories.map((cat, i) => (
          <Link href={cat.link} key={i} className={styles.card}>
            <div className={styles.imageWrap}>
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className={styles.image}
              />
            </div>
            <div className={styles.overlay}>
              <span>{cat.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
