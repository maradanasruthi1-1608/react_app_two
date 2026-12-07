import React from "react";
import "./Foodcard.css";
function Foodcard() {
  const foods = [
    {
      name: "Margherita Pizza",
      price: "₹249",
      rating: "4.5",
      time: "25–30 min",
      description: "Classic cheese & tomato",
      image: "https://images.unsplash.com/photo-1769458313988-2cd932ab2777?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      name: "Cheese Burger",
      price: "₹149",
      rating: "4.3",
      time: "20–25 min",
      description: "Juicy and full of flavour",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      name: "Chicken Biryani",
      price: "₹299",
      rating: "4.8",
      time: "30–35 min",
      description: "Aromatic dum biryani",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    },
    {
      name: "Cool Drinks",
      price: "₹99",
      rating: "4.6",
      time: "15–20 min",
      description: "Rich and fudgy delight",
      image: "https://images.unsplash.com/photo-1787403437850-183ca251c8be?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    }
  ];
  return (
    <section className="food-section">
      <p className="section-tag">CUSTOMER FAVOURITES</p>
      <div className="food-heading">
        <h2>Popular dishes</h2>
        <p>Fresh picks, loved by everyone.</p>
      </div>
      <div className="food-container">
        {foods.map((food, index) => (
          <div className="food-card" key={index}>
            <img src={food.image} alt={food.name} />
            <div className="food-details">
              <div className="food-name-price">
                <h3>{food.name}</h3>
                <span>{food.price}</span>
              </div>
              <p>{food.description}</p>
            </div>
            <div className="food-info">
              <span>⭐ {food.rating}</span>
              <span>{food.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Foodcard;