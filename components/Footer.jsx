import styles from "../styles/Footer.module.css";
function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.container}>
        <div>
          <h3>Flowershop</h3>
          <p>Fresh flowers for every Occasion.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>Cart</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
            <h4>Contact</h4>
            <p>Email: info@flowershop.com</p>
            <p>Phone:  +91 12345 67890</p>
        </div>
        </div>

        <div className={styles.bottom}>
             © {new Date().getFullYear()} FlowerShop. All rights reserved.
        </div>
     
    </footer>
  );
}
export default Footer;
