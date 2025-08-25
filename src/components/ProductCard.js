import React, { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isInWishlist }) => {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : null);

  const {
    name,
    price,
    originalPrice,
    image,
    rating,
    reviews,
    badge,
    category,
    sizes,
    description
  } = product;

  const handleQuickView = () => {
    setIsQuickViewOpen(true);
  };

  const handleCloseQuickView = () => {
    setIsQuickViewOpen(false);
  };

  const handleAddToCart = () => {
    const productWithOptions = {
      ...product,
      selectedSize
    };
    onAddToCart(productWithOptions);
  };

  return (
    <>
      <div className="product-card">
        <div className="product-image">
          <img src={image} alt={name} />
          {badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
          <button 
            className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
            onClick={() => onToggleWishlist(product)}
            title={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            {isInWishlist ? "❤️" : "🤍"}
          </button>

          <div className="product-overlay">
            <button className="quick-view-btn" onClick={handleQuickView}>
              👁️ Quick View
            </button>
          </div>
        </div>

        <div className="product-info">
          <span className="category">{category}</span>
          <h3 className="product-name">{name}</h3>

          <div className="rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < rating ? "star-filled" : "star-empty"}>
                {i < rating ? "⭐" : "☆"}
              </span>
            ))}
            <span className="reviews">({reviews})</span>
          </div>

          {sizes && sizes.length > 0 && (
            <div className="sizes">
              <span className="size-label">Sizes:</span>
              <div className="size-options">
                {sizes.map((size) => (
                  <span key={size} className="size-option">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="price-section">
            <span className="price">${price}</span>
            {originalPrice && <span className="original-price">${originalPrice}</span>}
            {originalPrice && (
              <span className="discount">
                {Math.round((1 - price / originalPrice) * 100)}% OFF
              </span>
            )}
          </div>

          <div className="buttons">
            <button
              className="add-to-cart"
              onClick={handleAddToCart}
            >
              🛒 Add to Cart
            </button>
            <button className="quick-view" onClick={handleQuickView}>
              👁️ Quick View
            </button>
          </div>
        </div>
      </div>

      {isQuickViewOpen && (
        <div className="quick-view-modal" onClick={handleCloseQuickView}>
          <div className="quick-view-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseQuickView}>
              ✕
            </button>
            
            <div className="quick-view-body">
              <div className="quick-view-image">
                <img src={image} alt={name} />
                {badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
              </div>
              
              <div className="quick-view-details">
                <span className="category">{category}</span>
                <h2 className="product-name">{name}</h2>
                
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < rating ? "star-filled" : "star-empty"}>
                      {i < rating ? "⭐" : "☆"}
                    </span>
                  ))}
                  <span className="reviews">({reviews} reviews)</span>
                </div>

                {description && (
                  <p className="description">{description}</p>
                )}

                <div className="price-section">
                  <span className="price">${price}</span>
                  {originalPrice && <span className="original-price">${originalPrice}</span>}
                  {originalPrice && (
                    <span className="discount">
                      {Math.round((1 - price / originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>

                {sizes && sizes.length > 0 && (
                  <div className="size-selection">
                    <label>Size:</label>
                    <div className="size-options">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                          onClick={() => setSelectedSize(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="action-buttons">
                  <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
                    onClick={() => onToggleWishlist(product)}
                  >
                    {isInWishlist ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
