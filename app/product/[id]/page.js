"use client";

import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import styles from "../../../styles/ProductDetail.module.css";
import { useCart } from "../../../context/CartContext";

const products = [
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

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams();
  const { addToCart } = useCart();

  const id = Number(params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <p style={{ padding: 40 }}>Product not found</p>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    router.push("/cart?added=1");
  };

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.push("/shop")}>
        ← Back to Shop
      </button>

      <div className={styles.content}>
        <Image
          src={product.image}
          alt={product.name}
          width={450}
          height={350}
        />

        <div className={styles.details}>
          <h1>{product.name}</h1>
          <div className={styles.price}>₹{product.price}</div>
          <p>{product.description}</p>

          <button className={styles.addBtn} onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
