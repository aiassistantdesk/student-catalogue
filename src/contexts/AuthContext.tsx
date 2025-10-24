import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  getAuthSession,
  saveAuthSession,
  clearAuthSession,
  verifyCredentials,
  createUserAccount,
  isProfileComplete,
  AuthSession,
} from '../utils/storage';
import { signInWithGoogle, signOutUser, subscribeToAuthState } from '../services/auth';
import type { User } from 'firebase/auth';

interface AuthContextType {
  email: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isProfileComplete: boolean;
  firebaseUser: User | null;
  login: (email: string, password: string, rememberMe: boolean) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  createAccount: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  checkProfileCompletion: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [email, setEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [profileComplete, setProfileComplete] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    checkSession();
  }, []);

  // Subscribe to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = subscribeToAuthState((user) => {
      setFirebaseUser(user);
      if (user && user.email) {
        // If Firebase user exists, sync with local state
        setEmail(user.email);
        checkProfileCompletionForUser(user.email);
      }
    });

    return () => unsubscribe();
  }, []);

  const checkProfileCompletionForUser = async (userEmail: string) => {
    try {
      const complete = await isProfileComplete(userEmail);
      setProfileComplete(complete);
    } catch (err) {
      console.error('Error checking profile completion:', err);
      setProfileComplete(false);
    }
  };

  const checkSession = async () => {
    try {
      setIsLoading(true);
      const session = await getAuthSession();

      if (session && session.rememberMe) {
        setEmail(session.email);
        const complete = await isProfileComplete(session.email);
        setProfileComplete(complete);
      } else if (!firebaseUser) {
        // Only clear email if there's no Firebase user
        setEmail(null);
        setProfileComplete(false);
      }
    } catch (err) {
      console.error('Error checking session:', err);
      if (!firebaseUser) {
        setEmail(null);
        setProfileComplete(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const createAccount = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      setError(null);
      setIsLoading(true);

      // Create account
      const result = await createUserAccount(email, password);

      if (!result.success) {
        setError(result.error || 'Failed to create account');
        return { success: false, error: result.error };
      }

      // Auto-login after account creation (always remember)
      await saveAuthSession(email, true);
      setEmail(email);

      // Profile is not complete yet (needs to go to Teacher Setup)
      setProfileComplete(false);

      return { success: true };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to create account';
      setError(errorMsg);
      console.error('Create account error:', err);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string, rememberMe: boolean): Promise<{ success: boolean; error?: string }> => {
    try {
      setError(null);
      setIsLoading(true);

      // Verify credentials
      const result = await verifyCredentials(email, password);

      if (!result.success) {
        setError(result.error || 'Failed to login');
        return { success: false, error: result.error };
      }

      // Save session
      await saveAuthSession(email, rememberMe);
      setEmail(email);

      // Check if profile is complete
      const complete = await isProfileComplete(email);
      setProfileComplete(complete);

      return { success: true };
    } catch (err: any) {
      const errorMsg = err.message || 'Failed to login';
      setError(errorMsg);
      console.error('Login error:', err);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      setError(null);
      setIsLoading(true);

      const result = await signInWithGoogle();

      if (result.user && result.user.email) {
        // Save session for "remember me"
        await saveAuthSession(result.user.email, true);
        setEmail(result.user.email);
        setFirebaseUser(result.user);

        // Check if profile is complete
        const complete = await isProfileComplete(result.user.email);
        setProfileComplete(complete);

        return { success: true };
      }

      return { success: false, error: 'Failed to get user information' };
    } catch (err: any) {
      if (err.message === 'redirect') {
        // Redirect was initiated, this is not an error
        return { success: true };
      }
      const errorMsg = err.message || 'Failed to sign in with Google';
      setError(errorMsg);
      console.error('Google sign-in error:', err);
      return { success: false, error: errorMsg };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setError(null);
      // Clear local session
      await clearAuthSession();
      // Sign out from Firebase if user is signed in
      if (firebaseUser) {
        await signOutUser();
      }
      setEmail(null);
      setFirebaseUser(null);
      setProfileComplete(false);
    } catch (err: any) {
      setError(err.message || 'Failed to logout');
      console.error('Logout error:', err);
    }
  };

  const checkProfileCompletion = async () => {
    if (email) {
      const complete = await isProfileComplete(email);
      setProfileComplete(complete);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        email,
        isAuthenticated: !!email || !!firebaseUser,
        isLoading,
        isProfileComplete: profileComplete,
        firebaseUser,
        login,
        loginWithGoogle,
        createAccount,
        logout,
        checkProfileCompletion,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
