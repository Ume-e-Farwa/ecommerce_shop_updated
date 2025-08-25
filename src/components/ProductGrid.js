import React from "react";
import ProductCard from "./ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <section className="product-section">
      <div className="container">
        <div className="section-header">
          <h2>Latest Fashion Collection</h2>
          <p>
            Explore our handpicked selection of trendy clothing and accessories for every style and occasion
          </p>
        </div>

        <div className="grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="load-more">
          <button>Discover More Styles</button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
