import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import Link from "next/link";
import Features from "@/components/Features";
import FeaturedCategories from "@/components/FeaturedCategories";
import Testimonials from "@/components/Review";
import OccasionBanner from "@/components/OccasionBanner";
import Newsletter from "@/components/Newsletter";

const products = [
  {
    id: 1,
    name: "Rose Bouquet",
    price: 499,
    image: "/images/red.jpg",
    description: "Beautiful red roses perfect for love and special occasions.",
  },
  {
    id: 2,
    name: "Tulip Bunch",
    price: 399,
    image: "/images/tulip3.jpg",
    description: "Fresh tulips to brighten your day.",
  },
  {
    id: 3,
    name: "Lily Basket",
    price: 599,
    image: "/images/lily2.jpg",
    description: "Elegant lilies for special moments.",
  },
  {
    id: 4,
    name: "Pink Rose Bouquet",
    price: 799,
    image: "/images/pinkky1.jpg",
    category: "Rose",
  },
];
function Home() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <section style={{ padding: "60px 20px", background: "#fff" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "34px",
            fontWeight : "600",
            color: "#730228",
            marginBottom: "40px",
            fontFamily: "'Times New Roman', Times, serif",
          }}
        >
          🌸 Popular Flowers
        </h2>
        <ProductGrid products={products} />
      </section>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <Link
          href="/shop"
          style={{
            // padding: "12px 28px",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #c2185b, #e91e63)",
            boxShadow : "0 10px 20px rgba(233, 30, 99, 0.3)",
            color: "#fff",
            fontFamily : "'Times New Roman', Times, serif",
            textDecoration: "none",
            fontWeight: "600",
            padding : "15px 20px",
            fontSize: "18px",
          }}
        >View All Flowers  
        </Link>
        </div>
        <OccasionBanner />
        <Features/>
        <Newsletter />
        <Testimonials />
    </>
  );
}
export default Home;
