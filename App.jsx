// Filename: App.js (or App.tsx)

import React from 'react';
import { StyleSheet, StatusBar } from 'react-native';
// --- CHANGE 1: Import from the correct library ---
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { CartProvider } from './src/context/CartContext';
import { WishlistProvider } from './src/context/WishlistContext';
import { COLORS } from './src/styles/global';

const App = () => {
  return (
    // --- CHANGE 2: Wrap the entire app in SafeAreaProvider ---
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.cardBackground} />
        <WishlistProvider>
          <CartProvider>
            <AppNavigator />
          </CartProvider>
        </WishlistProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});

export default App;