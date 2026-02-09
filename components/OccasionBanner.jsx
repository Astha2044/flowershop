import styles from "../styles/OccasionBanner.module.css";
import Image from "next/image";

const occasions = [
  { title: "Birthday", img: "/images/hero-flower.png" },
  { title: "Anniversary", img: "/images/red.jpg" },
  { title: "Wedding", img: "/images/special3.jpg" },
  { title: "Congratulations", img: "/images/pink.jpg" },
];

export default function OccasionBanner() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>🎉 Shop by Occasion</h2>

      <div className={styles.grid}>
        {occasions.map((item, i) => (
          <div key={i} className={styles.card}>
            <Image
              src={item.img}
              alt={item.title}
              width={300}
              height={220}
              className={styles.image}
            />
            <div className={styles.overlay}>
              <span>{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
