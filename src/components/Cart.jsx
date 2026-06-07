import React from "react";

const Cart = ({ cart, removeFromCart, addToCart }) => {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart">
      <h3>Cart</h3>

      {cart.length === 0 && <p>No items</p>}

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>{item.name}</span>

          <div>
            <button onClick={() => removeFromCart(item.id)}>-</button>
            <span> {item.qty} </span>
            <button onClick={() => addToCart(item)}>+</button>
          </div>
        </div>
      ))}

      <h4>Total: ${total}</h4>
    </div>
  );
};

export default Cart;