// Filename: src/components/HomeHeader.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useWishlist } from '../context/WishlistContext';
import { COLORS, SIZES, FONTS, Ionicons } from '../styles/global';

const WishlistIconWithBadge = ({ navigation }) => {
    const { wishlistItems } = useWishlist();
    return (
      <TouchableOpacity onPress={() => navigation.navigate('Wishlist')} style={styles.iconButton}>
        <Ionicons name="heart-outline" size={28} color={COLORS.textPrimary} />
        {wishlistItems.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{wishlistItems.length}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
};

const HomeHeader = ({ navigation, onSearchPress }) => {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Blink Shop</Text>
        <View style={styles.headerIcons}>
          {/* Make the search icon a button that calls onSearchPress */}
          <TouchableOpacity style={styles.iconButton} onPress={onSearchPress}>
            <Ionicons name="search-outline" size={28} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={28} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <WishlistIconWithBadge navigation={navigation} />
        </View>
      </View>
    );
  };

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingVertical: SIZES.padding / 1.5,
        paddingTop: Platform.OS === 'android' ? SIZES.padding * 1.5 : SIZES.padding,
        backgroundColor: COLORS.cardBackground,
        borderBottomLeftRadius: SIZES.cardBorderRadius,
        borderBottomRightRadius: SIZES.cardBorderRadius,
        elevation: 8, // More shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
      },
      headerTitle: {
        ...FONTS.h2,
        color: COLORS.textPrimary,
      },
      headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      iconButton: {
        marginLeft: 15,
      },
      badge: {
        position: 'absolute',
        right: -8,
        top: -4,
        backgroundColor: COLORS.error,
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
      },
      badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
      },
});

export default HomeHeader;