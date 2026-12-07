import React from "react";
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Foodie<span>Hub.</span>
      </div>
      <ul className="nav-links">
        <li>Home</li>
        <li>Menu</li>
        <li>Offers</li>
        <li>About</li>
      </ul>
      <div className="search-box">
          <span>⌕</span>
          <input type="text" placeholder="Search your food..."/>
          <button>Search</button>
        </div>
      <button className="login-btn">
        Login
      </button>
    </nav>
  );
}
export default Navbar;