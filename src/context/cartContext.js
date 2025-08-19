import React, { createContext, useState, useContext } from 'react';

// Tạo context giỏ hàng
const CartContext = createContext();

// Hook để sử dụng giỏ hàng
export const useCartContext = () => useContext(CartContext);

// Component provider giỏ hàng
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Thêm sản phẩm vào giỏ hàng
  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  // Xóa giỏ hàng
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};