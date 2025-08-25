import React from "react";
import "./CartDrawer.css";

const CartDrawer = ({ isOpen, onClose, cart, onRemoveFromCart, onUpdateQuantity, cartTotal, onProceedToCheckout }) => {
  const handleQuantityChange = (productId, change) => {
    const item = cart.find(item => item.id === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      onUpdateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    onProceedToCheckout();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="cart-backdrop" onClick={onClose}></div>}
      
      {/* Cart Drawer */}
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>🛒 Shopping Cart ({cart.reduce((total, item) => total + item.quantity, 0)})</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
              <button className="continue-shopping-btn" onClick={onClose}>
                🛍️ Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="cart-items">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="cart-item">
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    
                    <div className="item-details">
                      <h4 className="item-name">{item.name}</h4>
                      <p className="item-category">{item.category}</p>
                      
                      {/* Selected options */}
                      <div className="item-options">
                        {item.selectedSize && (
                          <span className="option">Size: {item.selectedSize}</span>
                        )}
                        {item.selectedColor && (
                          <span className="option">Color: {item.selectedColor}</span>
                        )}
                      </div>
                      
                      <div className="item-price">${item.price}</div>
                    </div>

                    <div className="item-controls">
                      {/* Quantity Controls */}
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, -1)}
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() => handleQuantityChange(item.id, 1)}
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        className="remove-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                        title="Remove from cart"
                      >
                        🗑️
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="item-total">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((total, item) => total + item.quantity, 0)} items):</span>
                  <span>${cartTotal}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span className="free-shipping">Free</span>
                </div>
                <div className="summary-row">
                  <span>Estimated Tax:</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${(parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08).toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code Section */}
              <div className="promo-section">
                <div className="promo-input">
                  <input type="text" placeholder="Enter promo code" />
                  <button className="apply-btn">Apply</button>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="cart-actions">
                <button className="checkout-btn" onClick={handleCheckout}>
                  💳 Secure Checkout - ${(parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08).toFixed(2)}
                </button>
                <button className="continue-shopping-btn" onClick={onClose}>
                  ← Continue Shopping
                </button>
                
                {/* Security badges */}
                <div className="security-badges">
                  <span className="security-badge">🔒 SSL Secured</span>
                  <span className="security-badge">✅ Safe Payment</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;

