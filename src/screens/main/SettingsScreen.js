import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Platform } from 'react-native';
import { logoutUser } from '../../services/authService';
import { COLORS, SIZES, FONTS, Ionicons } from '../../styles/global';

const SettingsScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Orders')}>
        <Ionicons name="receipt-outline" size={24} color={COLORS.primary} />
        <Text style={styles.menuText}>My Orders</Text>
        <Ionicons name="chevron-forward-outline" size={22} color={COLORS.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={logoutUser}>
        <Ionicons name="log-out-outline" size={24} color={COLORS.error} />
        <Text style={[styles.menuText, { color: COLORS.error }]}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: SIZES.padding,
    backgroundColor: COLORS.background,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.cardBackground,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  menuText: {
    ...FONTS.h3,
    color: COLORS.textPrimary,
    marginLeft: SIZES.padding,
    flex: 1,
  },
});

export default SettingsScreen;