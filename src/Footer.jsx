import React from "react";
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>
            Foodie<span>Hub.</span>
          </h2>
          <p>
            Bringing happiness to your table,
            one meal at a time.
          </p>
        </div>
        <div className="footer-explore">
          <h3>Explore</h3>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>Offers</li>
          </ul>
        </div>
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>hello@foodiehub.com</p>
          <p>+91 98765 43210</p>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>YouTube</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 FoodieHub. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;