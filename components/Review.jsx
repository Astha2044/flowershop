import styles from "../styles/Review.module.css";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Delhi",
    text: "The flowers were super fresh and beautifully packed. My mom loved them! Will definitely order again.",
    image: "/images/user2.png",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Mumbai",
    text: "Fast delivery and amazing quality. The bouquet looked even better than the pictures!",
    image: "/images/user1.png",
  },
  {
    id: 3,
    name: "Neha Patel",
    role: "Ahmedabad",
    text: "Best online flower shop! Very elegant designs and great customer service.",
    image: "/images/user3.png",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>What Our Customers Say</h2>

      <div className={styles.grid}>
        {testimonials.map((t) => (
          <div key={t.id} className={styles.card}>
            <div className={styles.stars}>⭐⭐⭐⭐⭐</div>

            <p className={styles.text}>“{t.text}”</p>

            <div className={styles.user}>
              <Image
                src={t.image}
                alt={t.name}
                width={50}
                height={50}
                className={styles.avatar}
              />
              <div>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
