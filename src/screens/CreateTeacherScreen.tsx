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
import { useNotionColors } from '../hooks/useColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CreateTeacherScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { email, isProfileComplete, checkProfileCompletion, firebaseUser } = useAuth();
  const { saveTeacher } = useTeacher();
  const notionColors = useNotionColors();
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

    if (!firebaseUser?.uid) {
      toast.error('Authentication Error', 'Please sign in with Google to create a profile');
      return;
    }

    setIsSubmitting(true);
    try {
      console.log('🔥 Creating teacher profile with Firebase User ID:', firebaseUser.uid);

      const newTeacher = {
        id: firebaseUser.uid, // Use Firebase User ID for cloud sync
        ...data,
        email, // Pre-fill from login
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await saveTeacher(newTeacher);
      await checkProfileCompletion(); // Update profile completion status

      toast.success('Profile Created!', 'Welcome to Classroom Manager');
      console.log('✅ Teacher profile created successfully');

      // Navigate to students page after a short delay
      setTimeout(() => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'MainTabs' }],
        });
      }, 500);
    } catch (error: any) {
      console.error('❌ Error creating teacher:', error);
      toast.error('Profile Creation Failed', error.message || 'Please try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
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
          <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-full p-6 mb-4">
            <GraduationCap size={56} color={notionColors.text.blue} />
          </View>
          <Text className="text-4xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-2 text-center">
            Welcome!
          </Text>
          <Text className="text-lg text-notion-text-grey dark:text-notion-darkText-grey mb-2 text-center">
            Let's set up your teacher profile
          </Text>
          <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-grey text-center max-w-md">
            This will help you manage your classroom and students effectively
          </Text>
        </Animated.View>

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
