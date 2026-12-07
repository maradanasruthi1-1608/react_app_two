import React from "react";
import "./Categories.css";
function Categories() {
  return (
    <section className="categories">
      <p className="section-tag">EXPLORE</p>
      <div className="category-heading">
        <h2>Browse by category</h2>
        <p>Something delicious for every craving.</p>
      </div>
      <div className="category-container">
        <div className="category-card">
          <div className="category-icon">🍔</div>
          <h3>Burgers</h3>
        </div>
        <div className="category-card">
          <div className="category-icon">🍛</div>
          <h3>Biryani</h3>
        </div>
        <div className="category-card">
          <div className="category-icon">🍕</div>
          <h3>Pizza</h3>
        </div>
        <div className="category-card">
          <div className="category-icon">🥤</div>
          <h3>Cool Drinks</h3>
        </div>
      </div>
    </section>
  );
}
export default Categories;