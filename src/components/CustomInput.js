import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../styles/global';

const CustomInput = (props) => {
  return (
    <TextInput
      style={styles.input}
      placeholderTextColor={COLORS.textSecondary}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.lightGray,
    padding: SIZES.padding,
    borderRadius: SIZES.borderRadius,
    marginBottom: SIZES.padding,
    ...FONTS.body1,
    color: COLORS.textPrimary,
  },
});

export default CustomInput;