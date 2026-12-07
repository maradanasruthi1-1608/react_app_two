import React from "react";
import "./Banner.css";
function Banner() {
  return (
    <section className="banner">
      <div className="banner-content">
        <p className="tagline">GOOD FOOD, GOOD MOOD</p>
        <h1>
          Delicious food!<br/>
          Eat Good,<br/>
          Feel Good
        </h1>
        <p className="description">
          Discover your favourite meals from the best restaurants around you.</p>
      </div>
      <div className="banner-image">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Delicious Burger"
        />
      </div>
    </section>
  );
}
export default Banner;