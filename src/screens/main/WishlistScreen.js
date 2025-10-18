// Filename: src/screens/main/WishlistScreen.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useWishlist } from '../../context/WishlistContext';
import ProductCard from '../../components/ProductCard'; // We can reuse our ProductCard!
import { COLORS, FONTS, SIZES } from '../../styles/global';

const WishlistScreen = ({ navigation }) => {
  const { wishlistItems } = useWishlist();

  return (
    <View style={styles.container}>
      {wishlistItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your wishlist is empty.</Text>
        </View>
      ) : (
        <FlatList
          data={wishlistItems}
          renderItem={({ item }) => (
            // Note: We are not passing cart/wishlist functions here
            // because we typically don't add items from the wishlist page itself.
            <ProductCard product={item} />
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.flatListContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    ...FONTS.h3,
    color: COLORS.textSecondary,
  },
  flatListContent: {
    padding: SIZES.padding / 2,
  },
  row: {
    flex: 1,
    justifyContent: 'space-around',
  },
});

export default WishlistScreen;