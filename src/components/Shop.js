import React from "react";
import "./Shop.css";

export const PRODUCTS = [
  { id: 1, name: "Weeding Dress", price: 45, image: "/images/7WpPXIekEzcU.jpg" },
  { id: 2, name: "Frock", price: 60, image: "/images/6N3j0yKERswN.jpg" },
  { id: 3, name: "Denum Jacket", price: 25, image: "/images/denim_jacket_main.jpg" },
  { id: 4, name: "Traditinal Dress", price: 80, image: "/images/E2z6Twy2h2XD.jpg" },
  { id: 5, name: "Bridal Dress", price: 120, image: "/images/U5NlTq9m031U.jpg" },
  { id: 6, name: "Summer Dress", price: 50, image: "/images/N3tgCbVlgLeS.jpg" },
  { id: 7, name: "Party Dress", price: 95, image: "/images/dress_thumb1.jpg" },
  { id: 8, name: "Lawn Dress", price: 75, image: "/images/EQYEb2fKYW4r.jpg" },
];

const Shop = () => {
  return (
    <div className="shop-container">
      {PRODUCTS.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} />
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Shop;
