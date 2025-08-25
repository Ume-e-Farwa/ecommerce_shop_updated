// App.js
import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Shop from "./components/Shop";
import ProductCard from "./components/ProductCard";
import PRODUCTS from "./components/products";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import LoginModal from "./components/LoginModal";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterRating, setFilterRating] = useState(0);
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("clothingShopCart");
    const savedWishlist = localStorage.getItem("clothingShopWishlist");
    const savedUser = localStorage.getItem("clothingShopUser");
    
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("clothingShopCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("clothingShopWishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const handleLogin = (userData) => {
    setUser(userData);
    showToast(`Welcome back, ${userData.firstName}! 👋`);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("clothingShopUser");
    showToast("You've been signed out. See you soon! 👋");
  };

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => 
        item.id === product.id && 
        item.selectedSize === product.selectedSize && 
        item.selectedColor === product.selectedColor
      );
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id && 
          item.selectedSize === product.selectedSize && 
          item.selectedColor === product.selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    showToast(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId));
    showToast("Item removed from cart!");
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleToggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isInWishlist = prevWishlist.some(item => item.id === product.id);
      if (isInWishlist) {
        showToast(`${product.name} removed from wishlist!`);
        return prevWishlist.filter(item => item.id !== product.id);
      } else {
        showToast(`${product.name} added to wishlist!`);
        return [...prevWishlist, product];
      }
    });
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = (order) => {
    setCart([]);
    showToast("Order placed successfully! 🎉", "success");
  };

  const showToast = (message, type = "success") => {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    
    const bgColor = type === "success" ? "#4CAF50" : type === "error" ? "#f44336" : "#2196F3";
    
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${bgColor};
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 10000;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease-out;
      max-width: 300px;
    `;

    if (!document.querySelector('#toast-styles')) {
      const style = document.createElement('style');
      style.id = 'toast-styles';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  };

  const getFilteredAndSortedProducts = () => {
    let filtered = PRODUCTS;

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterCategory !== "all") {
      filtered = filtered.filter(product =>
        product.category.toLowerCase() === filterCategory.toLowerCase()
      );
    }

    if (filterRating > 0) {
      filtered = filtered.filter(product => product.rating >= filterRating);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  };

  const getCategories = () => {
    const categories = [...new Set(PRODUCTS.map(product => product.category))];
    return categories;
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setFilterCategory("all");
    setFilterRating(0);
    setSortBy("name");
  };

  const filteredProducts = getFilteredAndSortedProducts();

  return (
    <div className="app-container">
      <Header 
        cartItemsCount={getCartItemsCount()}
        onCartClick={() => setIsCartOpen(true)}
        wishlistCount={wishlist.length}
        user={user}
        onLoginClick={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
      />
      <HeroSection />

      <div className="filters-section">
        <div className="filters-container">
          <div className="mobile-filter-header">
            <h2 className="section-title-mobile">Our Products</h2>
            <button 
              className="filter-toggle-btn"
              onClick={() => setIsFiltersVisible(!isFiltersVisible)}
            >
              🔍 Filters {isFiltersVisible ? '▲' : '▼'}
            </button>
          </div>

          <div className="search-section">
            <div className="search-input-container">
              <input
                type="text"
                placeholder="🔍 Search products, categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              {searchTerm && (
                <button 
                  className="clear-search-btn"
                  onClick={() => setSearchTerm("")}
                  title="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className={`filter-controls ${isFiltersVisible ? 'visible' : ''}`}>
            <div className="filter-group">
              <label className="filter-label">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Name A-Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Categories</option>
                {getCategories().map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Rating</label>
              <select
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
                className="filter-select"
              >
                <option value={0}>All Ratings</option>
                <option value={4}>4⭐ & Above</option>
                <option value={4.5}>4.5⭐ & Above</option>
              </select>
            </div>

            <div className="filter-group">
              <button 
                className="clear-filters-btn"
                onClick={clearAllFilters}
              >
                🗑️ Clear All
              </button>
            </div>
          </div>

          <div className="results-summary">
            <span className="results-count">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </span>
            {(searchTerm || filterCategory !== "all" || filterRating > 0) && (
              <div className="active-filters">
                {searchTerm && (
                  <span className="filter-tag">
                    Search: "{searchTerm}"
                    <button onClick={() => setSearchTerm("")}>✕</button>
                  </span>
                )}
                {filterCategory !== "all" && (
                  <span className="filter-tag">
                    Category: {filterCategory}
                    <button onClick={() => setFilterCategory("all")}>✕</button>
                  </span>
                )}
                {filterRating > 0 && (
                  <span className="filter-tag">
                    Rating: {filterRating}⭐+
                    <button onClick={() => setFilterRating(0)}>✕</button>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="product-section">
        <div className="desktop-section-title">
          <h1 className="section-title">Our Products</h1>
          <p className="section-subtitle">
            Discover our amazing collection of {filteredProducts.length} products
          </p>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              isInWishlist={wishlist.some(item => item.id === product.id)}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products-found">
            <div className="no-products-icon">🔍</div>
            <h3 className="no-products-title">No products found</h3>
            <p className="no-products-text">
              {searchTerm 
                ? `No products match "${searchTerm}". Try a different search term.`
                : "No products match your current filters. Try adjusting your criteria."
              }
            </p>
            <button 
              onClick={clearAllFilters}
              className="clear-filters-btn-large"
            >
              🗑️ Clear All Filters
            </button>
          </div>
        )}
      </div>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        cartTotal={getCartTotal()}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        cartTotal={getCartTotal()}
        onOrderComplete={handleOrderComplete}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />

      <Footer />
    </div>
  );
}

export default App;
