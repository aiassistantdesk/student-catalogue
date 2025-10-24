import React, { useState, useEffect, useRef } from 'react';
import { View, TouchableOpacity, Text, ScrollView, RefreshControl, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useStudents } from '../contexts/StudentContext';
import { FilterOptions, FilterControls, SortControls } from '../components/students';
import { SearchBar, Modal, Button, LoadingSpinner, ProfileMenu } from '../components/ui';
import { UserPlus, AlertTriangle, GraduationCap, Edit2, Trash2, Eye, LayoutGrid, List } from 'lucide-react-native';
import { useTeacher } from '../contexts/TeacherContext';
import { Student, StudentSortField, SortOrder } from '../types/student';
import { toast } from '../components/ui/Toast';
import { shadows } from '../theme/shadows';
import { useGridColumns, useResponsive } from '../hooks/useResponsive';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Student Card Component with animation
const StudentCard: React.FC<{
  student: Student;
  index: number;
  columns: number;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
}> = ({ student, index, columns, onEdit, onDelete, onView }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        delay: index * 50, // Staggered animation
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        delay: index * 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const getAvatarColor = () => {
    // Blue for male, pink for female
    return student.gender === 'male' ? '#3b82f6' : '#ec4899';
  };

  // Calculate responsive width and margin
  const cardWidth = `${(100 - (columns - 1) * 1.33) / columns}%`;
  const marginRight = (index + 1) % columns === 0 ? 0 : '1.33%';

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        width: cardWidth as any,
        marginRight,
        marginBottom: 16,
      }}
    >
      <TouchableOpacity
        onPress={onView}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        className="bg-white p-6 rounded-2xl border border-gray-200"
        style={shadows.sm}
      >
        {/* Avatar */}
        <View
          className="w-16 h-16 rounded-full items-center justify-center mb-4"
          style={{ backgroundColor: getAvatarColor() }}
        >
          <Text className="text-2xl font-bold text-white">
            {student.studentFullName.split(' ').map(n => n.charAt(0)).slice(0, 2).join('')}
          </Text>
        </View>

        {/* Student Info */}
        <Text className="text-lg font-bold text-gray-900 mb-1" numberOfLines={1}>
          {student.studentFullName}
        </Text>
        <Text className="text-sm text-gray-500 mb-4">
          Roll No. {student.rollNo}
        </Text>

        {/* Badges */}
        <View className="flex-row flex-wrap mb-4">
          <View className="px-2.5 py-1 bg-blue-50 rounded-full mr-2 mb-2">
            <Text className="text-xs font-medium text-blue-600">
              Class {student.classStandard}{student.division}
            </Text>
          </View>
          <View className="px-2.5 py-1 bg-green-50 rounded-full mb-2">
            <Text className="text-xs font-medium text-green-600">
              {student.casteCategory}
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={onView}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-blue-50 rounded-lg"
          >
            <Eye size={16} color="#3b82f6" />
            <Text className="text-xs font-semibold text-blue-600 ml-1">View</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-gray-100 rounded-lg"
          >
            <Edit2 size={16} color="#4b5563" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-red-50 rounded-lg"
          >
            <Trash2 size={16} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export const StudentsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { currentSession } = useTeacher();
  const {
    filteredStudents,
    loading,
    setFilters,
    setSortOptions,
    sortOptions,
    filters,
    deleteStudent,
    refreshStudents,
    students,
  } = useStudents();

  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card'); // Toggle between card and list view

  // Responsive grid columns: 1 column on mobile, 2 on tablet, 4 on desktop
  const columns = useGridColumns(1, 2, 4);
  const { isSmallDevice } = useResponsive();

  // Animation values
  const headerFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerFadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  // Get unique classes and divisions for filters
  const availableClasses = Array.from(new Set(students.map((s) => s.classStandard))).sort();
  const availableDivisions = Array.from(new Set(students.map((s) => s.division))).sort();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setFilters({ ...filters, searchQuery: query });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setFilters({ ...filters, searchQuery: '' });
  };

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters({ ...filters, ...newFilters });
  };

  const handleSortChange = (field: StudentSortField, order: SortOrder) => {
    setSortOptions({ field, order });
  };

  const handleDeleteRequest = (student: Student) => {
    setStudentToDelete(student);
    setDeleteModalVisible(true);
  };

  const handleConfirmDelete = async () => {
    if (studentToDelete) {
      try {
        await deleteStudent(studentToDelete.id);
        setDeleteModalVisible(false);
        setStudentToDelete(null);
        toast.success('Student Deleted', `${studentToDelete.studentFullName} has been removed`);
      } catch (error) {
        console.error('Failed to delete student:', error);
        toast.error('Delete Failed', 'Could not delete student. Please try again.');
      }
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshStudents();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-gray-50">
        <LoadingSpinner fullScreen message="Loading students..." />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <Animated.View
        className="bg-white px-6 py-4 flex-row items-center justify-between border-b border-gray-200"
        style={{ opacity: headerFadeAnim, ...shadows.sm }}
      >
        <View className="flex-row items-center">
          <View className="bg-blue-100 rounded-full p-2">
            <GraduationCap size={28} color="#3b82f6" />
          </View>
          <View className="ml-3">
            <Text className="text-xl font-bold text-gray-900">Student List</Text>
            {currentSession && (
              <Text className="text-xs text-gray-500">
                Class {currentSession.teacher.classStandard}{currentSession.teacher.division ? `-${currentSession.teacher.division}` : ''} • {currentSession.academicYear}
              </Text>
            )}
          </View>
        </View>
        <ProfileMenu />
      </Animated.View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View className="px-6 py-6">
          {/* Title with Add Student Button */}
          <Animated.View style={{ opacity: headerFadeAnim }}>
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-3xl font-bold text-gray-900">Students</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('AddStudent')}
                className="px-5 py-2.5 bg-blue-600 rounded-xl flex-row items-center"
                style={shadows.sm}
              >
                <UserPlus size={19} color="#fff" />
                <Text className="ml-2 text-sm font-bold text-white">Add Student</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-sm text-gray-500 mb-6">
              {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} found
            </Text>
          </Animated.View>

          {/* Search and Controls */}
          <Animated.View
            style={{ opacity: headerFadeAnim }}
          >
            {isSmallDevice ? (
              // Mobile Layout: Search on top, controls below
              <>
                <View className="mb-3">
                  <SearchBar
                    value={searchQuery}
                    onChangeText={handleSearch}
                    onClear={handleClearSearch}
                    placeholder="Search students..."
                  />
                </View>
                <View className="flex-row items-center mb-6">
                  <View className="mr-3 flex-1">
                    <FilterControls
                      onFilterChange={handleFilterChange}
                      availableClasses={availableClasses}
                      availableDivisions={availableDivisions}
                      defaultClass={currentSession?.teacher.classStandard}
                      defaultDivision={currentSession?.teacher.division}
                    />
                  </View>
                  <View className="mr-3 flex-1">
                    <SortControls
                      onSortChange={handleSortChange}
                      currentField={sortOptions.field}
                      currentOrder={sortOptions.order}
                    />
                  </View>
                  <View className="flex-row bg-gray-100 rounded-lg p-1">
                    <TouchableOpacity
                      onPress={() => setViewMode('card')}
                      className={`px-3 py-2 rounded-md ${viewMode === 'card' ? 'bg-white' : ''}`}
                      style={viewMode === 'card' ? shadows.sm : {}}
                    >
                      <LayoutGrid size={18} color={viewMode === 'card' ? '#2563eb' : '#6b7280'} />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setViewMode('list')}
                      className={`px-3 py-2 rounded-md ${viewMode === 'list' ? 'bg-white' : ''}`}
                      style={viewMode === 'list' ? shadows.sm : {}}
                    >
                      <List size={18} color={viewMode === 'list' ? '#2563eb' : '#6b7280'} />
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            ) : (
              // Desktop Layout: All in one row
              <View className="flex-row items-center mb-6">
                <View className="flex-1 mr-3">
                  <SearchBar
                    value={searchQuery}
                    onChangeText={handleSearch}
                    onClear={handleClearSearch}
                    placeholder="Search students..."
                  />
                </View>
                <View className="mr-3">
                  <FilterControls
                    onFilterChange={handleFilterChange}
                    availableClasses={availableClasses}
                    availableDivisions={availableDivisions}
                    defaultClass={currentSession?.teacher.classStandard}
                    defaultDivision={currentSession?.teacher.division}
                  />
                </View>
                <View className="mr-3">
                  <SortControls
                    onSortChange={handleSortChange}
                    currentField={sortOptions.field}
                    currentOrder={sortOptions.order}
                  />
                </View>
                <View className="flex-row bg-gray-100 rounded-lg p-1">
                  <TouchableOpacity
                    onPress={() => setViewMode('card')}
                    className={`px-3 py-2 rounded-md ${viewMode === 'card' ? 'bg-white' : ''}`}
                    style={viewMode === 'card' ? shadows.sm : {}}
                  >
                    <LayoutGrid size={18} color={viewMode === 'card' ? '#2563eb' : '#6b7280'} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setViewMode('list')}
                    className={`px-3 py-2 rounded-md ${viewMode === 'list' ? 'bg-white' : ''}`}
                    style={viewMode === 'list' ? shadows.sm : {}}
                  >
                    <List size={18} color={viewMode === 'list' ? '#2563eb' : '#6b7280'} />
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Animated.View>

          {/* Students Grid or List */}
          {filteredStudents.length > 0 ? (
            viewMode === 'card' ? (
              <View className="flex-row flex-wrap">
                {filteredStudents.map((student, idx) => (
                  <StudentCard
                    key={student.id}
                    student={student}
                    index={idx}
                    columns={columns}
                    onEdit={() => navigation.navigate('EditStudent', { studentId: student.id })}
                    onDelete={() => handleDeleteRequest(student)}
                    onView={() => navigation.navigate('StudentDetail', { studentId: student.id })}
                  />
                ))}
              </View>
            ) : (
              <View className="bg-white rounded-2xl border border-gray-200">
                {filteredStudents.map((student, idx) => (
                  <TouchableOpacity
                    key={student.id}
                    onPress={() => navigation.navigate('StudentDetail', { studentId: student.id })}
                    className={`flex-row items-center px-4 py-4 ${idx !== filteredStudents.length - 1 ? 'border-b border-gray-100' : ''}`}
                    activeOpacity={0.7}
                  >
                    {/* Avatar */}
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center"
                      style={{ backgroundColor: student.gender === 'male' ? '#3b82f6' : '#ec4899' }}
                    >
                      <Text className="text-base font-bold text-white">
                        {student.studentFullName.split(' ').map(n => n.charAt(0)).slice(0, 2).join('')}
                      </Text>
                    </View>

                    {/* Student Info */}
                    <View className="flex-1 ml-4">
                      <Text className="text-base font-semibold text-gray-900" numberOfLines={1}>
                        {student.studentFullName}
                      </Text>
                      <Text className="text-sm text-gray-500 mt-0.5">
                        Roll No. {student.rollNo} • Class {student.classStandard}{student.division}
                      </Text>
                    </View>

                    {/* Action Buttons */}
                    <View className="flex-row">
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          navigation.navigate('EditStudent', { studentId: student.id });
                        }}
                        className="p-2 bg-gray-100 rounded-lg mr-2"
                      >
                        <Edit2 size={16} color="#4b5563" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          handleDeleteRequest(student);
                        }}
                        className="p-2 bg-red-50 rounded-lg"
                      >
                        <Trash2 size={16} color="#ef4444" />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )
          ) : (
            <Animated.View
              className="bg-white rounded-2xl p-12 border-2 border-dashed border-gray-300 items-center"
              style={{ opacity: headerFadeAnim }}
            >
              <View className="w-16 h-16 bg-gray-100 rounded-full items-center justify-center mb-4">
                <UserPlus size={32} color="#9ca3af" />
              </View>
              <Text className="text-xl font-semibold text-gray-900 mb-2">No Students Found</Text>
              <Text className="text-sm text-gray-500 text-center mb-6">
                {searchQuery || filters.classStandard || filters.division
                  ? 'Try adjusting your search or filter to find what you\'re looking for.'
                  : 'Start by adding your first student to the classroom.'}
              </Text>
              {!searchQuery && !filters.classStandard && !filters.division && (
                <TouchableOpacity
                  onPress={() => navigation.navigate('AddStudent')}
                  className="px-6 py-3 bg-blue-600 rounded-xl flex-row items-center"
                  style={shadows.sm}
                >
                  <UserPlus size={18} color="#fff" />
                  <Text className="ml-2 text-sm font-semibold text-white">Add First Student</Text>
                </TouchableOpacity>
              )}
            </Animated.View>
          )}
        </View>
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
          <Text className="text-center text-gray-900 text-base mb-2">
            Are you sure you want to delete {studentToDelete?.studentFullName}?
          </Text>
          <Text className="text-center text-gray-600 text-sm">
            This action cannot be undone.
          </Text>
        </View>
      </Modal>
    </View>
  );
};
