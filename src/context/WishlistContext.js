// Filename: src/context/WishlistContext.js

import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    // Load wishlist from device storage when the app starts
    const loadWishlist = async () => {
      const storedWishlist = await AsyncStorage.getItem('wishlist');
      if (storedWishlist) {
        setWishlistItems(JSON.parse(storedWishlist));
      }
    };
    loadWishlist();
  }, []);

  const toggleWishlist = async (product) => {
    let updatedWishlist;
    const isItemInWishlist = wishlistItems.some(item => item.id === product.id);

    if (isItemInWishlist) {
      // Remove from wishlist
      updatedWishlist = wishlistItems.filter(item => item.id !== product.id);
    } else {
      // Add to wishlist
      updatedWishlist = [...wishlistItems, product];
    }
    
    setWishlistItems(updatedWishlist);
    await AsyncStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  const isItemInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const value = {
    wishlistItems,
    toggleWishlist,
    isItemInWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};