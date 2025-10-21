import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { Header } from '../components/layout/Header';
import { useStudents } from '../contexts/StudentContext';
import { StudentProfile } from '../components/students/StudentProfile';
import { Button, Modal } from '../components/ui';
import { Edit, Trash2, AlertTriangle } from 'lucide-react-native';
import { toast } from '../components/ui/Toast';

type StudentDetailRouteProp = RouteProp<RootStackParamList, 'StudentDetail'>;
type StudentDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'StudentDetail'>;

export const StudentDetailScreen: React.FC = () => {
  const route = useRoute<StudentDetailRouteProp>();
  const navigation = useNavigation<StudentDetailNavigationProp>();
  const { studentId } = route.params;
  const { getStudentById, deleteStudent } = useStudents();
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;

  const student = getStudentById(studentId);

  useEffect(() => {
    // Entry animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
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

  const handleEdit = () => {
    navigation.navigate('EditStudent', { studentId });
  };

  const handleDeleteRequest = () => {
    setDeleteModalVisible(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteStudent(studentId);
      setDeleteModalVisible(false);
      toast.success('Student Deleted', `${student?.studentFullName} has been removed`);

      // Delay navigation slightly so user sees the toast
      setTimeout(() => {
        navigation.goBack();
      }, 300);
    } catch (error) {
      console.error('Delete student error:', error);
      toast.error('Delete Failed', 'Could not delete student. Please try again.');
    }
  };

  // Animated button press handlers
  const handleEditPressIn = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handleEditPressOut = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  if (!student) {
    return (
      <View className="flex-1 bg-gray-50">
        <Header
          title="Student Details"
          showBack
          onBack={() => navigation.goBack()}
        />
        <View className="flex-1 items-center justify-center">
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
        title="Student Details"
        showBack
        onBack={() => navigation.goBack()}
        rightAction={
          <View className="flex-row gap-2">
            <Animated.View style={{ transform: [{ scale: buttonScaleAnim }] }}>
              <TouchableOpacity
                onPress={handleEdit}
                onPressIn={handleEditPressIn}
                onPressOut={handleEditPressOut}
                className="p-2.5 rounded-lg bg-blue-50 active:bg-blue-100"
              >
                <Edit size={22} color="#2563eb" />
              </TouchableOpacity>
            </Animated.View>
            <TouchableOpacity
              onPress={handleDeleteRequest}
              className="p-2.5 rounded-lg bg-red-50 active:bg-red-100"
            >
              <Trash2 size={22} color="#ef4444" />
            </TouchableOpacity>
          </View>
        }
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
          <StudentProfile student={student} />
        </Animated.View>
      </ScrollView>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        title="Delete Student"
        size="sm"
        footer={
          <View className="flex-row space-x-3">
            <View className="flex-1">
              <Button
                variant="outline"
                fullWidth
                onPress={() => setDeleteModalVisible(false)}
              >
                Cancel
              </Button>
            </View>
            <View className="flex-1">
              <Button variant="danger" fullWidth onPress={handleConfirmDelete}>
                Delete
              </Button>
            </View>
          </View>
        }
      >
        <View className="items-center py-4">
          <View className="bg-red-100 rounded-full p-4 mb-4">
            <AlertTriangle size={32} color="#ef4444" />
          </View>
          <Text className="text-gray-900 text-base mb-2 text-center">
            Are you sure you want to delete{' '}
            <Text className="font-bold">{student.studentFullName}</Text>?
          </Text>
          <Text className="text-gray-600 text-sm text-center">
            This action cannot be undone.
          </Text>
        </View>
      </Modal>
    </View>
  );
};
