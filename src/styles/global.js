// Filename: src/styles/global.js

import Ionicons from 'react-native-vector-icons/Ionicons';
export { Ionicons }; // Export it for use in other components

export const COLORS = {
  primary: '#8E44AD',    // A nice, vibrant purple
  secondary: '#FFC107',  // A contrasting yellow for highlights
  background: '#F0F3F5', // Lighter background
  cardBackground: '#FFFFFF', // White for cards
  textPrimary: '#34495E', // Darker text for titles
  textSecondary: '#7F8C8D', // Lighter text for descriptions/prices
  success: '#27AE60',   // Green for success
  error: '#E74C3C',     // Red for errors
  lightGray: '#ECF0F1', // Very light grey for borders
  shadow: '#000',
};

export const SIZES = {
  padding: 16,
  margin: 10,
  borderRadius: 12,
  cardBorderRadius: 18, // Slightly larger for cards
};

// THIS IS THE OBJECT THAT WAS MISSING
export const FONTS = {
  h1: { fontSize: 30, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 18, fontWeight: '600' },
  body1: { fontSize: 16 },
  body2: { fontSize: 14 },
};