import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { AuthProvider } from './src/contexts/AuthContext';
import { TeacherProvider } from './src/contexts/TeacherContext';
import { StudentProvider } from './src/contexts/StudentContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { toastConfig } from './src/components/ui/Toast';

const linking = {
  prefixes: ['http://localhost:8081'],
  config: {
    screens: {
      Login: {
        path: 'login',
      },
      MainTabs: {
        screens: {
          Dashboard: {
            path: 'dashboard',
          },
          Students: {
            path: 'student-list',
          },
          Settings: {
            path: 'settings',
          },
        },
      },
    },
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TeacherProvider>
          <StudentProvider>
            <NavigationContainer linking={linking}>
              <RootNavigator />
              <StatusBar style="auto" />
            </NavigationContainer>
            <Toast config={toastConfig} />
          </StudentProvider>
        </TeacherProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}