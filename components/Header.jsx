import Link from "next/link";
import styles from"../styles/Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>FlowerShop</div>
      <nav className={styles.nav}>

        <Link href="/">Home</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/contact">Contact</Link>
        
      </nav>
    </header>
  );
}
export default Header;
