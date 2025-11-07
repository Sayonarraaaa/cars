import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (carToAdd) => {
    setCartItems((prevItems) => {
      if (prevItems.find((item) => item.id === carToAdd.id)) {
        return prevItems; // Item already in cart
      }
      return [...prevItems, carToAdd];
    });
  };

  const handleRemoveFromCart = (carIdToRemove) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== carIdToRemove)
    );
  };

  return (
    <Outlet context={{ cartItems, onAddToCart: handleAddToCart, onRemoveFromCart: handleRemoveFromCart, setCartItems }} />
  );
}

export default App;
