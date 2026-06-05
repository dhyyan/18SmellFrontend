import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const localData = localStorage.getItem('18smell_cart');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('18smell_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1, volume = 100) => {
    setCartItems(prevItems => {
      // Unique key combining product ID and selected volume
      const existingItemIndex = prevItems.findIndex(
        item => item.product._id === product._id && item.volume === volume
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        return [...prevItems, { product, quantity, volume }];
      }
    });
  };

  const removeFromCart = (productId, volume) => {
    setCartItems(prevItems => 
      prevItems.filter(item => !(item.product._id === productId && item.volume === volume))
    );
  };

  const updateQuantity = (productId, volume, newQty) => {
    if (newQty < 1) return;
    setCartItems(prevItems => {
      return prevItems.map(item => {
        if (item.product._id === productId && item.volume === volume) {
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      // Adjust price slightly based on selected volume
      const basePrice = item.product.price;
      const displayPrice = item.volume === 50 ? Math.round(basePrice * 0.8) : basePrice;
      return total + (displayPrice * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getSubtotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
