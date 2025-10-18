// Filename: src/screens/main/CartScreen.js

import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { useCart } from '../../context/CartContext';
import { COLORS, FONTS, SIZES, Ionicons } from '../../styles/global';
import CustomButton from '../../components/CustomButton';

const CartScreen = ({ navigation }) => {
  // Get the new functions from the context
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.itemPrice}>₹{item.price.toFixed(2)}</Text>
        {/* --- NEW: Quantity Controls --- */}
        <View style={styles.quantityContainer}>
          <TouchableOpacity style={styles.quantityButton} onPress={() => decreaseQuantity(item.id)}>
            <Ionicons name="remove-circle" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity style={styles.quantityButton} onPress={() => increaseQuantity(item.id)}>
            <Ionicons name="add-circle" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.trashIcon}>
        <Ionicons name="trash-outline" size={24} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Cart</Text>
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={{ paddingBottom: SIZES.padding }}
          />
          <View style={styles.summaryContainer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalText}>Total:</Text>
              <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
            </View>
            {/* --- UPDATED: Navigate to Checkout screen --- */}
            <CustomButton title="Proceed to Checkout" onPress={() => navigation.navigate('Checkout')} />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  // ... (container, header, emptyContainer, emptyText styles are the same)
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { ...FONTS.h2, padding: SIZES.padding, color: COLORS.textPrimary },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { ...FONTS.h3, color: COLORS.textSecondary },
  itemContainer: { flexDirection: 'row', backgroundColor: COLORS.cardBackground, marginBottom: SIZES.margin, padding: SIZES.padding, borderRadius: SIZES.borderRadius, marginHorizontal: SIZES.padding, alignItems: 'center' },
  itemImage: { width: 80, height: 80, borderRadius: SIZES.borderRadius },
  itemDetails: { flex: 1, marginLeft: SIZES.margin },
  itemName: { ...FONTS.h3, color: COLORS.textPrimary },
  itemPrice: { ...FONTS.body1, color: COLORS.primary, fontWeight: 'bold', marginVertical: 4 },
  trashIcon: { padding: SIZES.padding / 2 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: SIZES.margin / 2 },
  quantityButton: { padding: 4 },
  quantityText: { ...FONTS.h3, color: COLORS.textPrimary, marginHorizontal: SIZES.margin },
  summaryContainer: { padding: SIZES.padding, borderTopWidth: 1, borderTopColor: COLORS.lightGray, backgroundColor: COLORS.cardBackground },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.margin },
  totalText: { ...FONTS.h3, color: COLORS.textSecondary },
  totalAmount: { ...FONTS.h2, color: COLORS.textPrimary }
});

export default CartScreen;