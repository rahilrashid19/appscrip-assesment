"use client";

import { useState } from "react";

import useProducts from "../app/hooks/useProduct";

import { sortProducts } from "./utils/sortProducts";

import Header from "./components/Header/Header";
import HeroSection from "./components/HeroSection/HeroSection";
import FilterBar from "./components/FilterBar/FilterBar";
import Sidebar from "./components/SideBar/SideBar";
import ProductGrid from "./components/ProuctGrid/ProductGrid";
import Footer from "./components/Footer/Footer";
import styles from "./page.module.css";


export default function Home() {
  const { products, loading, error } = useProducts();

  // State management
  const [showFilter, setShowFilter] = useState(true);
  const [sortBy, setSortBy] = useState("recommended");

  const sortedProducts = sortProducts(products, sortBy);

  return (
    <div className={styles.page}>
      <Header />
      <HeroSection />
      <FilterBar
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        itemCount={products.length}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <section
        className={`${styles.content} ${!showFilter ? styles.contentExpanded : ""}`}
      >
        <Sidebar showFilter={showFilter} itemCount={products.length} />

        <main className={styles.gridPanel}>
          {loading && (
            <div className={styles.stateMessage}>
              <p>Loading products...</p>
            </div>
          )}

          {error && (
            <div className={styles.stateMessage}>
              <p>Error loading products: {error}</p>
            </div>
          )}

          {!loading && !error && <ProductGrid products={sortedProducts} />}
        </main>
      </section>

      <Footer />
    </div>
  );
}
