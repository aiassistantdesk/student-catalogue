import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
// Uses environment variables when available, falls back to hardcoded values for development
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyDs-KDIQFWZoYg3jJf5CG0Z1vrfzbDdSjo",
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "student-catalogue.firebaseapp.com",
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "student-catalogue",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "student-catalogue.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "1091135643119",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:1091135643119:web:41e613c8ab1de2595eea1a",
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-2FR9D26R9M"
};

// Google Client ID for One Tap Sign-In
// This is the Web Client ID from your Google Cloud Console
export const GOOGLE_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID || "1091135643119-b3ht0dkmp4tbi6qr3g43df2s0bgcdau6.apps.googleusercontent.com";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Google Auth Provider for OAuth
export const googleProvider = new GoogleAuthProvider();

export default app;
