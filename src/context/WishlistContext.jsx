import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { wishlistAPI } from '../services/api';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize/reset wishlist state when user changes, but do NOT fetch from DB automatically
  useEffect(() => {
    setIsLoaded(false);
    if (!user) {
      const localData = localStorage.getItem('18smell_wishlist');
      setWishlist(localData ? JSON.parse(localData) : []);
    }
  }, [user]);

  // Fetch wishlist from database explicitly
  const fetchWishlist = async () => {
    if (user) {
      try {
        const response = await wishlistAPI.get();
        if (response.success && response.data) {
          const dbProducts = response.data.products || [];
          
          // If local storage has items, merge them
          const localData = localStorage.getItem('18smell_wishlist');
          const localProducts = localData ? JSON.parse(localData) : [];
          
          let merged = [...dbProducts];
          if (localProducts.length > 0) {
            localProducts.forEach(localProd => {
              const exists = merged.some(item => item._id === localProd._id);
              if (!exists) {
                merged.push(localProd);
              }
            });
            
            // Sync merged back to the database
            const dbPayload = merged.map(item => item._id);
            await wishlistAPI.update(dbPayload);
            localStorage.removeItem('18smell_wishlist');
          }
          setWishlist(merged);
          setIsLoaded(true);
          return merged;
        }
      } catch (error) {
        console.error('Error fetching database wishlist:', error);
      }
    } else {
      const localData = localStorage.getItem('18smell_wishlist');
      const items = localData ? JSON.parse(localData) : [];
      setWishlist(items);
      setIsLoaded(true);
      return items;
    }
  };

  // Sync wishlist to DB or local storage
  const syncWishlistWithDB = async (items) => {
    if (user) {
      try {
        const dbPayload = items.map(item => item._id);
        await wishlistAPI.update(dbPayload);
      } catch (error) {
        console.error('Error syncing wishlist with database:', error);
      }
    } else {
      localStorage.setItem('18smell_wishlist', JSON.stringify(items));
    }
  };

  const toggleWishlist = async (product) => {
    let currentWishlist = wishlist;
    if (user && !isLoaded) {
      const fetched = await fetchWishlist();
      if (fetched) {
        currentWishlist = fetched;
      }
    }
    
    const exists = currentWishlist.some((item) => item._id === product._id);
    let newWishlist;
    if (exists) {
      newWishlist = currentWishlist.filter((item) => item._id !== product._id);
    } else {
      newWishlist = [...currentWishlist, product];
    }
    setWishlist(newWishlist);
    syncWishlistWithDB(newWishlist);
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  const removeFromWishlist = async (productId) => {
    let currentWishlist = wishlist;
    if (user && !isLoaded) {
      const fetched = await fetchWishlist();
      if (fetched) {
        currentWishlist = fetched;
      }
    }
    
    const newWishlist = currentWishlist.filter((item) => item._id !== productId);
    setWishlist(newWishlist);
    syncWishlistWithDB(newWishlist);
  };

  const clearWishlist = () => {
    const newWishlist = [];
    setWishlist(newWishlist);
    syncWishlistWithDB(newWishlist);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, fetchWishlist, toggleWishlist, isInWishlist, removeFromWishlist, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
