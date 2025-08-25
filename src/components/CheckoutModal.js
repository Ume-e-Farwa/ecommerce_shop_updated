import React, { useState } from "react";
import "./CheckoutModal.css";

const CheckoutModal = ({ isOpen, onClose, cart, cartTotal, onOrderComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    paymentMethod: "credit-card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
    paypalEmail: "",
    saveInfo: false,
    newsletter: false
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      if (!formData.phone.trim()) newErrors.phone = "Phone is required";
      if (!formData.address.trim()) newErrors.address = "Address is required";
      if (!formData.city.trim()) newErrors.city = "City is required";
      if (!formData.state.trim()) newErrors.state = "State is required";
      if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (formData.email && !emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }
    }
    if (step === 2) {
      if (formData.paymentMethod === 'credit-card') {
        if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
        if (!formData.expiryDate.trim()) newErrors.expiryDate = "Expiry date is required";
        if (!formData.cvv.trim()) newErrors.cvv = "CVV is required";
        if (!formData.cardName.trim()) newErrors.cardName = "Cardholder name is required";
        if (formData.cardNumber && formData.cardNumber.replace(/\s/g, '').length < 16) {
          newErrors.cardNumber = "Please enter a valid card number";
        }
      }
      if (formData.paymentMethod === 'paypal') {
        if (!formData.paypalEmail.trim()) newErrors.paypalEmail = "PayPal email is required";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(2)) return;
    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      const order = {
        id: Date.now(),
        items: cart,
        total: parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08,
        shipping: formData,
        paymentMethod: formData.paymentMethod,
        date: new Date().toISOString(),
        status: 'confirmed'
      };
      const existingOrders = JSON.parse(localStorage.getItem('clothingShopOrders') || '[]');
      existingOrders.push(order);
      localStorage.setItem('clothingShopOrders', JSON.stringify(existingOrders));
      onOrderComplete(order);
      setCurrentStep(3);
    } catch (error) {
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  if (!isOpen) return null;

  return (
    <div className="checkout-modal-backdrop" onClick={onClose}>
      <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="checkout-header">
          <h2>Checkout</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="checkout-steps">
          <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
            <span className="step-number">1</span>
            <span className="step-label">Shipping</span>
          </div>
          <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">Payment</span>
          </div>
          <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">Confirmation</span>
          </div>
        </div>

        <div className="checkout-content">
          {currentStep === 1 && (
            <form className="checkout-form">
              <h3>Shipping Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={errors.firstName ? 'error' : ''}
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
                  />
                  {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={errors.address ? 'error' : ''}
                />
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <span className="error-text">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className={errors.state ? 'error' : ''}
                  />
                  {errors.state && <span className="error-text">{errors.state}</span>}
                </div>
                <div className="form-group">
                  <label>ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className={errors.zipCode ? 'error' : ''}
                  />
                  {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Country</label>
                <select name="country" value={formData.country} onChange={handleInputChange}>
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Australia">Australia</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="India">India</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-next" onClick={handleNextStep}>
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {currentStep === 2 && (
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h3>Payment Information</h3>
              <div className="payment-methods">
                <div className="payment-method">
                  <input
                    type="radio"
                    id="credit-card"
                    name="paymentMethod"
                    value="credit-card"
                    checked={formData.paymentMethod === 'credit-card'}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="credit-card">
                    <span className="payment-icon">💳</span>
                    Credit/Debit Card
                  </label>
                </div>
                <div className="payment-method">
                  <input
                    type="radio"
                    id="paypal"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="paypal">
                    <span className="payment-icon">🅿️</span>
                    PayPal
                  </label>
                </div>
                <div className="payment-method">
                  <input
                    type="radio"
                    id="apple-pay"
                    name="paymentMethod"
                    value="apple-pay"
                    checked={formData.paymentMethod === 'apple-pay'}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="apple-pay">
                    <span className="payment-icon"></span>
                    Apple Pay
                  </label>
                </div>
                <div className="payment-method">
                  <input
                    type="radio"
                    id="google-pay"
                    name="paymentMethod"
                    value="google-pay"
                    checked={formData.paymentMethod === 'google-pay'}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="google-pay">
                    <span className="payment-icon">🅖</span>
                    Google Pay
                  </label>
                </div>
              </div>
              {formData.paymentMethod === 'credit-card' && (
                <div className="credit-card-form">
                  <div className="form-group">
                    <label>Card Number *</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      className={errors.cardNumber ? 'error' : ''}
                    />
                    {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date *</label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        className={errors.expiryDate ? 'error' : ''}
                      />
                      {errors.expiryDate && <span className="error-text">{errors.expiryDate}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV *</label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength="4"
                        className={errors.cvv ? 'error' : ''}
                      />
                      {errors.cvv && <span className="error-text">{errors.cvv}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Cardholder Name *</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className={errors.cardName ? 'error' : ''}
                    />
                    {errors.cardName && <span className="error-text">{errors.cardName}</span>}
                  </div>
                </div>
              )}
              {formData.paymentMethod === 'paypal' && (
                <div className="paypal-form">
                  <div className="form-group">
                    <label>PayPal Email *</label>
                    <input
                      type="email"
                      name="paypalEmail"
                      value={formData.paypalEmail}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className={errors.paypalEmail ? 'error' : ''}
                    />
                    {errors.paypalEmail && <span className="error-text">{errors.paypalEmail}</span>}
                  </div>
                </div>
              )}
              {(formData.paymentMethod === 'apple-pay' || formData.paymentMethod === 'google-pay') && (
                <div className="digital-wallet-info">
                  <p>You will be redirected to {formData.paymentMethod === 'apple-pay' ? 'Apple Pay' : 'Google Pay'} to complete your payment.</p>
                </div>
              )}
              <div className="order-summary">
                <h4>Order Summary</h4>
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${cartTotal}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>${(cartTotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${(parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08).toFixed(2)}</span>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn-back" onClick={handlePrevStep}>
                  Back to Shipping
                </button>
                <button type="submit" className="btn-pay" disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : `Pay $${(parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08).toFixed(2)}`}
                </button>
              </div>
            </form>
          )}

          {currentStep === 3 && (
            <div className="confirmation-step">
              <div className="success-icon">✅</div>
              <h3>Order Confirmed!</h3>
              <p>Thank you for your purchase. Your order has been successfully placed.</p>
              <div className="order-details">
                <p><strong>Order Number:</strong> #{Date.now()}</p>
                <p><strong>Total:</strong> ${(parseFloat(cartTotal) + parseFloat(cartTotal) * 0.08).toFixed(2)}</p>
                <p><strong>Payment Method:</strong> {formData.paymentMethod.replace('-', ' ').toUpperCase()}</p>
              </div>
              <div className="form-actions">
                <button className="btn-continue" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
