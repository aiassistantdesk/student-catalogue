import React, { useState, useEffect, useRef } from 'react';
import { View, TouchableOpacity, Text, ScrollView, RefreshControl, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useStudents } from '../contexts/StudentContext';
import { FilterOptions, FilterControls, SortControls } from '../components/students';
import { SearchBar, Modal, Button, LoadingSpinner, ProfileMenu } from '../components/ui';
import { DarkModeToggle } from '../components/ui/DarkModeToggle';
import { UserPlus, AlertTriangle, GraduationCap, Edit2, Trash2, Eye, LayoutGrid, List } from 'lucide-react-native';
import { useTeacher } from '../contexts/TeacherContext';
import { Student, StudentSortField, SortOrder } from '../types/student';
import { toast } from '../components/ui/Toast';
import { shadows } from '../theme/shadows';
import { useGridColumns, useResponsive } from '../hooks/useResponsive';
import { useColors, useNotionColors } from '../hooks/useColors';
import { useTheme } from '../contexts/ThemeContext';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Student Card Component with animation
const StudentCard: React.FC<{
  student: Student;
  index: number;
  columns: number;
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
  colors: ReturnType<typeof useColors>;
  notionColors: ReturnType<typeof useNotionColors>;
}> = ({ student, index, columns, onEdit, onDelete, onView, colors, notionColors }) => {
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
    // Blue for male, pink for female using Notion colors
    return student.gender === 'male' ? notionColors.text.blue : notionColors.text.pink;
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
        className="bg-notion-ui-main dark:bg-notion-darkUi-main p-6 rounded-2xl border border-notion-bg-grey dark:border-notion-darkBg-grey"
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
        <Text className="text-lg font-bold text-notion-text-default dark:text-notion-darkText-default mb-1" numberOfLines={1}>
          {student.studentFullName}
        </Text>
        <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-grey mb-4">
          Roll No. {student.rollNo}
        </Text>

        {/* Badges */}
        <View className="flex-row flex-wrap mb-4">
          <View className="px-2.5 py-1 bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-full mr-2 mb-2">
            <Text className="text-xs font-medium text-notion-text-blue dark:text-notion-darkText-blue">
              Class {student.classStandard}{student.division}
            </Text>
          </View>
          <View className="px-2.5 py-1 bg-notion-bg-green dark:bg-notion-darkBg-green rounded-full mb-2">
            <Text className="text-xs font-medium text-notion-text-green dark:text-notion-darkText-green">
              {student.casteCategory}
            </Text>
          </View>
        </View>

        {/* Actions */}
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={onView}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-lg"
          >
            <Eye size={16} color={notionColors.text.blue} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-lg"
          >
            <Edit2 size={16} color={notionColors.text.grey} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="flex-1 flex-row items-center justify-center py-2.5 bg-notion-bg-red dark:bg-notion-darkBg-red rounded-lg"
          >
            <Trash2 size={16} color={notionColors.text.red} />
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

  const colors = useColors();
  const notionColors = useNotionColors();
  const { isDark } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);

  // Responsive grid columns: 1 column on mobile, 2 on tablet, 4 on desktop
  const columns = useGridColumns(1, 2, 4);
  const { isSmallDevice } = useResponsive();

  // Set viewMode to 'list' for mobile, 'card' for desktop
  const [viewMode, setViewMode] = useState<'card' | 'list'>(isSmallDevice ? 'list' : 'card');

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
      <View className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
        <LoadingSpinner fullScreen message="Loading students..." />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
      {/* Header */}
      <Animated.View
        className="bg-notion-ui-main dark:bg-notion-darkUi-main px-6 py-4 flex-row items-center justify-between border-b border-notion-bg-grey dark:border-notion-darkBg-grey"
        style={{ opacity: headerFadeAnim, ...shadows.sm }}
      >
        <View className="flex-row items-center">
          <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-full p-2">
            <GraduationCap size={28} color={notionColors.text.blue} />
          </View>
          <View className="ml-3">
            <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-grey">Student List</Text>
            {currentSession && (
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">
                Class {currentSession.teacher.classStandard}{currentSession.teacher.division || ''} / {currentSession.academicYear}
              </Text>
            )}
          </View>
        </View>
        <View className="flex-row items-center">
          <DarkModeToggle />
          <ProfileMenu />
        </View>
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
              <Text className="text-3xl font-bold text-notion-text-default dark:text-notion-darkText-default">Students</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('AddStudent')}
                className="px-5 py-2.5 bg-notion-text-blue dark:bg-notion-darkText-blue rounded-xl flex-row items-center"
                style={shadows.sm}
              >
                <UserPlus size={19} color="#fff" />
                <Text className="ml-2 text-sm font-bold text-white">Add Student</Text>
              </TouchableOpacity>
            </View>
            <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-grey mb-6">
              {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} found
            </Text>
          </Animated.View>

          {/* Search and Controls */}
          <Animated.View
            style={{ opacity: headerFadeAnim }}
          >
            {isSmallDevice ? (
              // Mobile Layout: Search on top, controls below (no view toggle)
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
                    />
                  </View>
                  <View className="flex-1">
                    <SortControls
                      onSortChange={handleSortChange}
                      currentField={sortOptions.field}
                      currentOrder={sortOptions.order}
                    />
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
                                        />                </View>
                <View className="mr-3">
                  <SortControls
                    onSortChange={handleSortChange}
                    currentField={sortOptions.field}
                    currentOrder={sortOptions.order}
                  />
                </View>
                <View className="flex-row bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-lg p-1" style={{ backgroundColor: isDark ? '#454B4E' : notionColors.bg.grey }}>
                  <TouchableOpacity
                    onPress={() => setViewMode('card')}
                    className={`px-3 py-2 rounded-md ${viewMode === 'card' ? 'bg-notion-ui-main dark:bg-notion-darkUi-main' : ''}`}
                    style={viewMode === 'card' ? shadows.sm : {}}
                  >
                    <LayoutGrid size={18} color={viewMode === 'card' ? notionColors.text.blue : notionColors.text.grey} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setViewMode('list')}
                    className={`px-3 py-2 rounded-md ${viewMode === 'list' ? 'bg-notion-ui-main dark:bg-notion-darkUi-main' : ''}`}
                    style={viewMode === 'list' ? shadows.sm : {}}
                  >
                    <List size={18} color={viewMode === 'list' ? notionColors.text.blue : notionColors.text.grey} />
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
                    colors={colors}
                    notionColors={notionColors}
                  />
                ))}
              </View>
            ) : (
              <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl border border-notion-bg-grey dark:border-notion-darkBg-grey">
                {filteredStudents.map((student, idx) => (
                  <TouchableOpacity
                    key={student.id}
                    onPress={() => navigation.navigate('StudentDetail', { studentId: student.id })}
                    className={`flex-row items-center px-4 py-4 ${idx !== filteredStudents.length - 1 ? 'border-b border-notion-bg-grey dark:border-notion-darkBg-grey' : ''}`}
                    activeOpacity={0.7}
                  >
                    {/* Avatar */}
                    <View
                      className="w-12 h-12 rounded-full items-center justify-center"
                      style={{ backgroundColor: student.gender === 'male' ? notionColors.text.blue : notionColors.text.pink }}
                    >
                      <Text className="text-base font-bold text-white">
                        {student.studentFullName.split(' ').map(n => n.charAt(0)).slice(0, 2).join('')}
                      </Text>
                    </View>

                    {/* Student Info */}
                    <View className="flex-1 ml-4">
                      <Text className="text-base font-semibold text-notion-text-default dark:text-notion-darkText-default" numberOfLines={1}>
                        {student.studentFullName}
                      </Text>
                      <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-grey mt-0.5">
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
                        className="p-2 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-lg mr-2"
                      >
                        <Edit2 size={16} color={notionColors.text.grey} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          handleDeleteRequest(student);
                        }}
                        className="p-2 bg-notion-bg-red dark:bg-notion-darkBg-red rounded-lg"
                      >
                        <Trash2 size={16} color={notionColors.text.red} />
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )
          ) : (
            <Animated.View
              className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-12 border-2 border-dashed border-notion-bg-grey dark:border-notion-darkBg-grey items-center"
              style={{ opacity: headerFadeAnim }}
            >
              <View className="w-16 h-16 bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-full items-center justify-center mb-4">
                <UserPlus size={32} color={notionColors.text.blue} />
              </View>
              <Text className="text-xl font-semibold text-notion-text-default dark:text-notion-darkText-default mb-2">No Students Found</Text>
              <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-grey text-center mb-6">
                {searchQuery || filters.classStandard || filters.division
                  ? 'Try adjusting your search or filter to find what you\'re looking for.'
                  : 'Start by adding your first student to the classroom.'}
              </Text>
              {!searchQuery && !filters.classStandard && !filters.division && (
                <TouchableOpacity
                  onPress={() => navigation.navigate('AddStudent')}
                  className="px-6 py-3 bg-notion-text-blue dark:bg-notion-darkText-blue rounded-xl flex-row items-center"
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
          <View className="bg-red-100 dark:bg-red-900/20 rounded-full p-4 mb-4">
            <AlertTriangle size={32} color={notionColors.text.red} />
          </View>
          <Text className="text-center text-gray-900 dark:text-gray-100 text-base mb-2">
            Are you sure you want to delete {studentToDelete?.studentFullName}?
          </Text>
          <Text className="text-center text-gray-600 dark:text-gray-300 text-sm">
            This action cannot be undone.
          </Text>
        </View>
      </Modal>
    </View>
  );
};
