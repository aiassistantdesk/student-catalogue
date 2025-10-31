import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { StudentDetailScreen } from '../screens/StudentDetailScreen';
import { AddStudentScreen } from '../screens/AddStudentScreen';
import { EditStudentScreen } from '../screens/EditStudentScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { CreateTeacherScreen } from '../screens/CreateTeacherScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { useAuth } from '../contexts/AuthContext';
import { useTeacher } from '../contexts/TeacherContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading: authLoading, isProfileComplete } = useAuth();
  const { loading: teacherLoading } = useTeacher();

  // Show loading screen while checking auth status
  if (authLoading || (isAuthenticated && teacherLoading)) {
    console.log('RootNavigator: Loading...', { authLoading, teacherLoading, isAuthenticated });
    return (
      <View style={{ flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ marginTop: 16, color: '#6b7280' }}>Loading...</Text>
      </View>
    );
  }

  console.log('RootNavigator: Rendering navigation', { isAuthenticated, isProfileComplete });

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        // Not logged in - show login screen
        <Stack.Screen name="Login" component={LoginScreen} />
      ) : !isProfileComplete ? (
        // Logged in but no profile - show teacher setup
        <Stack.Screen name="CreateTeacher" component={CreateTeacherScreen} />
      ) : (
        // Logged in with complete profile - show app
        <>
          <Stack.Screen name="MainTabs" component={TabNavigator} />
          <Stack.Screen name="StudentDetail" component={StudentDetailScreen} />
          <Stack.Screen name="AddStudent" component={AddStudentScreen} />
          <Stack.Screen name="EditStudent" component={EditStudentScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </>
      )}
    </Stack.Navigator>
  );
};
