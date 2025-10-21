import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from '../navigation/types';
import { BookOpen, Eye, EyeOff, CheckCircle, AlertCircle } from 'lucide-react-native';
import { Button } from '../components/ui';
import { toast } from '../components/ui/Toast';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Validation states
  const [emailValid, setEmailValid] = useState<boolean | null>(null);
  const [passwordValid, setPasswordValid] = useState<boolean | null>(null);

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

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (text.length > 0) {
      setEmailValid(validateEmail(text));
    } else {
      setEmailValid(null);
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (text.length > 0) {
      setPasswordValid(text.length >= 6);
    } else {
      setPasswordValid(null);
    }
  };

  const shakeAnimation = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  };

  const handleLogin = async () => {
    try {
      const emailValue = email;
      const passwordValue = password;
      const rememberMeValue = rememberMe;

      setValidationError(null);

      // Validation
      if (!emailValue.trim()) {
        setValidationError('Email is required');
        shakeAnimation();
        toast.error('Email Required', 'Please enter your email address');
        return;
      }

      if (!validateEmail(emailValue)) {
        setValidationError('Please enter a valid email address');
        shakeAnimation();
        toast.error('Invalid Email', 'Please check your email format');
        return;
      }

      if (!passwordValue.trim()) {
        setValidationError('Password is required');
        shakeAnimation();
        toast.error('Password Required', 'Please enter your password');
        return;
      }

      if (passwordValue.length < 6) {
        setValidationError('Password must be at least 6 characters');
        shakeAnimation();
        toast.error('Password Too Short', 'Use at least 6 characters');
        return;
      }

      const result = await login(emailValue.trim().toLowerCase(), passwordValue, rememberMeValue);

      if (!result.success) {
        setValidationError(result.error || 'Failed to login');
        shakeAnimation();
        toast.error('Login Failed', result.error || 'Please check your credentials');
      } else {
        toast.success('Welcome back!', 'Login successful');
      }
    } catch (error) {
      console.error('Error in handleLogin:', error);
      setValidationError('An unexpected error occurred');
      toast.error('Error', 'Something went wrong. Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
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
          <View className="bg-blue-600 rounded-full p-5 mb-4 shadow-xl">
            <BookOpen size={48} color="#fff" />
          </View>
          <Text className="text-4xl font-bold text-white mb-2">
            Welcome Back
          </Text>
          <Text className="text-gray-400 text-center text-base">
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
            {/* Email Input */}
            <View>
              <Text className="text-gray-300 mb-2 text-sm font-medium">
                Email Address
              </Text>
              <View className="relative">
                <TextInput
                  className={`bg-gray-800 text-white px-4 py-4 rounded-xl border-2 ${
                    emailValid === false
                      ? 'border-red-500'
                      : emailValid === true
                      ? 'border-green-500'
                      : 'border-gray-700'
                  } focus:border-blue-500`}
                  placeholder="Enter your email"
                  placeholderTextColor="#6B7280"
                  value={email}
                  onChangeText={handleEmailChange}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                {emailValid !== null && (
                  <View className="absolute right-4 top-4">
                    {emailValid ? (
                      <CheckCircle size={20} color="#10b981" />
                    ) : (
                      <AlertCircle size={20} color="#ef4444" />
                    )}
                  </View>
                )}
              </View>
            </View>

            {/* Password Input */}
            <View className="mt-4">
              <Text className="text-gray-300 mb-2 text-sm font-medium">
                Password
              </Text>
              <View className="relative">
                <TextInput
                  className={`bg-gray-800 text-white px-4 py-4 rounded-xl border-2 ${
                    passwordValid === false
                      ? 'border-red-500'
                      : passwordValid === true
                      ? 'border-green-500'
                      : 'border-gray-700'
                  } focus:border-blue-500 pr-12`}
                  placeholder="Enter your password"
                  placeholderTextColor="#6B7280"
                  value={password}
                  onChangeText={handlePasswordChange}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4"
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff size={20} color="#9CA3AF" />
                  ) : (
                    <Eye size={20} color="#9CA3AF" />
                  )}
                </TouchableOpacity>
              </View>
              {passwordValid === false && password.length > 0 && (
                <Text className="text-red-400 text-xs mt-1 ml-1">
                  At least 6 characters required
                </Text>
              )}
            </View>

            {/* Remember Me */}
            <TouchableOpacity
              onPress={() => setRememberMe(!rememberMe)}
              className="flex-row items-center mt-4"
              disabled={isLoading}
              activeOpacity={0.7}
            >
              <View
                className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center transition-all ${
                  rememberMe ? 'bg-blue-600 border-blue-600' : 'border-gray-600'
                }`}
              >
                {rememberMe && (
                  <Text className="text-white text-xs font-bold">✓</Text>
                )}
              </View>
              <Text className="text-gray-300 text-base">Remember me</Text>
            </TouchableOpacity>

            {/* Error Messages */}
            {validationError && (
              <Animated.View
                className="bg-red-900/30 border border-red-600 rounded-xl p-4 mt-4"
                style={{
                  opacity: fadeAnim,
                }}
              >
                <View className="flex-row items-center">
                  <AlertCircle size={18} color="#ef4444" />
                  <Text className="text-red-400 text-sm ml-2 flex-1">
                    {validationError}
                  </Text>
                </View>
              </Animated.View>
            )}

            {/* Login Button */}
            <View className="mt-6">
              <Button
                onPress={handleLogin}
                loading={isLoading}
                variant="primary"
                size="lg"
                fullWidth
                shadow="md"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </View>

            {/* Create Account Link */}
            <View className="mt-6 flex-row justify-center items-center">
              <Text className="text-gray-400">Don't have an account? </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('CreateAccount')}
                disabled={isLoading}
                activeOpacity={0.7}
              >
                <Text className="text-blue-500 font-semibold">Create one</Text>
              </TouchableOpacity>
            </View>

            {/* Demo Info */}
            <View className="mt-6 bg-gray-800/50 rounded-xl p-4 border border-gray-700">
              <Text className="text-gray-400 text-xs text-center">
                🔒 Demo Mode: Credentials stored securely on your device
              </Text>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
};
