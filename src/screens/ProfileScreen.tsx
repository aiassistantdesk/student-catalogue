import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Calendar, Home, BookOpen, Mail } from 'lucide-react-native';
import { useTeacher } from '../contexts/TeacherContext';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from '../navigation/types';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { toast } from '../components/ui/Toast';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { teacher } = useTeacher();
  const { logout } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success('Logged Out', 'You have been logged out successfully');
      setShowLogoutModal(false);
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Logout Failed', 'Could not log out. Please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleEditProfile = () => {
    // Navigate to edit profile screen (we'll create this separately)
    toast.info('Coming Soon', 'Profile editing will be available soon');
  };

  if (!teacher) {
    return (
      <View className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-gray-400">No profile data available</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView className="flex-1 bg-gray-50">
        <View className="px-6 py-8">
          {/* Profile Header */}
          <View className="items-center mb-8">
            {/* Avatar */}
            <View className="w-48 h-48 rounded-full bg-gradient-to-br from-orange-200 to-orange-100 items-center justify-center mb-6 overflow-hidden">
              <View className="w-40 h-40 bg-white rounded-full items-center justify-center">
                {/* Illustration placeholder - using initials */}
                <View className="w-32 h-32 bg-blue-100 rounded-full items-center justify-center">
                  <Text className="text-5xl font-bold text-blue-600">
                    {teacher.name.split(' ').map(n => n.charAt(0)).join('').slice(0, 2)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Name and Role */}
            <Text className="text-3xl font-bold text-gray-900 mb-2">
              {teacher.name}
            </Text>
            <Text className="text-lg text-gray-500">
              Class Teacher
            </Text>
          </View>

          {/* Information Cards */}
          <View className="space-y-4">
            {/* Academic Year */}
            <View className="bg-white rounded-2xl p-4 flex-row items-center">
              <View className="w-14 h-14 bg-gray-100 rounded-xl items-center justify-center mr-4">
                <Calendar size={24} color="#374151" />
              </View>
              <View className="flex-1">
                <Text className="text-base text-gray-900 font-semibold mb-1">
                  Academic Year
                </Text>
                <Text className="text-lg font-bold text-gray-900">
                  {teacher.academicYear}
                </Text>
              </View>
            </View>

            {/* Class Teacher */}
            <View className="bg-white rounded-2xl p-4 flex-row items-center">
              <View className="w-14 h-14 bg-gray-100 rounded-xl items-center justify-center mr-4">
                <Home size={24} color="#374151" />
              </View>
              <View className="flex-1">
                <Text className="text-base text-gray-900 font-semibold mb-1">
                  CLASS TEACHER
                </Text>
                <Text className="text-lg font-bold text-gray-900">
                  Class {teacher.classStandard}
                  {teacher.division ? ` - ${teacher.division}` : ''}
                </Text>
              </View>
            </View>

            {/* Subject */}
            <View className="bg-white rounded-2xl p-4 flex-row items-center">
              <View className="w-14 h-14 bg-gray-100 rounded-xl items-center justify-center mr-4">
                <BookOpen size={24} color="#374151" />
              </View>
              <View className="flex-1">
                <Text className="text-base text-gray-900 font-semibold mb-1">
                  SUBJECT
                </Text>
                <Text className="text-lg font-bold text-gray-900">
                  {teacher.subject}
                </Text>
              </View>
            </View>

            {/* Email */}
            <View className="bg-white rounded-2xl p-4 flex-row items-center">
              <View className="w-14 h-14 bg-gray-100 rounded-xl items-center justify-center mr-4">
                <Mail size={24} color="#374151" />
              </View>
              <View className="flex-1">
                <Text className="text-base text-gray-900 font-semibold mb-1">
                  EMAIL
                </Text>
                <Text className="text-base text-gray-900" numberOfLines={1}>
                  {teacher.email}
                </Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="mt-8 space-y-3">
            <TouchableOpacity
              onPress={handleEditProfile}
              className="bg-blue-600 rounded-2xl py-4 px-6"
              activeOpacity={0.8}
            >
              <Text className="text-white text-center font-bold text-lg">
                Edit Profile
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowLogoutModal(true)}
              className="bg-gray-200 rounded-2xl py-4 px-6"
              activeOpacity={0.8}
            >
              <Text className="text-gray-900 text-center font-bold text-lg">
                Logout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        title="Logout"
        footer={
          <View className="flex-row space-x-3">
            <View className="flex-1">
              <Button
                variant="outline"
                fullWidth
                onPress={() => setShowLogoutModal(false)}
                disabled={isLoggingOut}
              >
                Cancel
              </Button>
            </View>
            <View className="flex-1">
              <Button
                variant="primary"
                fullWidth
                onPress={handleLogout}
                loading={isLoggingOut}
              >
                Logout
              </Button>
            </View>
          </View>
        }
      >
        <Text className="text-gray-700 text-base text-center">
          Are you sure you want to logout?
        </Text>
      </Modal>
    </>
  );
};
