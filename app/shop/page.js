"use client";

import { useEffect, useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import styles from "../../styles/Shop.module.css";
import { GiFlowerPot } from "react-icons/gi";

const allProducts = [
  {
    id: 1,
    name: "Rose Bouquet",
    price: 499,
    image: "/images/red.jpg",
    category: "Rose",
  },
  {
    id: 2,
    name: "Tulip Bunch",
    price: 399,
    image: "/images/tulip3.jpg",
    category: "Tulip",
  },
  {
    id: 3,
    name: "Lily Basket",
    price: 599,
    image: "/images/lily2.jpg",
    category: "Lily",
  },
  {
    id: 4,
    name: "Spring Special Bouquet",
    price: 799,
    image: "/images/special2.jpg",
    category: "Special",
  },
  {
    id: 5,
    name: "White Lily Bunch",
    price: 549,
    image: "/images/lily.jpg",
    category: "Lily",
  },
  {
    id: 6,
    name: "Red Roses Basket",
    price: 899,
    image: "/images/rose2.jpg",
    category: "Rose",
  },
  {
    id: 7,
    name: "Yellow Tulips",
    price: 459,
    image: "/images/tulip.png",
    category: "Tulip",
  },
  {
    id: 8,
    name: "Mixed Flower Box",
    price: 999,
    image: "/images/mixed.jpg",
    category: "Special",
  },
  {
    id: 9,
    name: "Romantic Roses Combo",
    price: 1299,
    image: "/images/rose-combo.jpg",
    category: "Rose",
  },
  {
    id: 10,
    name: "Spring Special Bouquet",
    price: 699,
    image: "/images/spring.jpg",
    category: "Special",
  },
  {
    id: 11,
    name: "Spring Special Bouquet",
    price: 799,
    image: "/images/special3.jpg",
    category: "Special",
  },
  {
    id: 12,
    name: "Pink Rose Bouquet",
    price: 799,
    image: "/images/pink.jpg",
    category: "Rose",
  },
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(allProducts);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      activeCategory === "All" || p.category === activeCategory;

    return matchSearch && matchCategory;
  });

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.shopTitle}>
          <GiFlowerPot className={styles.icon} />
          Flowers Shop
        </h1>

        <p className={styles.subtitle}>
          Choose from our beautiful collection of fresh flowers
        </p>

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Search flowers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          {["All", "Rose", "Tulip", "Lily", "Special"].map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${
                activeCategory === cat ? styles.active : ""
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <div className={styles.productsSection}>
        <ProductGrid products={filteredProducts} loading={loading} />
      </div>
    </main>
  );
}
