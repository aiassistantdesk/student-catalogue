import React, { useEffect, useRef, useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity, Animated, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStudents } from '../contexts/StudentContext';
import { useTeacher } from '../contexts/TeacherContext';
import { ProfileMenu, SkeletonCard, Button } from '../components/ui';
import { Users, UserPlus, GraduationCap, TrendingUp, Sparkles } from 'lucide-react-native';
import { shadows } from '../theme/shadows';
import { useResponsive } from '../hooks/useResponsive';

export const DashboardScreen: React.FC = () => {
  const { students, loading: studentsLoading, refreshStudents } = useStudents();
  const { currentSession, loading: teacherLoading } = useTeacher();
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const { isSmallDevice } = useResponsive();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const [countUpValues, setCountUpValues] = useState({
    total: 0,
    male: 0,
    female: 0,
  });

  const totalStudents = students.length;
  const maleStudents = students.filter((s) => s.gender === 'male').length;
  const femaleStudents = students.filter((s) => s.gender === 'female').length;

  useEffect(() => {
    if (!studentsLoading && !teacherLoading) {
      // Fade in and slide up animation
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

      // Count up animation
      animateCountUp();
    }
  }, [studentsLoading, teacherLoading, students.length]);

  const animateCountUp = () => {
    const duration = 800;
    const steps = 25;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCountUpValues({
        total: Math.floor(totalStudents * progress),
        male: Math.floor(maleStudents * progress),
        female: Math.floor(femaleStudents * progress),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCountUpValues({
          total: totalStudents,
          male: maleStudents,
          female: femaleStudents,
        });
      }
    }, stepDuration);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshStudents();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getGreetingEmoji = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '☀️';
    if (hour < 18) return '👋';
    return '🌙';
  };

  if (studentsLoading || teacherLoading) {
    return (
      <View className="flex-1 bg-gray-50">
        {/* Header Skeleton */}
        <View className="bg-white px-6 py-4 border-b border-gray-200">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <View className="w-7 h-7 bg-gray-200 rounded" />
              <View className="ml-3 flex-1">
                <View className="h-5 w-32 bg-gray-200 rounded mb-1" />
                <View className="h-3 w-24 bg-gray-200 rounded" />
              </View>
            </View>
          </View>
        </View>

        <ScrollView className="flex-1 px-6 py-6">
          {/* Title Skeleton */}
          <View className="h-8 w-40 bg-gray-200 rounded mb-6" />

          {/* Stats Skeleton */}
          <View className="flex-row mb-6">
            {[1, 2, 3].map((i) => (
              <View key={i} className="flex-1 bg-white p-6 rounded-2xl border border-gray-200 mr-3 last:mr-0">
                <View className="h-4 w-20 bg-gray-200 rounded mb-2" />
                <View className="h-10 w-16 bg-gray-200 rounded" />
              </View>
            ))}
          </View>

          {/* Recent Students Skeleton */}
          <View className="h-6 w-48 bg-gray-200 rounded mb-4" />
          <SkeletonCard />
          <SkeletonCard />
        </ScrollView>
      </View>
    );
  }

  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <View className="flex-1 bg-gray-50">
      {/* Enhanced Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between border-b border-gray-200" style={shadows.sm}>
        <View className="flex-row items-center">
          <View className="bg-blue-100 rounded-full p-2">
            <GraduationCap size={28} color="#3b82f6" />
          </View>
          <View className="ml-3">
            <Text className="text-xl font-bold text-gray-900">EduClassroom</Text>
            {currentSession && (
              <Text className="text-xs text-gray-500">
                Class {currentSession.teacher.classStandard}{currentSession.teacher.division ? `-${currentSession.teacher.division}` : ''} • {currentSession.academicYear}
              </Text>
            )}
          </View>
        </View>
        <ProfileMenu />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }}
        >
          {/* Welcome Section */}
          <View className="px-6 pt-6 pb-4">
            <View className="flex-row items-center mb-2">
              <Text className="text-3xl font-bold text-gray-900">{getGreeting()}</Text>
              <Text className="text-3xl ml-2">{getGreetingEmoji()}</Text>
            </View>
            {currentSession && (
              <Text className="text-base text-gray-600">
                Welcome back, {currentSession.teacher.name}
              </Text>
            )}
          </View>

          {/* Quick Actions */}
          <View className="px-6 flex-row mb-6">
            <View className="flex-1 mr-2">
              <Button
                variant="outline"
                onPress={() => navigation.navigate('Students' as never)}
                icon={<Users size={18} color="#374151" />}
                shadow="none"
              >
                View All
              </Button>
            </View>
            <View className="flex-1 ml-2">
              <Button
                variant="primary"
                onPress={() => navigation.navigate('AddStudent' as never)}
                icon={<UserPlus size={18} color="#fff" />}
              >
                Add Student
              </Button>
            </View>
          </View>

          {/* Animated Statistics Cards */}
          <View className="px-6">
            <View className={isSmallDevice ? "" : "flex-row mb-6"}>
              {/* Total Students Card */}
              <Animated.View
                className={isSmallDevice ? "bg-blue-600 p-6 rounded-2xl mb-4" : "flex-1 bg-blue-600 p-6 rounded-2xl mr-3"}
                style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
              >
                <View className="flex-row items-center mb-2">
                  <Users size={isSmallDevice ? 24 : 20} color="rgba(255,255,255,0.8)" />
                  <Text className={isSmallDevice ? "text-base text-blue-100 ml-2" : "text-sm text-blue-100 ml-2"}>Total Students</Text>
                </View>
                <Text className={isSmallDevice ? "text-5xl font-bold text-white mb-1" : "text-4xl font-bold text-white mb-1"}>{countUpValues.total}</Text>
                {totalStudents > 0 && (
                  <View className="flex-row items-center">
                    <TrendingUp size={16} color="#86efac" />
                    <Text className="text-sm text-blue-100 ml-1">Active</Text>
                  </View>
                )}
              </Animated.View>

              {/* Male Students Card */}
              <Animated.View
                className={isSmallDevice ? "bg-white p-6 rounded-2xl border border-gray-200 mb-4" : "flex-1 bg-white p-6 rounded-2xl border border-gray-200 mr-3"}
                style={[shadows.sm, { transform: [{ scale: fadeAnim }] }]}
              >
                <Text className={isSmallDevice ? "text-base text-gray-500 mb-2" : "text-sm text-gray-500 mb-2"}>Male Students</Text>
                <Text className={isSmallDevice ? "text-5xl font-bold text-gray-900 mb-1" : "text-4xl font-bold text-gray-900 mb-1"}>{countUpValues.male}</Text>
                {totalStudents > 0 && (
                  <Text className="text-sm text-gray-400">
                    {Math.round((maleStudents / totalStudents) * 100)}%
                  </Text>
                )}
              </Animated.View>

              {/* Female Students Card */}
              <Animated.View
                className={isSmallDevice ? "bg-white p-6 rounded-2xl border border-gray-200 mb-6" : "flex-1 bg-white p-6 rounded-2xl border border-gray-200"}
                style={[shadows.sm, { transform: [{ scale: fadeAnim }] }]}
              >
                <Text className={isSmallDevice ? "text-base text-gray-500 mb-2" : "text-sm text-gray-500 mb-2"}>Female Students</Text>
                <Text className={isSmallDevice ? "text-5xl font-bold text-gray-900 mb-1" : "text-4xl font-bold text-gray-900 mb-1"}>{countUpValues.female}</Text>
                {totalStudents > 0 && (
                  <Text className="text-sm text-gray-400">
                    {Math.round((femaleStudents / totalStudents) * 100)}%
                  </Text>
                )}
              </Animated.View>
            </View>

            {/* Recently Added Students */}
            <View className="flex-row items-center mb-4">
              <Sparkles size={20} color="#3b82f6" />
              <Text className="text-2xl font-bold text-gray-900 ml-2">Recently Added</Text>
            </View>

            {recentStudents.length > 0 ? (
              <View className="bg-white rounded-2xl p-6 border border-gray-200 mb-6" style={shadows.sm}>
                {recentStudents.map((student, index) => (
                  <TouchableOpacity
                    key={student.id}
                    onPress={() => navigation.navigate('StudentDetail' as never, { studentId: student.id } as never)}
                    className={`flex-row items-center py-4 ${index !== recentStudents.length - 1 ? 'border-b border-gray-100' : ''}`}
                    activeOpacity={0.7}
                  >
                    <View className="w-12 h-12 rounded-full bg-blue-500 items-center justify-center" style={shadows.sm}>
                      <Text className="text-lg font-bold text-white">
                        {student.studentFullName.split(' ').map(n => n.charAt(0)).slice(0, 2).join('')}
                      </Text>
                    </View>
                    <View className="flex-1 ml-4">
                      <Text className="text-base font-semibold text-gray-900">
                        {student.studentFullName}
                      </Text>
                      <Text className="text-sm text-gray-500">Roll No. {student.rollNo}</Text>
                    </View>
                    <View className="px-3 py-1.5 bg-blue-50 rounded-lg">
                      <Text className="text-xs font-medium text-blue-600">
                        Class {student.classStandard}{student.division}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <View className="bg-white rounded-2xl p-12 border-2 border-dashed border-gray-300 items-center mb-6">
                <View className="w-20 h-20 bg-blue-50 rounded-full items-center justify-center mb-4">
                  <UserPlus size={40} color="#3b82f6" />
                </View>
                <Text className="text-xl font-semibold text-gray-900 mb-2">No students yet</Text>
                <Text className="text-sm text-gray-500 mb-6 text-center max-w-sm">
                  Start building your class by adding your first student
                </Text>
                <Button
                  variant="primary"
                  onPress={() => navigation.navigate('AddStudent' as never)}
                  icon={<UserPlus size={18} color="#fff" />}
                >
                  Add First Student
                </Button>
              </View>
            )}
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};
