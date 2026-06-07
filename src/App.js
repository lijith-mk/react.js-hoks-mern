import React, { useState } from "react";
import ShoeList from "./components/ShoeList";
import Cart from "./components/Cart";
import shoes from "./data/shoes";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    const exists = cart.find((item) => item.id === shoe.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === shoe.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...shoe, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <h2>Shoe Store</h2>
        <div>
          <span>Home</span>
          <span>Categories</span>
          <span>About</span>
        </div>
      </nav>

      <div className="app">
        <div className="left">
          <ShoeList shoes={shoes} addToCart={addToCart} />
        </div>

        <div className="right">
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            addToCart={addToCart}
          />
        </div>
      </div>
    </>
  );
}

export default App;