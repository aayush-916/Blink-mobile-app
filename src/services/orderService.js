// Filename: src/services/orderService.js

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

export const placeOrder = async (cartItems, totalAmount, paymentMethod, shippingAddress, paymentDetails = null) => {
  const currentUser = auth().currentUser;
  if (!currentUser) {
    return { success: false, error: 'User not logged in.' };
  }

  const orderData = {
    userId: currentUser.uid,
    items: cartItems.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      imageUrl: item.imageUrl,
    })),
    totalAmount: totalAmount,
    paymentMethod: paymentMethod,
    shippingAddress: shippingAddress,
    status: paymentMethod === 'COD' ? 'Pending' : 'Paid', // Set status to 'Paid' for online payments
    createdAt: firestore.FieldValue.serverTimestamp(),
    paymentDetails: paymentDetails, // Save payment details
  };

  try {
    const docRef = await firestore().collection('orders').add(orderData);
    return { success: true, orderId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};