import React from "react";
import "./Offers.css";
function Offers() {
  return (
    <section className="offers">
      <div className="offer-content">
        <p className="offer-tag">LIMITED TIME OFFER</p>
        <h2>
          Good food deserves
          <br />
          a great deal!
        </h2>
        <p className="offer-description">
          Enjoy 20% OFF on your first order.
        </p>
        <button className="offer-code">
          Use code: FIRST20
        </button>
      </div>
      <div className="discount-circle">
        <h2>20%</h2>
        <p>OFF</p>
      </div>
    </section>
  );
}
export default Offers;