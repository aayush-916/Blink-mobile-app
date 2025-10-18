// Filename: src/screens/auth/RegisterScreen.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { registerUser } from '../../services/authService';
import { COLORS, FONTS, SIZES } from '../../styles/global';

const RegisterScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState(''); // <-- 1. This line creates the 'mobile' variable
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password || !mobile) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError('');
    // 3. This line passes the 'mobile' variable to the function
    const result = await registerUser(name, email, password, mobile); 
    if (!result.success) {
      setError(result.error);
    }
    // On success, the AppNavigator will automatically log the user in
    setLoading(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <Text style={styles.subtitle}>Start your shopping journey</Text>

      <CustomInput value={name} onChangeText={setName} placeholder="Full Name" />
      <CustomInput value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
      
      {/* 2. This is the input field that uses the 'mobile' variable */}
      <CustomInput 
        value={mobile} 
        onChangeText={setMobile} 
        placeholder="Mobile Number" 
        keyboardType="phone-pad" 
        maxLength={10}
      />
      
      <CustomInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <CustomButton title="Register" onPress={handleRegister} loading={loading} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>
          Already have an account? <Text style={styles.link}>Login</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: SIZES.padding * 2,
        backgroundColor: COLORS.background,
      },
      title: {
        ...FONTS.h1,
        color: COLORS.textPrimary,
        textAlign: 'center',
      },
      subtitle: {
        ...FONTS.body1,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SIZES.padding * 2,
      },
      errorText: {
        color: COLORS.error,
        marginBottom: SIZES.margin,
        textAlign: 'center',
        ...FONTS.body2,
      },
      linkText: {
        ...FONTS.body2,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: SIZES.padding,
      },
      link: {
        color: COLORS.primary,
        fontWeight: 'bold',
      },
});

export default RegisterScreen;