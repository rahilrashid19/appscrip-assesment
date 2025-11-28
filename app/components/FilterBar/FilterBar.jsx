import styles from "./FilterBar.module.css";
const FilterBar = ({ showFilter, setShowFilter, itemCount, sortBy, setSortBy }) => {
  return (
    <div className={styles.filterBar}>
      <div className={styles.filterContent}>
        <div className={styles.filterLeft}>
          <button
            type="button"
            className={styles.filterToggle}
            onClick={() => setShowFilter(!showFilter)}
          >
            {showFilter ? "< HIDE FILTER" : "SHOW FILTER >"}
          </button>
          <span className={styles.separator} aria-hidden="true">
            |
          </span>
          <span className={styles.itemCount}>{itemCount} PRODUCTS</span>
        </div>

        <div className={styles.filterRight}>
          <span className={styles.sortLabel}>SORT BY</span>
          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">RECOMMENDED</option>
            <option value="newest">NEWEST FIRST</option>
            <option value="popular">POPULAR</option>
            <option value="price-high">PRICE: HIGH TO LOW</option>
            <option value="price-low">PRICE: LOW TO HIGH</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
