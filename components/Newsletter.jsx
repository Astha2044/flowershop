import styles from "../styles/Newsletter.module.css";

export default function Newsletter() {
  return (
    <section className={styles.section}>
      <div className={styles.box}>
        <h2>💌 Get 10% Off Your First Order</h2>
        <p>Subscribe to our newsletter for offers, new arrivals & flower tips.</p>

        <div className={styles.form}>
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>
    </section>
  );
}
