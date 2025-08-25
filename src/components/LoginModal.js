import React, { useState } from "react";
import "./LoginModal.css";

const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!isLoginMode) {
      if (!formData.firstName) {
        newErrors.firstName = "First name is required";
      }
      if (!formData.lastName) {
        newErrors.lastName = "Last name is required";
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const userData = {
        id: Date.now(),
        email: formData.email,
        firstName: formData.firstName || formData.email.split('@')[0],
        lastName: formData.lastName || "",
        isLoggedIn: true
      };

      localStorage.setItem('clothingShopUser', JSON.stringify(userData));
      
      onLogin(userData);
      setIsLoading(false);
      onClose();
      
      setFormData({
        email: "",
        password: "",
        confirmPassword: "",
        firstName: "",
        lastName: "",
        phone: ""
      });
      setErrors({});
    }, 1500);
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setErrors({});
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      phone: ""
    });
  };

  const handleDemoLogin = () => {
    const demoUser = {
      id: 'demo123',
      email: 'demo@fashionhub.com',
      firstName: 'Demo',
      lastName: 'User',
      isLoggedIn: true
    };

    localStorage.setItem('clothingShopUser', JSON.stringify(demoUser));
    onLogin(demoUser);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="login-backdrop" onClick={onClose}></div>
      <div className="login-modal">
        <div className="login-header">
          <h2>{isLoginMode ? '👋 Welcome Back!' : ' Join Clothing Store'}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="login-content">
          <form onSubmit={handleSubmit}>
            {!isLoginMode && (
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={errors.firstName ? 'error' : ''}
                    placeholder="Enter your first name"
                  />
                  {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={errors.lastName ? 'error' : ''}
                    placeholder="Enter your last name"
                  />
                  {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                placeholder="Enter your email"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={errors.password ? 'error' : ''}
                placeholder="Enter your password"
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            {!isLoginMode && (
              <div className="form-group">
                <label>Confirm Password *</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={errors.confirmPassword ? 'error' : ''}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
            )}

            {!isLoginMode && (
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter your phone number"
                />
              </div>
            )}

            <button 
              type="submit" 
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>
                  <span className="spinner"></span>
                  {isLoginMode ? 'Signing In...' : 'Creating Account...'}
                </span>
              ) : (
                isLoginMode ? '🔐 Sign In' : '🚀 Create Account'
              )}
            </button>

            <button 
              type="button" 
              className="demo-btn"
              onClick={handleDemoLogin}
            >
              🎭 Try Demo Account
            </button>

            <div className="toggle-mode">
              {isLoginMode ? (
                <p>
                  Don't have an account? 
                  <button type="button" onClick={toggleMode} className="link-btn">
                    Sign up here
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account? 
                  <button type="button" onClick={toggleMode} className="link-btn">
                    Sign in here
                  </button>
                </p>
              )}
            </div>

            {isLoginMode && (
              <div className="forgot-password">
                <button type="button" className="link-btn">
                  Forgot your password?
                </button>
              </div>
            )}
          </form>

          {!isLoginMode && (
            <div className="terms">
              <p>
                By creating an account, you agree to our 
                <a href="#" className="link">Terms of Service</a> and 
                <a href="#" className="link">Privacy Policy</a>
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginModal;
