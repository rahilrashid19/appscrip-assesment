import Image from "next/image";
import styles from "./Footer.module.css";

const paymentLogos = [
  { alt: "Visa", src: "/payment-visa.svg" },
  { alt: "Mastercard", src: "/payment-mastercard.svg" },
  { alt: "PayPal", src: "/payment-paypal.svg" },
  { alt: "American Express", src: "/payment-amex.svg" },
  { alt: "Google Pay", src: "/payment-googlepay.svg" },
  { alt: "Apple Pay", src: "/payment-applepay.svg" },
];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          <div className={styles.footerNewsletter}>
            <h3 className={styles.footerTitle}>BE THE FIRST TO KNOW</h3>
            <p className={styles.footerText}>
              Sign up for updates from mettā muse.
            </p>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Enter your e-mail..."
                className={styles.newsletterInput}
              />
              <button className={styles.subscribeBtn}>SUBSCRIBE</button>
            </div>
          </div>
          <div className={styles.footerContact}>
            <h3 className={styles.footerTitle}>CONTACT US</h3>
            <p className={styles.footerText}>+44 221 133 5360</p>
            <p className={styles.footerText}>customercare@mettamuse.com</p>
            <h3 className={styles.footerTitle}>CURRENCY</h3>
            <p className={styles.footerText}>🇺🇸 USD</p>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.footerBottom}>
          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>mettā muse</h4>
            <ul className={styles.footerList}>
              <li className={styles.footerListItem}>About Us</li>
              <li className={styles.footerListItem}>Stories</li>
              <li className={styles.footerListItem}>Artisans</li>
              <li className={styles.footerListItem}>Boutiques</li>
              <li className={styles.footerListItem}>Contact Us</li>
              <li className={styles.footerListItem}>EU Compliances Docs</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>QUICK LINKS</h4>
            <ul className={styles.footerList}>
              <li className={styles.footerListItem}>Orders & Shipping</li>
              <li className={styles.footerListItem}>Join/Login as a Seller</li>
              <li className={styles.footerListItem}>Payment & Pricing</li>
              <li className={styles.footerListItem}>Return & Refunds</li>
              <li className={styles.footerListItem}>FAQs</li>
              <li className={styles.footerListItem}>Privacy Policy</li>
              <li className={styles.footerListItem}>Terms & Conditions</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4 className={styles.footerColumnTitle}>FOLLOW US</h4>
            <div className={styles.socialIcons}>
              <span className={styles.socialIcon}>📘</span>
              <span className={styles.socialIcon}>📷</span>
            </div>
            <h4 className={`${styles.footerColumnTitle} ${styles.paymentTitle}`}>
              mettā muse ACCEPTS
            </h4>
            <div className={styles.paymentIcons}>
              {paymentLogos.map(({ alt, src }) => (
                <div key={alt} className={styles.paymentLogo}>
                  <Image src={src} alt={alt} fill sizes="64px" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footerCopyright}>
          <p>Copyright © 2023 mettamuse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
