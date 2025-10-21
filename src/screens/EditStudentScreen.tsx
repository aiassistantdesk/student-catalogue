import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Header } from '../components/layout/Header';
import { useStudents } from '../contexts/StudentContext';
import { StudentForm } from '../components/students/StudentForm';
import { CreateStudentInput } from '../types/student';
import { toast } from '../components/ui/Toast';
import { AlertTriangle } from 'lucide-react-native';

type EditStudentRouteProp = RouteProp<RootStackParamList, 'EditStudent'>;
type EditStudentNavigationProp = NativeStackNavigationProp<RootStackParamList, 'EditStudent'>;

export const EditStudentScreen: React.FC = () => {
  const route = useRoute<EditStudentRouteProp>();
  const navigation = useNavigation<EditStudentNavigationProp>();
  const { studentId } = route.params;
  const { getStudentById, updateStudent } = useStudents();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const student = getStudentById(studentId);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSubmit = async (data: CreateStudentInput) => {
    try {
      await updateStudent({ ...data, id: studentId });
      toast.success('Student Updated!', `${data.studentFullName}'s information has been saved`);

      // Navigate to student detail page after successful save
      setTimeout(() => {
        navigation.replace('StudentDetail', { studentId });
      }, 300);
    } catch (error) {
      console.error('Update student error:', error);
      toast.error('Update Failed', 'Could not save changes. Please try again.');
      throw error;
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  if (!student) {
    return (
      <View className="flex-1 bg-gray-50">
        <Header
          title="Edit Student"
          showBack
          onBack={() => navigation.goBack()}
        />
        <View className="flex-1 items-center justify-center p-6">
          <View className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-300">
            <AlertTriangle size={48} color="#9ca3af" />
            <Text className="text-gray-900 text-lg font-semibold mt-4">Student not found</Text>
            <Text className="text-gray-600 text-sm mt-2">
              This student may have been deleted
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      <Header
        title="Edit Student"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          className="p-4"
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <StudentForm
            mode="edit"
            initialData={student}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
};
