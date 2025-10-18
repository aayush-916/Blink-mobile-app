// Filename: src/components/ProductCard.js

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { useWishlist } from '../context/WishlistContext'; // Import wishlist context
import { COLORS, SIZES, FONTS, Ionicons } from '../styles/global';

const { width } = Dimensions.get('window');
const cardWidth = (width - (SIZES.padding * 3)) / 2;

const ProductCard = ({ product, onPress, onAddPress }) => { // Removed onWishlistPress
  const { toggleWishlist, isItemInWishlist } = useWishlist(); // Get wishlist functions
  const isWishlisted = isItemInWishlist(product.id); // Check if this product is wishlisted

  return (
    <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
      {/* Wishlist Icon */}
      <TouchableOpacity style={styles.wishlistIcon} onPress={() => toggleWishlist(product)}>
        <Ionicons 
          name={isWishlisted ? "heart" : "heart-outline"} // Change icon based on state
          size={20} 
          color={isWishlisted ? COLORS.error : COLORS.textSecondary} // Change color based on state
        />
      </TouchableOpacity>

      <View style={styles.imageContainer}>
        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="contain" />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceBuyContainer}>
          <Text style={styles.price}>₹{product.price ? product.price.toFixed(2) : '0.00'}</Text>
          <TouchableOpacity style={styles.addButton} onPress={onAddPress}>
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: cardWidth,
    backgroundColor: COLORS.cardBackground,
    borderRadius: SIZES.cardBorderRadius,
    marginHorizontal: SIZES.margin / 2, // Use half margin for spacing
    marginBottom: SIZES.padding,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  wishlistIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 15,
    padding: 5,
  },
  imageContainer: {
    width: '100%',
    height: cardWidth * 0.7,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderTopLeftRadius: SIZES.cardBorderRadius,
    borderTopRightRadius: SIZES.cardBorderRadius,
    padding: SIZES.padding / 2,
  },
  image: {
    width: '80%',
    height: '80%',
  },
  infoContainer: {
    padding: SIZES.padding / 1.5,
  },
  name: {
    ...FONTS.body2,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  priceBuyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  price: {
    ...FONTS.h3,
    color: COLORS.primary,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  addButtonText: {
    color: COLORS.cardBackground,
    ...FONTS.body2,
    fontWeight: 'bold',
  },
});

export default ProductCard;