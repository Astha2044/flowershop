import Header from "@/components/Header";
import "./globals.css";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "Flower Shop",
  description: "Beautiful flowers for every occasion",
};

function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main style={{ minHeight: "40vh" }}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
export default RootLayout;
