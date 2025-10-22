import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/contexts/AuthContext';
import { TeacherProvider } from './src/contexts/TeacherContext';
import { StudentProvider } from './src/contexts/StudentContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import Toast from 'react-native-toast-message';

export default function App() {
  console.log('App component rendering...');

  return (
    <SafeAreaProvider>
      <NavigationContainer>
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