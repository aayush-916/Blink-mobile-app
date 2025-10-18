// Filename: src/components/SearchBar.js

import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text, Platform } from 'react-native';
import { COLORS, SIZES, FONTS, Ionicons } from '../styles/global';

const SearchBar = ({ value, onChangeText, onCancel }) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={24} color={COLORS.textSecondary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Search products..."
          placeholderTextColor={COLORS.textSecondary}
          value={value}
          onChangeText={onChangeText}
          autoFocus={true}
        />
      </View>
      <TouchableOpacity onPress={onCancel}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.padding / 2,
    paddingTop: Platform.OS === 'android' ? SIZES.padding * 1.5 : SIZES.padding,
    backgroundColor: COLORS.cardBackground,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: SIZES.borderRadius,
    paddingHorizontal: SIZES.padding / 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: COLORS.textPrimary,
    paddingVertical: 12, // <-- Increased this value to make the box taller
    fontSize: 18,        // <-- Increased this value to make the text larger
  },
  cancelText: {
    ...FONTS.h3,
    color: COLORS.primary,
    marginLeft: SIZES.margin,
  },
});

export default SearchBar;