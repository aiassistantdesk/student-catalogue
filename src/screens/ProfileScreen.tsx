import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import { useTeacher } from '../contexts/TeacherContext';
import { TeacherForm, TeacherFormData } from '../components/teachers/TeacherForm';
import { toast } from '../components/ui/Toast';
import { useNotionColors } from '../hooks/useColors';

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const { teacher, updateTeacherProfile } = useTeacher();
  const notionColors = useNotionColors();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUpdateProfile = async (data: TeacherFormData) => {
    setIsSubmitting(true);
    try {
      await updateTeacherProfile(data);
      toast.success('Profile Updated', 'Your information has been saved');
      setTimeout(() => {
        navigation.goBack();
      }, 300);
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast.error('Update Failed', 'Could not save profile changes');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!teacher) {
    return (
      <View className="flex-1 bg-notion-ui-main dark:bg-notion-darkUi-main justify-center items-center">
        <Text className="text-notion-text-grey dark:text-notion-darkText-grey">No profile data available</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
      {/* Header */}
      <View className="px-6 pt-12 pb-6 bg-notion-ui-main dark:bg-notion-darkUi-main border-b border-notion-bg-grey dark:border-notion-darkBg-grey">
        <View className="flex-row items-center mb-4">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-notion-bg-grey dark:bg-notion-darkBg-grey items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color={notionColors.text.default} />
          </TouchableOpacity>
          <Text className="text-3xl font-bold text-notion-text-default dark:text-notion-darkText-default">Edit Profile</Text>
        </View>
        <Text className="text-base text-notion-text-grey dark:text-notion-darkText-grey">
          Update your teacher information
        </Text>
      </View>

      {/* Form */}
      <View className="p-6">
        <TeacherForm
          onSubmit={handleUpdateProfile}
          isSubmitting={isSubmitting}
          defaultValues={{
            name: teacher.name,
            email: teacher.email,
            subject: teacher.subject,
            schoolName: teacher.schoolName,
            classStandard: teacher.classStandard,
            division: teacher.division || '',
            academicYear: teacher.academicYear,
          }}
          initialEmail={teacher.email}
        />
      </View>
    </ScrollView>
  );
};
