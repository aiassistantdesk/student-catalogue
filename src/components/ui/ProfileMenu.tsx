import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal as RNModal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../contexts/AuthContext';
import { useTeacher } from '../../contexts/TeacherContext';
import { RootStackParamList } from '../../navigation/types';
import { LogOut, Calendar, BookOpen, School, Mail, Phone, ChevronDown, X, Pencil } from 'lucide-react-native';
import { Select, SelectOption } from './Select';
import { toast } from './Toast';
import { useResponsive } from '../../hooks/useResponsive';
import { useNotionColors } from '../../hooks/useColors';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const ProfileMenu: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentSession, changeAcademicYear } = useTeacher();
  const { logout } = useAuth();
  const notionColors = useNotionColors();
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
        className="flex-row items-center bg-notion-ui-main dark:bg-notion-darkUi-main rounded-full px-2 py-2 border border-notion-bg-grey dark:border-notion-darkBg-grey"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.05,
          shadowRadius: 4,
          elevation: 2,
        }}
      >
        <View className="w-10 h-10 rounded-full bg-notion-bg-blue dark:bg-notion-darkBg-blue items-center justify-center mr-2">
          <Text className="text-notion-text-blue dark:text-notion-darkText-blue font-bold text-sm">{getInitials(teacher.name)}</Text>
        </View>
        {!isSmallDevice && (
          <View className="mr-2">
            <Text className="text-sm font-semibold text-notion-text-default dark:text-notion-darkText-default" numberOfLines={1}>
              {teacher.name.split(' ')[0]}
            </Text>
          </View>
        )}
        <ChevronDown size={18} color={notionColors.text.grey} />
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
            <View className="bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar rounded-3xl overflow-hidden" style={{ width: '100%' }}>
              {/* Close Button */}
              <View className="absolute top-4 right-4 z-10">
                <TouchableOpacity
                  onPress={() => setMenuVisible(false)}
                  className="p-2"
                >
                  <X size={24} color={notionColors.text.grey} />
                </TouchableOpacity>
              </View>

              {/* Header with Avatar and Name */}
              <View className="bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar pt-8 pb-4 px-6">
                <View className="items-center">
                  <View
                    className="w-24 h-24 rounded-full bg-notion-bg-blue dark:bg-notion-darkBg-blue items-center justify-center mb-3 border-4"
                    style={{
                      borderColor: notionColors.text.blue,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.1,
                      shadowRadius: 12,
                      elevation: 8,
                    }}
                  >
                    <Text className="text-notion-text-blue dark:text-notion-darkText-blue font-bold text-4xl">{getInitials(teacher.name)}</Text>
                  </View>
                  <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-2xl text-center mb-0.5" numberOfLines={1}>
                    {teacher.name}
                  </Text>
                  <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-sm">Class Teacher</Text>
                </View>
              </View>

              {/* Profile Info Cards */}
              <View className="px-6 pb-6">
                {/* Academic Year Card */}
                <TouchableOpacity
                  onPress={() => {
                    setYearModalVisible(true);
                  }}
                  className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-3.5 mb-3 flex-row items-center border border-notion-bg-grey dark:border-notion-darkBg-grey"
                >
                  <View className="bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-xl p-2.5 mr-3">
                    <Calendar size={20} color={notionColors.text.purple} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-xs mb-0.5 uppercase">Academic Year</Text>
                    <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-base">
                      {currentSession?.academicYear}
                    </Text>
                  </View>
                  <Pencil size={18} color={notionColors.text.grey} />
                </TouchableOpacity>

                {/* Class Info Card */}
                <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-3.5 mb-3 flex-row items-center border border-notion-bg-grey dark:border-notion-darkBg-grey">
                  <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-2.5 mr-3">
                    <School size={20} color={notionColors.text.blue} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-xs mb-0.5 uppercase">Class Teacher</Text>
                    <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-base">
                      Class {teacher.classStandard}
                    </Text>
                  </View>
                </View>

                {/* Subject Card */}
                {teacher.subject && (
                  <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-3.5 mb-3 flex-row items-center border border-notion-bg-grey dark:border-notion-darkBg-grey">
                    <View className="bg-notion-bg-orange dark:bg-notion-darkBg-orange rounded-xl p-2.5 mr-3">
                      <BookOpen size={20} color={notionColors.text.orange} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-xs mb-0.5 uppercase">Subject</Text>
                      <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-base">{teacher.subject}</Text>
                    </View>
                  </View>
                )}

                {/* Email Card */}
                <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-3.5 mb-3 flex-row items-center border border-notion-bg-grey dark:border-notion-darkBg-grey">
                  <View className="bg-notion-bg-green dark:bg-notion-darkBg-green rounded-xl p-2.5 mr-3">
                    <Mail size={20} color={notionColors.text.green} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-xs mb-0.5 uppercase">Email</Text>
                    <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-base" numberOfLines={1}>{teacher.email}</Text>
                  </View>
                </View>

                {/* Phone Card - Only show if exists */}
                {teacher.phoneNumber && (
                  <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-3.5 mb-4 flex-row items-center border border-notion-bg-grey dark:border-notion-darkBg-grey">
                    <View className="bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-2.5 mr-3">
                      <Phone size={20} color={notionColors.text.pink} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-xs mb-0.5 uppercase">Phone</Text>
                      <Text className="text-notion-text-default dark:text-notion-darkText-default text-sm">{teacher.phoneNumber}</Text>
                    </View>
                  </View>
                )}

                {/* Action Buttons */}
                <View className="flex-row" style={{ gap: 12 }}>
                  {/* Edit Profile Button */}
                  <TouchableOpacity
                    onPress={() => {
                      setMenuVisible(false);
                      navigation.navigate('Profile');
                    }}
                    className="flex-1 rounded-2xl py-3.5 px-4"
                    style={{
                      backgroundColor: notionColors.text.blue,
                      shadowColor: notionColors.text.blue,
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.2,
                      shadowRadius: 4,
                      elevation: 3,
                    }}
                  >
                    <Text className="text-white font-bold text-sm text-center">Edit Profile</Text>
                  </TouchableOpacity>

                  {/* Logout Button */}
                  <TouchableOpacity
                    onPress={handleLogout}
                    className="flex-1 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-2xl py-3.5 px-4"
                    style={{
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.1,
                      shadowRadius: 2,
                      elevation: 1,
                    }}
                  >
                    <Text className="text-notion-text-default dark:text-notion-darkText-default font-bold text-sm text-center">Logout</Text>
                  </TouchableOpacity>
                </View>
              </View>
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
            className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-3xl w-full max-w-md p-6 overflow-hidden"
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
              <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-full p-4 mb-3">
                <Calendar size={32} color={notionColors.text.blue} />
              </View>
              <Text className="text-2xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-2">Change Academic Year</Text>
              <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-center text-sm">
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
                className="flex-1 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-xl py-3.5"
              >
                <Text className="text-notion-text-default dark:text-notion-darkText-default text-center font-bold">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleYearChange}
                className="flex-1 rounded-xl py-3.5"
                style={{
                  backgroundColor: notionColors.text.blue,
                  shadowColor: notionColors.text.blue,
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
            className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-3xl w-full max-w-md p-6 overflow-hidden"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.2,
              shadowRadius: 16,
              elevation: 10,
            }}
          >
            <View className="items-center mb-6">
              <View className="bg-notion-bg-red dark:bg-notion-darkBg-red rounded-full p-4 mb-3">
                <LogOut size={32} color={notionColors.text.red} />
              </View>
              <Text className="text-2xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-2">Confirm Logout</Text>
              <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-center">
                Are you sure you want to logout from your account?
              </Text>
            </View>

            <View className="flex-row space-x-3 mt-4">
              <TouchableOpacity
                onPress={() => setLogoutConfirmVisible(false)}
                className="flex-1 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-xl py-3.5"
              >
                <Text className="text-notion-text-default dark:text-notion-darkText-default text-center font-bold">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={performLogout}
                className="flex-1 rounded-xl py-3.5"
                style={{
                  backgroundColor: notionColors.text.red,
                  shadowColor: notionColors.text.red,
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
