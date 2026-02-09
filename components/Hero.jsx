import styles from "../styles/Hero.module.css";
import Image from "next/image";
import Link from "next/link";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>Fresh Flowers for Every Occasion</h1>
        <p>
          Discover beautiful bouquets, hand-picked and delivered with love. Make
          every moment special with our flowers.
        </p>
        <Link href="/shop" className={styles.button}>Shop Now</Link>
      </div>

      <div className={styles.image}>
        <Image
          src="/images/demo1.jpg"
          alt="Beautiful flowers"
          width={450}
          height={200}
          priority
        />
      </div>
    </section>
  );
}

export default Hero;
   
