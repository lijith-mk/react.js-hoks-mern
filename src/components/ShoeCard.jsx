import React from "react";

const ShoeCard = ({ shoe, addToCart }) => {
  return (
    <div className="card">
      <img src={shoe.image} alt={shoe.name} />
      <h4>{shoe.name}</h4>
      <p>${shoe.price}</p>

      <button onClick={() => addToCart(shoe)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ShoeCard;