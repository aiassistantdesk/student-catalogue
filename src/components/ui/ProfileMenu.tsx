import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal as RNModal, ScrollView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../contexts/AuthContext';
import { useTeacher } from '../../contexts/TeacherContext';
import { RootStackParamList } from '../../navigation/types';
import { User, LogOut, Calendar, BookOpen, School, Mail, Phone, ChevronDown, AlertTriangle, Edit } from 'lucide-react-native';
import { Select, SelectOption } from './Select';
import { toast } from './Toast';
import { useResponsive } from '../../hooks/useResponsive';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ProfileMenu: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentSession, changeAcademicYear } = useTeacher();
  const { logout } = useAuth();
  const [menuVisible, setMenuVisible] = useState(false);
  const [yearModalVisible, setYearModalVisible] = useState(false);
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const { isSmallDevice } = useResponsive();
  const [selectedYear, setSelectedYear] = useState(currentSession?.academicYear || '2024-2025');

  const teacher = currentSession?.teacher;

  if (!teacher) {
    return null;
  }

  const handleLogout = () => {
    setLogoutConfirmVisible(true);
  };

  const performLogout = async () => {
    try {
      await logout();
      setMenuVisible(false);
      setLogoutConfirmVisible(false);
      toast.success('Logged Out', 'See you next time!');
    } catch (error) {
      toast.error('Logout Failed', 'Could not logout. Please try again.');
    }
  };

  const handleYearChange = async () => {
    try {
      await changeAcademicYear(selectedYear);
      setYearModalVisible(false);
      setMenuVisible(false);
      toast.success('Year Changed', `Academic year changed to ${selectedYear}`);
    } catch (error) {
      toast.error('Change Failed', 'Could not change academic year');
    }
  };

  const academicYearOptions: SelectOption[] = [
    { label: '2023-2024', value: '2023-2024' },
    { label: '2024-2025', value: '2024-2025' },
    { label: '2025-2026', value: '2025-2026' },
    { label: '2026-2027', value: '2026-2027' },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <>
      {/* Profile Button */}
      <TouchableOpacity
        onPress={() => setMenuVisible(true)}
        className="flex-row items-center bg-white rounded-full px-2 py-2 border border-gray-200"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <View className="w-10 h-10 rounded-full bg-blue-600 items-center justify-center mr-2">
          <Text className="text-white font-bold text-sm">{getInitials(teacher.name)}</Text>
        </View>
        {!isSmallDevice && (
          <View className="mr-2">
            <Text className="text-sm font-semibold text-gray-900" numberOfLines={1}>
              {teacher.name.split(' ')[0]}
            </Text>
          </View>
        )}
        <ChevronDown size={18} color="#9ca3af" />
      </TouchableOpacity>

      {/* Profile Menu Modal */}
      <RNModal
        visible={menuVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
          className={`flex-1 bg-black/60 justify-start pt-16 px-4 ${isSmallDevice ? 'items-center' : 'items-end'}`}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.15,
              shadowRadius: 16,
              elevation: 10,
              width: isSmallDevice ? '100%' : 420,
              maxWidth: isSmallDevice ? '100%' : 420,
            }}
          >
            <View className="bg-white rounded-2xl overflow-hidden" style={{ width: '100%' }}>
              {/* Modern Header */}
              <View className="bg-indigo-600 p-6 border-b border-indigo-500">
                <View className="items-center mb-4">
                  <View
                    className="w-20 h-20 rounded-full bg-white items-center justify-center mb-3"
                    style={{
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.2,
                      shadowRadius: 8,
                      elevation: 8,
                    }}
                  >
                    <Text className="text-indigo-600 font-bold text-2xl">{getInitials(teacher.name)}</Text>
                  </View>
                  <Text className="text-white font-bold text-xl text-center" numberOfLines={2}>
                    {teacher.name}
                  </Text>
                  <Text className="text-indigo-100 text-xs mt-1">Class Teacher</Text>
                </View>

                {/* Academic Year Badge with Glassmorphism */}
                <View
                  className="bg-white/20 backdrop-blur-lg rounded-xl px-4 py-3 flex-row items-center justify-center border border-white/30"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <Calendar size={16} color="#ffffff" />
                  <Text className="text-xs text-white font-semibold ml-2">Academic Year</Text>
                  <View className="bg-white/30 rounded-full px-3 py-1 ml-2">
                    <Text className="text-white text-xs font-bold">
                      {currentSession?.academicYear}
                    </Text>
                  </View>
                </View>
              </View>

              {/* Profile Info */}
              <ScrollView className="p-5 max-h-96" showsVerticalScrollIndicator={false}>
                {/* Info Cards with Enhanced Design */}
                <View className="mb-5" style={{ gap: 12 }}>
                  {/* Class Info Card */}
                  <View
                    className="bg-blue-50 rounded-xl p-4 border border-blue-200"
                    style={{
                      shadowColor: '#3b82f6',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 2,
                    }}
                  >
                    <View className="flex-row items-center mb-2">
                      <View className="bg-blue-500 rounded-lg p-2 mr-3">
                        <School size={16} color="#ffffff" />
                      </View>
                      <Text className="text-xs font-bold text-blue-600 uppercase tracking-wider">Class Teacher</Text>
                    </View>
                    <Text className="text-base font-bold text-gray-900 ml-11">
                      Class {teacher.classStandard}
                      {teacher.division ? ` - Division ${teacher.division}` : ''}
                    </Text>
                  </View>

                  {/* Subject Card */}
                  {teacher.subject && (
                    <View
                      className="bg-indigo-50 rounded-xl p-4 border border-indigo-200"
                      style={{
                        shadowColor: '#6366f1',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 2,
                      }}
                    >
                      <View className="flex-row items-center mb-2">
                        <View className="bg-indigo-500 rounded-lg p-2 mr-3">
                          <BookOpen size={16} color="#ffffff" />
                        </View>
                        <Text className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Subject</Text>
                      </View>
                      <Text className="text-base font-bold text-gray-900 ml-11">{teacher.subject}</Text>
                    </View>
                  )}

                  {/* Email Card */}
                  <View
                    className="bg-green-50 rounded-xl p-4 border border-green-200"
                    style={{
                      shadowColor: '#10b981',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 2,
                    }}
                  >
                    <View className="flex-row items-center mb-2">
                      <View className="bg-green-500 rounded-lg p-2 mr-3">
                        <Mail size={16} color="#ffffff" />
                      </View>
                      <Text className="text-xs font-bold text-green-600 uppercase tracking-wider">Email</Text>
                    </View>
                    <Text className="text-sm text-gray-900 ml-11" numberOfLines={1}>{teacher.email}</Text>
                  </View>

                  {/* Phone Card */}
                  {teacher.phoneNumber && (
                    <View
                      className="bg-purple-50 rounded-xl p-4 border border-purple-200"
                      style={{
                        shadowColor: '#a855f7',
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        elevation: 2,
                      }}
                    >
                      <View className="flex-row items-center mb-2">
                        <View className="bg-purple-500 rounded-lg p-2 mr-3">
                          <Phone size={16} color="#ffffff" />
                        </View>
                        <Text className="text-xs font-bold text-purple-600 uppercase tracking-wider">Phone</Text>
                      </View>
                      <Text className="text-sm text-gray-900 ml-11">{teacher.phoneNumber}</Text>
                    </View>
                  )}
                </View>

                {/* Action Buttons - Enhanced Design */}
                <View className="flex-row mb-3" style={{ gap: 10 }}>
                  {/* Edit Profile Button - Enhanced Blue */}
                  <TouchableOpacity
                    onPress={() => {
                      setMenuVisible(false);
                      navigation.navigate('Profile');
                    }}
                    className="flex-1 flex-row items-center justify-center bg-blue-500 rounded-xl py-3.5 px-4"
                    style={{
                      shadowColor: '#3b82f6',
                      shadowOffset: { width: 0, height: 3 },
                      shadowOpacity: 0.3,
                      shadowRadius: 6,
                      elevation: 4,
                    }}
                  >
                    <Edit size={16} color="#ffffff" />
                    <Text className="text-white font-bold text-sm ml-2">Edit Profile</Text>
                  </TouchableOpacity>

                  {/* Logout Button - Enhanced Red */}
                  <TouchableOpacity
                    onPress={handleLogout}
                    className="flex-1 flex-row items-center justify-center bg-red-500 rounded-xl py-3.5 px-4"
                    style={{
                      shadowColor: '#ef4444',
                      shadowOffset: { width: 0, height: 3 },
                      shadowOpacity: 0.3,
                      shadowRadius: 6,
                      elevation: 4,
                    }}
                  >
                    <LogOut size={16} color="#ffffff" />
                    <Text className="text-white font-bold text-sm ml-2">Logout</Text>
                  </TouchableOpacity>
                </View>

                {/* Change Academic Year Button - Enhanced */}
                <TouchableOpacity
                  onPress={() => {
                    setYearModalVisible(true);
                  }}
                  className="flex-row items-center bg-gray-50 rounded-xl py-3.5 px-4 border border-gray-200"
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.05,
                    shadowRadius: 2,
                    elevation: 1,
                  }}
                >
                  <View className="bg-gray-200 rounded-lg p-2 mr-3">
                    <Calendar size={16} color="#374151" />
                  </View>
                  <Text className="text-gray-900 font-bold text-sm flex-1">Change Academic Year</Text>
                  <ChevronDown size={18} color="#6b7280" style={{ transform: [{ rotate: '-90deg' }] }} />
                </TouchableOpacity>
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </RNModal>

      {/* Academic Year Change Modal */}
      <RNModal
        visible={yearModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setYearModalVisible(false)}
      >
        <View className="flex-1 bg-black/60 justify-center items-center px-6">
          <View
            className="bg-white rounded-3xl w-full max-w-md p-6 overflow-hidden"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.2,
              shadowRadius: 16,
              elevation: 10,
            }}
          >
            {/* Header */}
            <View className="items-center mb-6">
              <View className="bg-blue-100 rounded-full p-4 mb-3">
                <Calendar size={32} color="#2563eb" />
              </View>
              <Text className="text-2xl font-bold text-gray-900 mb-2">Change Academic Year</Text>
              <Text className="text-gray-500 text-center text-sm">
                Select the academic year you want to view and manage
              </Text>
            </View>

            <Select
              label="Academic Year"
              value={selectedYear}
              options={academicYearOptions}
              onChange={setSelectedYear}
            />

            <View className="flex-row space-x-3 mt-6">
              <TouchableOpacity
                onPress={() => setYearModalVisible(false)}
                className="flex-1 bg-gray-100 rounded-xl py-3.5"
              >
                <Text className="text-gray-700 text-center font-bold">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleYearChange}
                className="flex-1 bg-blue-600 rounded-xl py-3.5"
                style={{
                  shadowColor: '#2563eb',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <Text className="text-white text-center font-bold">Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </RNModal>

      {/* Logout Confirmation Modal */}
      <RNModal
        visible={logoutConfirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutConfirmVisible(false)}
      >
        <View className="flex-1 bg-black/60 justify-center items-center px-6">
          <View
            className="bg-white rounded-3xl w-full max-w-md p-6 overflow-hidden"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.2,
              shadowRadius: 16,
              elevation: 10,
            }}
          >
            <View className="items-center mb-6">
              <View className="bg-red-100 rounded-full p-4 mb-3">
                <LogOut size={32} color="#dc2626" />
              </View>
              <Text className="text-2xl font-bold text-gray-900 mb-2">Confirm Logout</Text>
              <Text className="text-gray-500 text-center">
                Are you sure you want to logout from your account?
              </Text>
            </View>

            <View className="flex-row space-x-3 mt-4">
              <TouchableOpacity
                onPress={() => setLogoutConfirmVisible(false)}
                className="flex-1 bg-gray-100 rounded-xl py-3.5"
              >
                <Text className="text-gray-700 text-center font-bold">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={performLogout}
                className="flex-1 bg-red-600 rounded-xl py-3.5"
                style={{
                  shadowColor: '#dc2626',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <Text className="text-white text-center font-bold">Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </RNModal>
    </>
  );
};
