import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { cartAPI } from '../services/api';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart from database on login/mount
  useEffect(() => {
    const fetchDBCart = async () => {
      if (user) {
        try {
          const response = await cartAPI.get();
          if (response.success && response.data) {
            // Map DB format to cartItems structure
            const dbItems = response.data.items.map(item => ({
              product: item.product,
              quantity: item.quantity,
              volume: item.volume
            }));
            
            // If local storage has items, merge them on login
            const localData = localStorage.getItem('18smell_cart');
            const localItems = localData ? JSON.parse(localData) : [];
            
            if (localItems.length > 0) {
              const merged = [...dbItems];
              localItems.forEach(localItem => {
                const existingIndex = merged.findIndex(
                  item => item.product._id === localItem.product._id && item.volume === localItem.volume
                );
                if (existingIndex > -1) {
                  merged[existingIndex].quantity += localItem.quantity;
                } else {
                  merged.push(localItem);
                }
              });
              
              // Sync the merged cart back to the database
              const dbPayload = merged.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
                volume: item.volume
              }));
              await cartAPI.update(dbPayload);
              setCartItems(merged);
              localStorage.removeItem('18smell_cart');
            } else {
              setCartItems(dbItems);
            }
          }
        } catch (error) {
          console.error('Error fetching database cart:', error);
        }
      } else {
        // Not logged in: load from local storage
        const localData = localStorage.getItem('18smell_cart');
        setCartItems(localData ? JSON.parse(localData) : []);
      }
    };
    
    fetchDBCart();
  }, [user]);

  // Save/Sync cart to DB or local storage
  const syncCartWithDB = async (items) => {
    if (user) {
      try {
        const dbPayload = items.map(item => ({
          product: item.product._id,
          quantity: item.quantity,
          volume: item.volume
        }));
        await cartAPI.update(dbPayload);
      } catch (error) {
        console.error('Error syncing cart with database:', error);
      }
    } else {
      localStorage.setItem('18smell_cart', JSON.stringify(items));
    }
  };

  const addToCart = (product, quantity = 1, volume = 100) => {
    setCartItems(prevItems => {
      // Unique key combining product ID and selected volume
      const existingItemIndex = prevItems.findIndex(
        item => item.product._id === product._id && item.volume === volume
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems = [...prevItems, { product, quantity, volume }];
      }
      syncCartWithDB(newItems);
      return newItems;
    });
  };

  const removeFromCart = (productId, volume) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => !(item.product._id === productId && item.volume === volume));
      syncCartWithDB(newItems);
      return newItems;
    });
  };

  const updateQuantity = (productId, volume, newQty) => {
    if (newQty < 1) return;
    setCartItems(prevItems => {
      const newItems = prevItems.map(item => {
        if (item.product._id === productId && item.volume === volume) {
          return { ...item, quantity: newQty };
        }
        return item;
      });
      syncCartWithDB(newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    syncCartWithDB([]);
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      if (!item.product) return total;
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

