"use client";

import ProductCard from "./ProductCard";
import styles from "../styles/ProductGrid.module.css";

export default function ProductGrid({ products = [], loading = false}) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={styles.skeletonCard}></div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return <p className={styles.noResult}>No flowers found 🌼</p>;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
}
