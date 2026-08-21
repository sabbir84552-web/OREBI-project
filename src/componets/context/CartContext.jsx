import React, { createContext, useState } from "react";

// ১. মূল Context তৈরি করা হলো
export const CartContext = createContext();

// ২. Provider কম্পোনেন্ট তৈরি করা হলো (যা পুরো অ্যাপে ডাটা সাপ্লাই দেবে)
export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  // কার্ট সংখ্যা বাড়ানোর ফাংশন
  const addToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <CartContext.Provider value={{ cartCount, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};