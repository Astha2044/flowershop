"use client";

import styles from "../styles/Features.module.css";
import { FaLeaf, FaTruck, FaUndo, FaHeadset } from "react-icons/fa";

const features = [
  { id: 1, icon: <FaLeaf />, title: "Fresh Flowers", desc: "Guaranteed fresh flowers every time." },
  { id: 2, icon: <FaTruck />, title: "Free Delivery", desc: "Fast and free delivery across your city." },
  { id: 3, icon: <FaUndo />, title: "Easy Returns", desc: "Hassle-free returns and refunds." },
  { id: 4, icon: <FaHeadset />, title: "24/7 Support", desc: "We are here for you anytime." },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Why Choose Us</h2>
      <div className={styles.grid}>
        {features.map((f) => (
          <div key={f.id} className={styles.card}>
            <div className={styles.icon}>{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
