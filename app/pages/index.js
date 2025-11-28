import { useState } from "react";
import Head from "next/head";

// Import custom hook
import useProducts from "../hooks/useProducts";

// Import utility functions
import { sortProducts } from "../utils/sortProducts";

// Import components
import Header from "../components/Header/Header";
import HeroSection from "../components/HeroSection/HeroSection";
import FilterBar from "../components/FilterBar/FilterBar";
import Sidebar from "../components/Sidebar/Sidebar";
import ProductGrid from "../components/ProductGrid/ProductGrid";
import Footer from "../components/Footer/Footer";

/**
 * Main Product Listing Page
 * This is the homepage that displays all products
 */
export default function Home() {
  // Use custom hook to fetch products
  const { products, loading, error } = useProducts();

  // State management
  const [showFilter, setShowFilter] = useState(true);
  const [sortBy, setSortBy] = useState("recommended");

  // Sort products based on selected option
  const sortedProducts = sortProducts(products, sortBy);

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>Discover Our Products | E-commerce Store</title>
        <meta
          name="description"
          content="Browse our extensive collection of products. Find the perfect items for you with our easy-to-use filters and sorting options."
        />
        <meta
          name="keywords"
          content="products, shopping, ecommerce, online store"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Open Graph */}
        <meta property="og:title" content="Discover Our Products" />
        <meta
          property="og:description"
          content="Browse our extensive collection"
        />
        <meta property="og:type" content="website" />
      </Head>

      <div style={styles.app}>
        {/* Header Component */}
        <Header />

        {/* Hero Section */}
        <HeroSection />

        {/* Filter Bar */}
        <FilterBar
          showFilter={showFilter}
          setShowFilter={setShowFilter}
          itemCount={products.length}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Main Content Area */}
        <div style={styles.container}>
          <div style={styles.mainContent}>
            {/* Sidebar Filters */}
            <Sidebar showFilter={showFilter} />

            {/* Product Grid */}
            <main
              style={{
                ...styles.main,
                width: showFilter ? "75%" : "100%",
              }}
            >
              {loading && (
                <div style={styles.loading}>
                  <p>Loading products...</p>
                </div>
              )}

              {error && (
                <div style={styles.error}>
                  <p>Error loading products: {error}</p>
                </div>
              )}

              {!loading && !error && <ProductGrid products={sortedProducts} />}
            </main>
          </div>
        </div>

        {/* Footer Component */}
        <Footer />
      </div>
    </>
  );
}

// Styles
const styles = {
  app: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    width: "100%",
  },
  mainContent: {
    display: "flex",
    gap: "30px",
    padding: "30px 0",
  },
  main: {
    flex: 1,
    transition: "width 0.3s ease",
  },
  loading: {
    textAlign: "center",
    padding: "50px",
    fontSize: "18px",
  },
  error: {
    textAlign: "center",
    padding: "50px",
    fontSize: "18px",
    color: "red",
  },
};
