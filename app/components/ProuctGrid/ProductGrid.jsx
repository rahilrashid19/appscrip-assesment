import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductGrid.module.css";

const ProductGrid = ({ products }) => {
  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
