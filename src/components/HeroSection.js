import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Fashion Forward</h1>
        <p>Discover the latest trends in fashion. From casual wear to formal attire, find your perfect style with our curated collection.</p>
        <div className="features">
          <span>✨ Premium Quality</span>
          <span>🚚 Free Shipping</span>
          <span>↩️ Easy Returns</span>
        </div>
        <div className="promo">🎉 New Collection: Up to 60% Off!</div>
      </div>
    </section>
  );
};

export default HeroSection;
