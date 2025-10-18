// Filename: src/screens/main/HomeScreen.js

import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, StatusBar, TouchableOpacity, Image, Dimensions } from 'react-native';
import firestore from '@react-native-firebase/firestore';

import HomeHeader from '../../components/HomeHeader';
import SearchBar from '../../components/SearchBar';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { COLORS, SIZES, FONTS, Ionicons } from '../../styles/global';

const { height: screenHeight } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const subscriber = firestore()
      .collection('products')
      .orderBy('createdAt', 'desc')
      .onSnapshot(querySnapshot => {
        const productsArray = [];
        querySnapshot.forEach(documentSnapshot => {
          productsArray.push({
            id: documentSnapshot.id,
            ...documentSnapshot.data(),
          });
        });
        setProducts(productsArray);
        setFilteredProducts(productsArray);
        setLoading(false);
      }, error => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });

    return () => subscriber();
  }, []);

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchQuery, products]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      {isSearchVisible ? (
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onCancel={() => {
            setIsSearchVisible(false);
            setSearchQuery('');
          }}
        />
      ) : (
        <HomeHeader
          navigation={navigation}
          onSearchPress={() => setIsSearchVisible(true)}
        />
      )}

      <FlatList
        data={filteredProducts}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            onAddPress={() => addToCart(item)}
          />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.flatListContent}
        ListHeaderComponent={
          <>
            <Image
              source={require('../../assets/img1.png')}
              style={styles.bannerImage}
            />
            <View style={styles.recommendationHeader}>
              <Text style={styles.recommendationTitle}>Recommendation</Text>
              <TouchableOpacity>
                <Ionicons name="grid-outline" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerImage: {
    width: '95%',
    height: screenHeight * 0.22, // <-- Set to 15% of screen height
    borderRadius: SIZES.cardBorderRadius,
    alignSelf: 'center',
    marginVertical: SIZES.padding,
  },
  recommendationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding,
  },
  recommendationTitle: {
    ...FONTS.h3,
    color: COLORS.textPrimary,
  },
  flatListContent: {
    paddingHorizontal: SIZES.padding - SIZES.margin / 2,
    paddingBottom: SIZES.padding * 3,
  },
  row: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    ...FONTS.h3,
    color: COLORS.textSecondary,
  },
});

export default HomeScreen;