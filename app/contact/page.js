"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "../../styles/Contact.module.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

   alert("Your message has been sent successfully! ");
    e.target.reset();
  };
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contact Us</h1>

      <div className={styles.topSection}>
        <div className={styles.imageBox}>
          <Image
            src="/images/rose2.jpg"
            alt="Contact Flower Shop"
            fill
            className={styles.image}
          />
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.formTitle}>Send us a message</h2>
         
          <input
            className={styles.input}
            type="text"
            placeholder="Your Name"
            required
          />
          <input
            className={styles.input}
            type="email"
            placeholder="Your Email"
            required
          />
          <textarea
            className={styles.input}
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>
          <button className={styles.submitButton} type="submit">
            Send Message
          </button>
        </form>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <FaMapMarkerAlt className={styles.icon} />
          <h3 className={styles.cardTitle}>Address</h3>
          <p className={styles.cardText}>123 Flower Street, Bloom City</p>
        </div>

        <div className={styles.card}>
          <FaPhone className={styles.icon} />
          <h3 className={styles.cardTitle}>Phone</h3>
          <p className={styles.cardText}>+91 9876543210</p>
        </div>

        <div className={styles.card}>
          <FaEnvelope className={styles.icon} />
          <h3 className={styles.cardTitle}>Email</h3>
          <p className={styles.cardText}>contact@flowershop.com</p>
        </div>
      </div>
    </div>
  );
}
