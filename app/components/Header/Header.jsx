import styles from "./Header.module.css";
const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.utilityBar}>
        <div className={styles.utilityContent}>
          <p className={styles.utilityText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <div className={styles.utilityLinks}>
            <button type="button" className={styles.utilityLink}>
              +44 221 133 5360
            </button>
            <span className={styles.dot} aria-hidden="true">
              •
            </span>
            <button type="button" className={styles.utilityLink}>
              customercare@mettamuse.com
            </button>
          </div>
        </div>
      </div>

      <div className={styles.brandRow}>
        <div className={styles.brandGroup}>
          <button className={styles.menuButton} aria-label="Toggle navigation">
            <span />
            <span />
          </button>
          <p className={styles.brandHelper}>Explore</p>
        </div>

        <div className={styles.logo}>LOGO</div>

        <div className={styles.actionCluster}>
          {[
            { icon: "🔍", label: "Search" },
            { icon: "❤️", label: "Wishlist" },
            { icon: "👤", label: "Account" },
            { icon: "🛒", label: "Cart" },
          ].map(({ icon, label }) => (
            <button
              key={label}
              className={styles.iconButton}
              aria-label={label}
              type="button"
            >
              <span>{icon}</span>
            </button>
          ))}
          <select className={styles.langSelect} aria-label="Select language">
            <option>ENG</option>
            <option>ESP</option>
          </select>
        </div>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li className={styles.navItem}>SHOP</li>
          <li className={styles.navItem}>SKILLS</li>
          <li className={styles.navItem}>STORIES</li>
          <li className={styles.navItem}>ABOUT</li>
          <li className={styles.navItem}>CONTACT US</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
