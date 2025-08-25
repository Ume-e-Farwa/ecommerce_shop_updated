import React, { useState } from "react";
import "./Header.css";

const Header = ({ 
  cartItemsCount = 0, 
  onCartClick, 
  wishlistCount = 0, 
  user = null, 
  onLoginClick, 
  onLogout 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleLogout = () => {
    setIsUserMenuOpen(false);
    onLogout();
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">Clothing Store</div>

        {/* Desktop Navigation */}
        <nav className="nav-desktop">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Desktop Icons */}
        <div className="icons-desktop">
          {/* User Account */}
          <div className="user-account">
            {user ? (
              <div className="user-menu-container">
                <button 
                  className="icon-btn user-btn" 
                  onClick={toggleUserMenu}
                  title={`Welcome, ${user.firstName}!`}
                >
                  <span className="user-avatar">
                    {user.firstName ? user.firstName.charAt(0).toUpperCase() : '👤'}
                  </span>
                </button>
                
                {isUserMenuOpen && (
                  <div className="user-dropdown">
                    <div className="user-info">
                      <div className="user-name">{user.firstName} {user.lastName}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                    <div className="user-menu-divider"></div>
                    <button className="user-menu-item">👤 My Profile</button>
                    <button className="user-menu-item">📦 My Orders</button>
                    <button className="user-menu-item">
                      ❤️ Wishlist ({wishlistCount})
                    </button>
                    <button className="user-menu-item">⚙️ Settings</button>
                    <div className="user-menu-divider"></div>
                    <button className="user-menu-item logout" onClick={handleLogout}>
                      🚪 Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="icon-btn login-btn" onClick={onLoginClick} title="Sign In">
                Login
              </button>
            )}
          </div>

          {/* Wishlist */}
          <button className="icon-btn wishlist-btn" title="Wishlist">
            ❤️
            {wishlistCount > 0 && <span className="wishlist-count">{wishlistCount}</span>}
          </button>

          {/* Cart */}
          <button className="icon-btn cart-btn" onClick={onCartClick} title="Shopping Cart">
            🛒
            {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
          </button>
        </div>

        {/* Mobile Menu Button + Wishlist + Cart */}
        <div className="mobile-header-right">
          <button className="menu-btn" onClick={toggleMenu}>
            {isMenuOpen ? "✖" : "☰"}
          </button>

          <button className="icon-btn wishlist-btn" title="Wishlist">
            ❤️
            {wishlistCount > 0 && <span className="wishlist-count">{wishlistCount}</span>}
          </button>

          <button className="icon-btn cart-btn" onClick={onCartClick} title="Shopping Cart">
            🛒
            {cartItemsCount > 0 && <span className="cart-count">{cartItemsCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="nav-mobile">
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setIsMenuOpen(false)}>Shop</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          
          {/* Mobile User Section */}
          {user ? (
            <div className="mobile-user-section">
              <div className="mobile-user-info">
                <div className="mobile-user-avatar">
                  {user.firstName ? user.firstName.charAt(0).toUpperCase() : '👤'}
                </div>
                <div>
                  <div className="mobile-user-name">{user.firstName} {user.lastName}</div>
                  <div className="mobile-user-email">{user.email}</div>
                </div>
              </div>
              <div className="mobile-user-actions">
                <button className="mobile-user-btn">👤 Profile</button>
                <button className="mobile-user-btn">📦 Orders</button>
                <button className="mobile-user-btn">⚙️ Settings</button>
                <button className="mobile-user-btn logout" onClick={handleLogout}>🚪 Sign Out</button>
              </div>
            </div>
          ) : (
            <button 
              className="mobile-login-btn" 
              onClick={() => { setIsMenuOpen(false); onLoginClick(); }}
            >
              Sign In / Register
            </button>
          )}
        </nav>
      )}

      {/* Backdrop for user menu */}
      {isUserMenuOpen && (
        <div className="user-menu-backdrop" onClick={() => setIsUserMenuOpen(false)}></div>
      )}
    </header>
  );
};

export default Header;
