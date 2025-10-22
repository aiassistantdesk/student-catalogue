import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/contexts/AuthContext';
import { TeacherProvider } from './src/contexts/TeacherContext';
import { StudentProvider } from './src/contexts/StudentContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import Toast from 'react-native-toast-message';

// Linking configuration for web URLs
const linking = {
  prefixes: ['http://localhost:8081', 'https://localhost:8081'],
  config: {
    screens: {
      Login: 'login',
      CreateAccount: 'create-account',
      CreateTeacher: 'setup-profile',
      MainTabs: {
        path: '',
        screens: {
          Dashboard: 'dashboard',
          Students: 'students',
          Settings: 'settings',
        },
      },
      StudentDetail: 'student/:studentId',
      AddStudent: 'add-student',
      EditStudent: 'edit-student/:studentId',
      Profile: 'profile',
    },
  },
};

export default function App() {
  console.log('App component rendering...');

  return (
    <SafeAreaProvider>
      <NavigationContainer linking={linking} fallback={<></>}>
        <AuthProvider>
          <TeacherProvider>
            <StudentProvider>
              <RootNavigator />
              <Toast />
            </StudentProvider>
          </TeacherProvider>
        </AuthProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}