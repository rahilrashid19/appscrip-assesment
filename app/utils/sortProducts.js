export const sortProducts = (products, sortBy) => {
  const sorted = [...products];

  switch (sortBy) {
    case "price-high":
      return sorted.sort((a, b) => b.price - a.price);

    case "price-low":
      return sorted.sort((a, b) => a.price - b.price);

    case "newest":
      return sorted.sort((a, b) => b.id - a.id);

    case "popular":
      return sorted.sort((a, b) => {
        const ratingA = a.rating?.count || 0;
        const ratingB = b.rating?.count || 0;
        return ratingB - ratingA;
      });

    case "recommended":
    default:
      return sorted.sort((a, b) => {
        const ratingA = a.rating?.rate || 0;
        const ratingB = b.rating?.rate || 0;
        return ratingB - ratingA;
      });
  }
};

/**
 * Filter products based on selected filters
 * @param {Array} products - Array of product objects
 * @param {Object} filters - Object containing filter criteria
 * @returns {Array} - Filtered array of products
 */
export const filterProducts = (products, filters) => {
  return products.filter((product) => {
    // Filter by category
    if (filters.category && filters.category !== "all") {
      if (product.category !== filters.category) {
        return false;
      }
    }

    // Filter by price range
    if (filters.minPrice !== undefined && product.price < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) {
      return false;
    }

    // Filter by rating
    if (filters.minRating && product.rating?.rate < filters.minRating) {
      return false;
    }

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const title = product.title.toLowerCase();
      const description = product.description?.toLowerCase() || "";

      if (!title.includes(query) && !description.includes(query)) {
        return false;
      }
    }

    return true;
  });
};

/**
 * Get unique categories from products
 * @param {Array} products - Array of product objects
 * @returns {Array} - Array of unique categories
 */
export const getUniqueCategories = (products) => {
  const categories = products.map((product) => product.category);
  return [...new Set(categories)];
};

/**
 * Get price range from products
 * @param {Array} products - Array of product objects
 * @returns {Object} - Object with min and max price
 */
export const getPriceRange = (products) => {
  if (products.length === 0) {
    return { min: 0, max: 0 };
  }

  const prices = products.map((product) => product.price);
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...prices)),
  };
};

/**
 * Search products by query
 * @param {Array} products - Array of product objects
 * @param {String} query - Search query string
 * @returns {Array} - Array of matching products
 */
export const searchProducts = (products, query) => {
  if (!query || query.trim() === "") {
    return products;
  }

  const searchTerm = query.toLowerCase().trim();

  return products.filter((product) => {
    const title = product.title.toLowerCase();
    const description = product.description?.toLowerCase() || "";
    const category = product.category?.toLowerCase() || "";

    return (
      title.includes(searchTerm) ||
      description.includes(searchTerm) ||
      category.includes(searchTerm)
    );
  });
};
