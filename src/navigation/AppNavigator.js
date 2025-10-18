// Filename: src/navigation/AppNavigator.js

import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import auth from '@react-native-firebase/auth';
import CheckoutScreen from '../screens/main/CheckoutScreen';

import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductDetailScreen from '../screens/main/ProductDetailScreen'; // <-- Import the new screen

// Import all screens
import HomeScreen from '../screens/main/HomeScreen';
import CartScreen from '../screens/main/CartScreen';
import SettingsScreen from '../screens/main/SettingsScreen';
import OrdersScreen from '../screens/main/OrdersScreen';
import WishlistScreen from '../screens/main/WishlistScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

import { Ionicons, COLORS } from '../styles/global';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- Wishlist Icon with Badge for the Header ---
const WishlistIconWithBadge = ({ navigation }) => {
  const { wishlistItems } = useWishlist();
  return (
    <TouchableOpacity onPress={() => navigation.navigate('Wishlist')} style={{ marginRight: 15 }}>
      <Ionicons name="heart-outline" size={28} color={COLORS.textPrimary} />
      {wishlistItems.length > 0 && (
        <View style={{ position: 'absolute', right: -6, top: -3, backgroundColor: COLORS.error, borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}>{wishlistItems.length}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};


// --- A Stack for the Home Screen to hold the Wishlist screen ---
const HomeStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="HomePage" 
      component={HomeScreen}
      options={{
        headerShown: false, // <-- THIS IS THE IMPORTANT CHANGE
      }}
    />
    <Stack.Screen 
      name="Wishlist" 
      component={WishlistScreen}
      options={{ title: 'My Wishlist' }}
    />
    
    <Stack.Screen
      name="ProductDetail"
      component={ProductDetailScreen}
      options={({ route }) => ({
        title: '', // We can set the title dynamically later if we want
        headerBackTitleVisible: false, // Hides "Back" text on iOS
        headerTintColor: COLORS.textPrimary,
      })}
    />
  </Stack.Navigator>
);

// This stack contains screens accessible from the Settings tab
const SettingsStack = () => (
    <Stack.Navigator>
      <Stack.Screen name="SettingsPage" component={SettingsScreen} options={{ title: 'Settings' }}/>
      <Stack.Screen name="Orders" component={OrdersScreen} options={{ title: 'My Orders' }}/>
    </Stack.Navigator>
);

const CartStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="CartPage" component={CartScreen} options={{ headerShown: false }}/>
    <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Complete Your Order' }}/>
  </Stack.Navigator>
);

// This is the main app shown after login, with the bottom tabs
const AppTabs = () => {
  const { cartItems } = useCart();
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'CartTab') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'SettingsTab') {
            iconName = focused ? 'settings' : 'settings-outline';
          }
          return <Ionicons name={iconName} size={30} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        headerShown: false,
        tabBarShowLabel: false, // --- CHANGE 2: Remove the icon name/label ---
        tabBarStyle: { // Optional: Add some style to the tab bar
            height: 60,
            paddingTop: 5,}
      })}>
      <Tab.Screen 
        name="HomeTab" 
        component={HomeStack} 
        options={{ title: 'Home' }} 
      />
      <Tab.Screen 
        name="CartTab" 
        component={CartStack} 
        options={{ 
          title: 'Cart',
          tabBarBadge: cartItemCount > 0 ? cartItemCount : null,
        }}
      />
      <Tab.Screen 
        name="SettingsTab" 
        component={SettingsStack} 
        options={{ title: 'Settings' }}
      />
    </Tab.Navigator>
  );
};

// This stack contains the login and register screens
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

// This is the main navigator that decides whether to show login or the main app
const AppNavigator = () => {
    const [user, setUser] = useState(null);
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(user => {
            setUser(user);
            if (initializing) {
                setInitializing(false);
            }
        });
        return subscriber; // unsubscribe on unmount
    }, [initializing]);

    if (initializing) return null; // or a loading spinner

    return (
        <NavigationContainer>
            {user ? <AppTabs /> : <AuthStack />}
        </NavigationContainer>
    );
};

export default AppNavigator;