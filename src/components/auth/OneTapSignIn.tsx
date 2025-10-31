import React, { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth, GOOGLE_CLIENT_ID } from '../../config/firebase';
import { toast } from '../ui/Toast';

interface OneTapSignInProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
  disabled?: boolean;
}

// Extend Window interface to include google
declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: any) => void;
          prompt: (callback?: (notification: any) => void) => void;
          cancel: () => void;
        };
      };
    };
  }
}

/**
 * OneTapSignIn - Google One Tap Sign-In Component
 *
 * This component shows the Google One Tap prompt automatically when mounted.
 * It only works on web platform (Platform.OS === 'web').
 *
 * Features:
 * - Auto-shows One Tap prompt on mount
 * - Loads Google Identity Services script dynamically
 * - Integrates directly with Firebase Auth
 * - Shows toast notifications for success/error
 *
 * Usage:
 * ```tsx
 * <OneTapSignIn
 *   onSuccess={() => console.log('Signed in!')}
 *   onError={(error) => console.error(error)}
 * />
 * ```
 */
export const OneTapSignIn: React.FC<OneTapSignInProps> = ({
  onSuccess,
  onError,
  disabled = false,
}) => {
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    // One Tap only works on web
    if (Platform.OS !== 'web' || disabled) {
      return;
    }

    const loadGoogleScript = () => {
      // Check if script already exists
      if (scriptLoadedRef.current || document.getElementById('google-gsi-script')) {
        initializeOneTap();
        return;
      }

      // Load the Google Identity Services script
      const script = document.createElement('script');
      script.id = 'google-gsi-script';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        scriptLoadedRef.current = true;
        initializeOneTap();
      };
      script.onerror = () => {
        console.error('Failed to load Google Identity Services script');
        onError?.('Failed to load Google Sign-In');
      };
      document.head.appendChild(script);
    };

    const initializeOneTap = () => {
      if (!window.google?.accounts?.id) {
        console.error('Google Identity Services not loaded');
        return;
      }

      try {
        // Initialize Google One Tap
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
          auto_select: true,
          cancel_on_tap_outside: true,
        });

        // Display the One Tap prompt
        // Add a small delay to ensure DOM is ready
        setTimeout(() => {
          window.google.accounts.id.prompt((notification: any) => {
            if (notification.isNotDisplayed()) {
              console.log('One Tap prompt was not displayed');
            }
            if (notification.isSkippedMoment()) {
              console.log('One Tap was skipped');
            }
          });
        }, 500);
      } catch (error) {
        console.error('Error initializing One Tap:', error);
        onError?.('Failed to initialize One Tap');
      }
    };

    const handleCredentialResponse = async (response: any) => {
      try {
        if (!response.credential) {
          throw new Error('No credential received');
        }

        // Create a Google credential with the ID token
        const credential = GoogleAuthProvider.credential(response.credential);

        // Sign in to Firebase with the credential
        await signInWithCredential(auth, credential);

        toast.success('Welcome!', 'Signed in with Google One Tap');
        onSuccess?.();
      } catch (error: any) {
        console.error('Error signing in with One Tap:', error);
        const errorMessage = error.message || 'Failed to sign in with Google One Tap';
        toast.error('Sign In Failed', errorMessage);
        onError?.(errorMessage);
      }
    };

    // Load the script
    loadGoogleScript();

    // Cleanup
    return () => {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.cancel();
      }
    };
  }, [disabled, onSuccess, onError]);

  // One Tap doesn't render anything visible - it shows a browser prompt
  return null;
};
