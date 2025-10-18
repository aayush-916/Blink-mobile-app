// Filename: src/screens/main/ProductDetailScreen.js

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';
import { useCart } from '../../context/CartContext';
import CustomButton from '../../components/CustomButton';
import { COLORS, FONTS, SIZES } from '../../styles/global';

const ProductDetailScreen = () => {
  const route = useRoute();
  const { productId } = route.params; // Get the productId passed from the HomeScreen
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const documentSnapshot = await firestore()
          .collection('products')
          .doc(productId)
          .get();

        if (documentSnapshot.exists) {
          setProduct({ id: documentSnapshot.id, ...documentSnapshot.data() });
        } else {
          console.log('No such document!');
        }
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Product not found.</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Success!', `${product.name} has been added to your cart.`);
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="contain" />
        <View style={styles.detailsContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <CustomButton title="Add to Cart" onPress={handleAddToCart} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.lightGray,
  },
  detailsContainer: {
    padding: SIZES.padding * 1.5,
  },
  name: {
    ...FONTS.h1,
    color: COLORS.textPrimary,
    marginVertical: SIZES.margin,
  },
  price: {
    ...FONTS.h2,
    color: COLORS.primary,
    marginBottom: SIZES.padding,
  },
  description: {
    ...FONTS.body1,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  buttonContainer: {
    padding: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    backgroundColor: COLORS.cardBackground,
  },
  errorText: {
    ...FONTS.h3,
    color: COLORS.error,
  }
});

export default ProductDetailScreen;