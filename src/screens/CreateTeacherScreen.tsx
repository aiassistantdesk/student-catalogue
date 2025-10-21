import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';
import { TeacherForm, TeacherFormData } from '../components/teachers/TeacherForm';
import { useTeacher } from '../contexts/TeacherContext';
import { RootStackParamList } from '../navigation/types';
import { toast } from '../components/ui/Toast';
import { GraduationCap } from 'lucide-react-native';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CreateTeacherScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { email, isProfileComplete, checkProfileCompletion } = useAuth();
  const { saveTeacher } = useTeacher();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const iconScale = useRef(new Animated.Value(0.5)).current;

  // Route guard: redirect to profile if setup already complete
  useEffect(() => {
    if (isProfileComplete) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Profile' }],
      });
    }
  }, [isProfileComplete, navigation]);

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
      Animated.spring(iconScale, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleCreateTeacher = async (data: TeacherFormData) => {
    if (!email) {
      toast.error('Authentication Error', 'You must be logged in to create a profile');
      return;
    }

    setIsSubmitting(true);
    try {
      const newTeacher = {
        id: `teacher_${Date.now()}`, // Generate unique ID
        ...data,
        email, // Pre-fill from login
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await saveTeacher(newTeacher);
      await checkProfileCompletion(); // Update profile completion status

      toast.success('Profile Created!', 'Welcome to Classroom Dashboard');

      // Navigate to dashboard after a short delay
      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      }, 500);
    } catch (error: any) {
      console.error('Error creating teacher:', error);
      toast.error('Profile Creation Failed', 'Please try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Animated.View
        className="p-6"
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        {/* Header with Icon */}
        <Animated.View
          className="items-center mb-8 mt-6"
          style={{
            transform: [{ scale: iconScale }],
          }}
        >
          <View className="bg-blue-600 rounded-full p-6 mb-4">
            <GraduationCap size={56} color="#fff" />
          </View>
          <Text className="text-4xl font-bold text-white mb-2 text-center">
            Welcome!
          </Text>
          <Text className="text-lg text-gray-400 mb-2 text-center">
            Let's set up your teacher profile
          </Text>
          <Text className="text-sm text-gray-500 text-center max-w-md">
            This will help you manage your classroom and students effectively
          </Text>
        </Animated.View>

        {/* Progress Indicator */}
        <View className="mb-6">
          <View className="flex-row items-center justify-center mb-2">
            <View className="w-8 h-8 rounded-full bg-blue-600 items-center justify-center">
              <Text className="text-white font-bold text-sm">1</Text>
            </View>
            <View className="w-16 h-0.5 bg-gray-700" />
            <View className="w-8 h-8 rounded-full bg-gray-700 items-center justify-center">
              <Text className="text-gray-400 font-bold text-sm">2</Text>
            </View>
            <View className="w-16 h-0.5 bg-gray-700" />
            <View className="w-8 h-8 rounded-full bg-gray-700 items-center justify-center">
              <Text className="text-gray-400 font-bold text-sm">3</Text>
            </View>
          </View>
          <View className="flex-row justify-between px-4">
            <Text className="text-xs text-blue-400 font-medium">Profile</Text>
            <Text className="text-xs text-gray-500">Class Info</Text>
            <Text className="text-xs text-gray-500">Complete</Text>
          </View>
        </View>

        {/* Form */}
        <TeacherForm
          onSubmit={handleCreateTeacher}
          isSubmitting={isSubmitting}
          initialEmail={email || ''}
        />
      </Animated.View>
    </ScrollView>
  );
};
