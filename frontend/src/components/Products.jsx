import React from "react";

const Products = () => {
  return (
    <div className="products-page">
      <h1 className="products-title">Our Products</h1>

      <div className="products-grid">
        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1580894908361-967195033215"
            alt="Headphones"
          />
          <h3>Wireless Headphones</h3>
          <p>$59.99</p>
          <button>View Details</button>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552"
            alt="Smart Watch"
          />
          <h3>Smart Watch</h3>
          <p>$89.99</p>
          <button>View Details</button>
        </div>

        <div className="product-card">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            alt="Shoes"
          />
          <h3>Running Shoes</h3>
          <p>$49.99</p>
          <button>View Details</button>
        </div>
      </div>
    </div>
  );
};

export default Products;