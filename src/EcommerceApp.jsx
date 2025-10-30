import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useMemo,
  useCallback,
} from "react";
import "./EcommerceApp.css";

// Context for state management
const StoreContext = createContext();

const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
};

// Store Provider Component
const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(
      (product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, searchTerm, sortBy]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * productsPerPage;
    return filteredAndSortedProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );
  }, [filteredAndSortedProducts, currentPage]);

  const totalPages = Math.ceil(
    filteredAndSortedProducts.length / productsPerPage
  );

  const value = {
    products: paginatedProducts,
    allProducts: filteredAndSortedProducts,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    selectedProduct,
    setSelectedProduct,
    currentPage,
    setCurrentPage,
    totalPages,
    productsPerPage,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};

// Product Card Component
const ProductCard = ({ product }) => {
  const { setSelectedProduct } = useStore();

  const handleClick = () => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="product-image-container">
        <img src={product.image} alt={product.title} loading="lazy" />
        <div className="product-overlay">
          <button className="view-details-btn">View Details</button>
        </div>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-title">{product.title}</h3>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <div className="product-rating">
            <span className="stars">★</span>
            <span>{product.rating.rate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Product Detail Component
const ProductDetail = () => {
  const { selectedProduct, setSelectedProduct } = useStore();

  if (!selectedProduct) return null;

  return (
    <div className="product-detail-container">
      <button className="back-button" onClick={() => setSelectedProduct(null)}>
        ← Back to Products
      </button>
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={selectedProduct.image} alt={selectedProduct.title} />
        </div>
        <div className="product-detail-info">
          <p className="detail-category">{selectedProduct.category}</p>
          <h1 className="detail-title">{selectedProduct.title}</h1>
          <div className="detail-rating">
            <div className="stars-container">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`star ${
                    i < Math.floor(selectedProduct.rating.rate) ? "filled" : ""
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="rating-text">
              {selectedProduct.rating.rate} ({selectedProduct.rating.count}{" "}
              reviews)
            </span>
          </div>
          <div className="detail-price">
            ${selectedProduct.price.toFixed(2)}
          </div>
          <div className="detail-description">
            <h3>Description</h3>
            <p>{selectedProduct.description}</p>
          </div>
          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

// Search and Filter Component
const SearchFilter = () => {
  const { searchTerm, setSearchTerm, sortBy, setSortBy, setCurrentPage } =
    useStore();

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="search-filter-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>
      <select
        value={sortBy}
        onChange={handleSortChange}
        className="sort-select"
      >
        <option value="default">Sort by</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
      </select>
    </div>
  );
};

// Pagination Component
const Pagination = () => {
  const { currentPage, setCurrentPage, totalPages } = useStore();

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        Previous
      </button>

      <div className="page-numbers">
        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          if (
            page === 1 ||
            page === totalPages ||
            (page >= currentPage - 1 && page <= currentPage + 1)
          ) {
            return (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`page-number ${
                  currentPage === page ? "active" : ""
                }`}
              >
                {page}
              </button>
            );
          } else if (page === currentPage - 2 || page === currentPage + 2) {
            return (
              <span key={page} className="pagination-dots">
                ...
              </span>
            );
          }
          return null;
        })}
      </div>

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Next
      </button>
    </div>
  );
};

// Loading Skeleton Component
const LoadingSkeleton = () => (
  <div className="skeleton-container">
    {[...Array(8)].map((_, index) => (
      <div key={index} className="skeleton-card">
        <div className="skeleton skeleton-image"></div>
        <div className="skeleton skeleton-category"></div>
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-price"></div>
      </div>
    ))}
  </div>
);

// Product List Component
const ProductList = () => {
  const { products, loading, error, allProducts } = useStore();

  if (loading) return <LoadingSkeleton />;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <>
      <div className="results-count">
        Showing {products.length} of {allProducts.length} products
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination />
    </>
  );
};

// Main Component
const EcommerceApp = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <StoreProvider>
      <div className={`ecommerce-app ${darkMode ? "dark" : ""}`}>
        <header className="header">
          <div className="header-content">
            <h1 className="logo">MyProlist Store</h1>
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </header>

        <main className="main-content">
          <StoreContext.Consumer>
            {({ selectedProduct }) =>
              selectedProduct ? (
                <ProductDetail />
              ) : (
                <>
                  <SearchFilter />
                  <ProductList />
                </>
              )
            }
          </StoreContext.Consumer>
        </main>

        <footer className="footer">
          <p>&copy; 2025 MyProlist Store. Built by Pushan Sinha</p>
        </footer>
      </div>
    </StoreProvider>
  );
};

export default EcommerceApp;
