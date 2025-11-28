import React, { useState } from "react";
import Image from "next/image";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const rating = product.rating?.rate ?? 0;
  const formattedPrice = product.price ? `$${product.price.toFixed(2)}` : "—";

  return (
    <article className={styles.productCard}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.productImage}
          priority={false}
        />
        <span className={styles.badge}>NEW PRODUCT</span>
        <button
          className={styles.wishlistBtn}
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-pressed={isWishlisted}
          type="button"
        >
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      <div className={styles.productInfo}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.rating}>
            ★ {rating.toFixed(1)}
          </span>
        </div>

        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>{formattedPrice}</p>
        <p className={styles.accessMessage}>
          <a href="#" className={styles.signInLink}>
            SIGN IN
          </a>{" "}
          OR CREATE AN ACCOUNT TO SEE PRICING
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
