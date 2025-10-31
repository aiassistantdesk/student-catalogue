import {
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  User,
  UserCredential,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';
import { Platform } from 'react-native';
import { auth, googleProvider } from '../config/firebase';
import { saveTeacherProfile } from './firestore';

/**
 * Sign in with Google using popup (desktop) or redirect (mobile)
 */
export const signInWithGoogle = async (): Promise<UserCredential> => {
  try {
    // On web platform, use popup/redirect
    if (Platform.OS === 'web') {
      // Try popup first (works better on desktop)
      const result = await signInWithPopup(auth, googleProvider);

      // Don't create teacher profile here - let CreateTeacherScreen handle it
      // This prevents Firestore calls before user has set up their profile

      return result;
    } else {
      // On iOS/Android, signInWithPopup is not supported
      // Use redirect flow instead
      await signInWithRedirect(auth, googleProvider);
      throw new Error('redirect'); // Signal that redirect was initiated
    }
  } catch (error: any) {
    // If popup is blocked, fall back to redirect
    if (error.code === 'auth/popup-blocked' || error.code === 'auth/cancelled-popup-request') {
      await signInWithRedirect(auth, googleProvider);
      throw new Error('redirect'); // Signal that redirect was initiated
    }
    throw error;
  }
};

/**
 * Handle redirect result after Google Sign-In redirect
 * Call this on app initialization
 */
export const handleRedirectResult = async (): Promise<UserCredential | null> => {
  try {
    const result = await getRedirectResult(auth);

    // Don't create teacher profile here - let CreateTeacherScreen handle it
    // This prevents Firestore calls before user has set up their profile

    return result;
  } catch (error) {
    console.error('Error handling redirect result:', error);
    throw error;
  }
};

/**
 * Sign out the current user
 */
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

/**
 * Get the current authenticated user
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

/**
 * Subscribe to authentication state changes
 */
export const subscribeToAuthState = (
  callback: (user: User | null) => void
): (() => void) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!auth.currentUser;
};

/**
 * Sign in with Google One Tap using ID token
 * This is called by the OneTapSignIn component after receiving the credential
 */
export const signInWithOneTap = async (idToken: string): Promise<UserCredential> => {
  try {
    // Create a Google credential with the token from One Tap
    const credential = GoogleAuthProvider.credential(idToken);

    // Sign in to Firebase with the credential
    const result = await signInWithCredential(auth, credential);

    return result;
  } catch (error) {
    console.error('Error signing in with One Tap:', error);
    throw error;
  }
};
