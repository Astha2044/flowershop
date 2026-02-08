"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "../styles/ProductCard.module.css";
import { useCart } from "../context/CartContext";

export default function ProductCard({ id, name, price, image }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAdd = () => {
    addToCart({ id, name, price, image });
    router.push("/cart?added=1");
  };

  return (
    <div className={styles.card}>
      <Link href={`/product/${id}`}>
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt={name}
            width={300}
            height={250}
            className={styles.image}
          />
        </div>
      </Link>

      <div className={styles.info}>
        <h3>{name}</h3>
        <p className={styles.price}>₹{price}</p>

        <button className={styles.button} onClick={handleAdd}>
          Shop Now
        </button>
      </div>
    </div>
  );
}
