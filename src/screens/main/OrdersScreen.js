// Filename: src/screens/main/OrdersScreen.js

import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, Image, Alert } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { COLORS, SIZES, FONTS } from '../../styles/global';

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = auth().currentUser?.uid;
    if (!userId) {
      setLoading(false);
      return;
    }

    const subscriber = firestore()
      .collection('orders')
      .where('userId', '==', userId)
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        querySnapshot => {
          const ordersList = [];
          if (querySnapshot) {
            querySnapshot.forEach(doc => {
              ordersList.push({ id: doc.id, ...doc.data() });
            });
          }
          setOrders(ordersList);
          setLoading(false);
        },
        error => {
          console.error("Firestore Orders Error: ", error);
          Alert.alert("Error", "Could not fetch your orders.");
          setLoading(false);
        }
      );

    return () => subscriber();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color={COLORS.primary} style={{ flex: 1 }} />;
  }

  const renderItem = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.orderId}>Order ID: {item.id}</Text>
        <Text style={styles.orderDate}>
          {item.createdAt ? new Date(item.createdAt.seconds * 1000).toLocaleDateString() : 'N/A'}
        </Text>
      </View>

      {item.items.map(product => (
        <View key={product.productId} style={styles.productItem}>
          <Image source={{ uri: product.imageUrl }} style={styles.productImage} />
          <View style={styles.productDetails}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productQuantity}>Quantity: {product.quantity}</Text>
          </View>
        </View>
      ))}

      <View style={styles.cardFooter}>
        <Text style={styles.totalAmount}>Total: ₹{item.totalAmount.toFixed(2)}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>You haven't placed any orders yet.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: SIZES.padding }}
        />
      )}
    </View>
  );
};

const getStatusColor = (status) => {
  switch (status) {
    case 'Pending': return '#f0ad4e';
    case 'Paid': return '#0275d8';
    case 'Shipped': return '#5cb85c';
    case 'Delivered': return '#34495E';
    default: return '#777';
  }
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { ...FONTS.h3, color: COLORS.textSecondary },
  orderCard: { backgroundColor: COLORS.cardBackground, borderRadius: SIZES.borderRadius, marginBottom: SIZES.padding, padding: SIZES.padding, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingBottom: SIZES.margin, marginBottom: SIZES.margin, borderBottomWidth: 1, borderBottomColor: COLORS.lightGray },
  orderId: { ...FONTS.body2, color: COLORS.textPrimary, fontWeight: 'bold' },
  orderDate: { ...FONTS.body2, color: COLORS.textSecondary },
  productItem: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.margin },
  productImage: { width: 50, height: 50, borderRadius: SIZES.borderRadius / 2, backgroundColor: COLORS.lightGray },
  productDetails: { flex: 1, marginLeft: SIZES.margin },
  productName: { ...FONTS.body1, color: COLORS.textPrimary },
  productQuantity: { ...FONTS.body2, color: COLORS.textSecondary },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: SIZES.margin, marginTop: SIZES.margin, borderTopWidth: 1, borderTopColor: COLORS.lightGray },
  totalAmount: { ...FONTS.h3, color: COLORS.textPrimary },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: SIZES.borderRadius },
  statusText: { ...FONTS.body2, color: 'white', fontWeight: 'bold' },
});

export default OrdersScreen;