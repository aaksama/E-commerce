import React from "react";


const Home = () => {
  const categories = [
    { id: 1, name: "Electronics", image: "https://images.unsplash.com/photo-1510557880182-3a935bc7e07c" },
    { id: 2, name: "Fashion", image: "https://images.unsplash.com/photo-1521334884684-d80222895322" },
    { id: 3, name: "Home & Living", image: "https://images.unsplash.com/photo-1505691723518-36a5ac3b2f61" },
  ];

  const products = [
    { id: 1, name: "Wireless Headphones", price: 59.99, image: "https://images.unsplash.com/photo-1580894908361-967195033215" },
    { id: 2, name: "Smart Watch", price: 89.99, image: "https://images.unsplash.com/photo-1519741497674-611481863552" },
    { id: 3, name: "Running Shoes", price: 49.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
  ];

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Shop Smart, Live Better</h1>
          <p>Discover the latest products at the best prices.</p>
          <button className="btn">Shop Now</button>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <h2>Shop by Category</h2>
        <div className="grid">
          {categories.map((cat) => (
            <div key={cat.id} className="card">
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <h2>Featured Products</h2>
        <div className="grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <button className="btn">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Special Offer!</h2>
        <p>Get up to 50% off on selected items.</p>
        <button className="btn">Explore Deals</button>
      </section>

    </div>
  );
};

export default Home;