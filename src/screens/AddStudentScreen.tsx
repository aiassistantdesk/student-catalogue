import React, { useEffect, useRef } from 'react';
import { View, Animated, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Header } from '../components/layout/Header';
import { useStudents } from '../contexts/StudentContext';
import { StudentForm } from '../components/students/StudentForm';
import { CreateStudentInput } from '../types/student';
import { toast } from '../components/ui/Toast';

type AddStudentNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AddStudent'>;

export const AddStudentScreen: React.FC = () => {
  const navigation = useNavigation<AddStudentNavigationProp>();
  const { addStudent } = useStudents();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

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
      const newStudent = await addStudent(data);
      toast.success('Student Added!', `${data.studentFullName} has been added successfully`);

      // Navigate to student detail page after successful save
      setTimeout(() => {
        navigation.replace('StudentDetail', { studentId: newStudent.id });
      }, 300);
    } catch (error) {
      console.error('Add student error:', error);
      toast.error('Failed to Add Student', 'Please try again');
      throw error;
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <View className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
      <Header
        title="Add Student"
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
          <StudentForm mode="add" onSubmit={handleSubmit} onCancel={handleCancel} />
        </Animated.View>
      </ScrollView>
    </View>
  );
};
