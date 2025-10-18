// Filename: src/components/CartIcon.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { Ionicons, COLORS, FONTS } from '../styles/global';

const CartIcon = ({ onPress }) => {
  const { cartItems } = useCart();
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Ionicons name="cart-outline" size={28} color={COLORS.textPrimary} />{' '}
      {itemCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}> {itemCount} </Text>{' '}
        </View>
      )}{' '}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 5,
  },
  badge: {
    position: 'absolute',
    right: -6,
    top: -3,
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
export default CartIcon;
