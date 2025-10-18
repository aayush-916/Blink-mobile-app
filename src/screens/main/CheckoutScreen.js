// Filename: src/screens/main/CheckoutScreen.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useCart } from '../../context/CartContext';
import { COLORS, FONTS, SIZES, Ionicons } from '../../styles/global';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { placeOrder } from '../../services/orderService';
import RazorpayCheckout from 'react-native-razorpay';
import auth from '@react-native-firebase/auth';

// ⚠️ PASTE YOUR RAZORPAY KEY ID HERE
const RAZORPAY_KEY_ID = "rzp_test_RS9MStDzwj94Az";

const CheckoutScreen = ({ navigation }) => {
  const { cartItems, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [loading, setLoading] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleFinalCheckout = async () => {
    if (!name || !mobile || !address || !pinCode) {
      Alert.alert('Error', 'Please fill in all the shipping details.');
      return;
    }
    
    setLoading(true);
    if (paymentMethod === 'COD') {
      await placeOrderAndNavigate('Cash on Delivery');
    } else {
      startOnlinePayment();
    }
    setLoading(false);
  };

  const startOnlinePayment = () => {
    const user = auth().currentUser;
    const options = {
      description: 'Payment for your order',
      image: 'https://your-logo.png', // Optional: Add a link to your logo
      currency: 'INR',
      key: RAZORPAY_KEY_ID,
      amount: total * 100, // Amount in paise
      name: 'Blink App',
      prefill: {
        email: user.email,
        contact: mobile,
        name: name,
      },
      theme: { color: COLORS.primary },
    };

    RazorpayCheckout.open(options)
      .then(async (data) => {
        console.log(`Success: Payment ID = ${data.razorpay_payment_id}`);
        const paymentDetails = { paymentId: data.razorpay_payment_id };
        await placeOrderAndNavigate('Online (Paid)', paymentDetails);
      })
      .catch((error) => {
        console.log(`Error: ${error.code} | ${error.description}`);
        Alert.alert('Payment Failed', 'Your payment was not successful. Please try again.');
      });
  };

  const placeOrderAndNavigate = async (method, paymentDetails = null) => {
    const shippingAddress = { name, mobile, address, pinCode };
    setLoading(true);
    const result = await placeOrder(cartItems, total, method, shippingAddress, paymentDetails);
    setLoading(false);

    if (result.success) {
      Alert.alert('Success!', 'Your order has been placed successfully.');
      clearCart();
      // Navigate to the Home Tab after a successful order
      navigation.navigate('HomeTab');
    } else {
      Alert.alert('Error placing order', result.error);
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.header}>Shipping Details</Text>
        <CustomInput placeholder="Full Name" value={name} onChangeText={setName} />
        <CustomInput placeholder="Mobile Number" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
        <CustomInput placeholder="Full Address (House No, Street, Landmark)" value={address} onChangeText={setAddress} multiline />
        <CustomInput placeholder="PIN Code" value={pinCode} onChangeText={setPinCode} keyboardType="numeric" />
  
        <Text style={styles.header}>Payment Method</Text>
        <View style={styles.paymentContainer}>
          <TouchableOpacity style={[styles.paymentOption, paymentMethod === 'COD' && styles.selectedOption]} onPress={() => setPaymentMethod('COD')}>
            <Ionicons name={paymentMethod === 'COD' ? 'radio-button-on' : 'radio-button-off'} size={24} color={COLORS.primary} />
            <Text style={styles.paymentText}>Cash on Delivery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.paymentOption, paymentMethod === 'ONLINE' && styles.selectedOption]} onPress={() => setPaymentMethod('ONLINE')}>
            <Ionicons name={paymentMethod === 'ONLINE' ? 'radio-button-on' : 'radio-button-off'} size={24} color={COLORS.primary} />
            <Text style={styles.paymentText}>Pay Online (Card, UPI, etc)</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.totalRow}>
                <Text style={styles.totalText}>Total Amount:</Text>
                <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
            </View>
        </View>
  
        <CustomButton
  title="Place Order"
  loading={loading}
  onPress={handleFinalCheckout}
  style={{ marginBottom: 15 }}
/>
      </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background, padding: SIZES.padding },
    header: { ...FONTS.h2, color: COLORS.textPrimary, marginBottom: SIZES.padding, marginTop: SIZES.margin },
    paymentContainer: { backgroundColor: COLORS.cardBackground, borderRadius: SIZES.borderRadius, padding: SIZES.padding / 2, marginBottom: SIZES.padding * 2 },
    paymentOption: { flexDirection: 'row', alignItems: 'center', padding: SIZES.padding, borderWidth: 1, borderColor: COLORS.lightGray, borderRadius: SIZES.borderRadius, marginBottom: SIZES.margin },
    selectedOption: { borderColor: COLORS.primary, backgroundColor: '#F3E5F5' },
    paymentText: { ...FONTS.h3, color: COLORS.textPrimary, marginLeft: SIZES.margin },
    summaryContainer: { marginBottom: SIZES.padding * 2, padding: SIZES.padding, backgroundColor: COLORS.cardBackground, borderRadius: SIZES.borderRadius },
    summaryTitle: { ...FONTS.h3, color: COLORS.textPrimary, marginBottom: SIZES.margin },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalText: { ...FONTS.h3, color: COLORS.textPrimary },
    totalAmount: { ...FONTS.h2, color: COLORS.primary }
});

export default CheckoutScreen;