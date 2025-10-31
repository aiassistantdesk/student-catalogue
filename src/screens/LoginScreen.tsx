import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from '../navigation/types';
import { BookOpen, AlertCircle } from 'lucide-react-native';
import { toast } from '../components/ui/Toast';
import { GoogleIcon } from '../components/icons/GoogleIcon';
import { OneTapSignIn } from '../components/auth/OneTapSignIn';
import { useNotionColors } from '../hooks/useColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { loginWithGoogle } = useAuth();
  const notionColors = useNotionColors();
  const [validationError, setValidationError] = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showOneTap, setShowOneTap] = useState(true);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 40,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const shakeAnimation = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleGoogleSignIn = async () => {
    try {
      setValidationError(null);
      setGoogleLoading(true);

      const result = await loginWithGoogle();

      if (!result.success && result.error) {
        setValidationError(result.error);
        shakeAnimation();
        toast.error('Google Sign-In Failed', result.error);
      } else if (result.success) {
        toast.success('Welcome!', 'Signed in with Google');
      }
    } catch (error) {
      console.error('Error in handleGoogleSignIn:', error);
      setValidationError('Failed to sign in with Google');
      toast.error('Error', 'Something went wrong. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar"
    >
      {/* Google One Tap Sign-In - Currently disabled due to strict CORS requirements */}
      {/* One Tap works but requires specific domain configuration that may conflict with Firebase Hosting */}
      {/* The manual "Sign in with Google" button below provides the same functionality */}
      {/* To re-enable: uncomment this block and ensure OAuth client has exact domain match */}
      {/* {Platform.OS === 'web' && showOneTap && (
        <OneTapSignIn
          onSuccess={() => {
            setShowOneTap(false);
            toast.success('Welcome!', 'Signed in with Google One Tap');
          }}
          onError={(error) => {
            console.log('One Tap error:', error);
          }}
          disabled={googleLoading}
        />
      )} */}

      <Animated.View
        className="flex-1 justify-center px-6"
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        {/* Logo/Header */}
        <Animated.View
          className="items-center mb-12"
          style={{
            transform: [{ scale: logoScale }],
          }}
        >
          <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-full p-5 mb-4 shadow-xl">
            <BookOpen size={48} color={notionColors.text.blue} />
          </View>
          <Text className="text-4xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-2">
            Welcome
          </Text>
          <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-center text-base">
            Sign in to manage your students
          </Text>
        </Animated.View>

        {/* Login Form */}
        <Animated.View
          style={{
            transform: [{ translateX: shakeAnim }],
          }}
        >
          <View className="space-y-4">
            {/* Error Messages */}
            {validationError && (
              <Animated.View
                className="bg-notion-bg-red dark:bg-notion-darkBg-red border border-notion-bg-red dark:border-notion-darkBg-red rounded-xl p-4 mb-4"
                style={{
                  opacity: fadeAnim,
                }}
              >
                <View className="flex-row items-center">
                  <AlertCircle size={18} color={notionColors.text.red} />
                  <Text className="text-notion-text-red dark:text-notion-darkText-red text-sm ml-2 flex-1">
                    {validationError}
                  </Text>
                </View>
              </Animated.View>
            )}

            {/* Google Sign-In Button (Standard Popup/Redirect) */}
            <View className="items-center">
              <TouchableOpacity
                onPress={handleGoogleSignIn}
                disabled={googleLoading}
                className={`bg-notion-ui-main dark:bg-notion-darkUi-main rounded-full py-3.5 px-6 flex-row items-center justify-center shadow-md border-2 border-notion-bg-grey dark:border-notion-darkBg-grey ${
                  googleLoading ? 'opacity-50' : ''
                }`}
                activeOpacity={0.8}
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                  maxWidth: 400,
                  width: '100%',
                }}
              >
              {googleLoading ? (
                <Text className="text-notion-text-default dark:text-notion-darkText-default font-medium text-base">
                  Signing in...
                </Text>
              ) : (
                <>
                  <GoogleIcon size={20} />
                  <Text className="text-notion-text-default dark:text-notion-darkText-default font-medium text-base ml-3">
                    Sign in with Google
                  </Text>
                </>
              )}
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};
