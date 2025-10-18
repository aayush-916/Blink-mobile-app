// Filename: src/services/authService.js

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// We add 'mobile' as a parameter to this function
export const registerUser = async (name, email, password, mobile) => {
  try {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    const { uid } = userCredential.user;
    
    // We add the 'mobile' field when saving the user to the database
    await firestore().collection('users').doc(uid).set({
      displayName: name,
      email: email,
      mobile: mobile, // <-- The new field
      role: 'customer',
      createdAt: firestore.FieldValue.serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginUser = async (email, password) => {
  try {
    await auth().signInWithEmailAndPassword(email, password);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const logoutUser = () => {
  return auth().signOut();
};