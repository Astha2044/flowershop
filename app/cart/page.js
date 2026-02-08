"use client";

import Image from "next/image";
import { useCart } from "../../context/CartContext";
import styles from "../../styles/Cart.module.css";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { cart, increaseQty, decreaseQty, removeItem, total } = useCart();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const added = searchParams.get("added");

    if (added === "1") {
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
        router.replace("/cart");
      }, 2000);
    }
  }, [searchParams, router]);

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.cartName}>Your Cart</h1>

      {showToast && (
        <div className={styles.toast}>
           Product added to cart successfully!
        </div>
      )}

      <div className={styles.list}>
        {cart.map((item, index) => (
          <div
            key={item.id}
            className={`${styles.item} ${
              showToast && index === cart.length - 1 ? styles.highlight : ""
            }`}
          >
            <Image src={item.image} alt={item.name} width={100} height={80} />

            <div className={styles.details}>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>

            <div className={styles.qty}>
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <div className={styles.itemTotal}>
              ₹{item.price * item.qty}
            </div>

            <button
              className={styles.removeBtn}
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <h2 className={styles.title}>Total: ₹{total}</h2>
        <button className={styles.checkout}>Checkout</button>
      </div>
    </div>
  );
}
