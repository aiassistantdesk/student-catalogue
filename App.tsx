import './global.css';
import React from 'react';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { AuthProvider } from './src/contexts/AuthContext';
import { TeacherProvider } from './src/contexts/TeacherContext';
import { StudentProvider } from './src/contexts/StudentContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import Toast from 'react-native-toast-message';
import { toastConfig } from './src/components/ui/Toast';
import { Platform, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Linking configuration for web URLs
const linking: LinkingOptions<ReactNavigation.RootParamList> = {
  prefixes: ['http://localhost:8081', 'https://localhost:8081'],
  config: {
    screens: {
      Login: 'login',
      CreateAccount: 'create-account',
      CreateTeacher: 'setup-profile',
      MainTabs: {
        path: '',
        screens: {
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

const PERSISTENCE_KEY = 'NAVIGATION_STATE';

function AppContent() {
  const { isDark } = useTheme();
  const [isReady, setIsReady] = React.useState(false);
  const [initialState, setInitialState] = React.useState();
  const [linkingEnabled, setLinkingEnabled] = React.useState(false);

  // Apply dark class to document element for web
  React.useEffect(() => {
    if (Platform.OS === 'web') {
      const root = document.documentElement;
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [isDark]);

  React.useEffect(() => {
    const restoreState = async () => {
      try {
        const initialUrl = await Linking.getInitialURL();

        if (Platform.OS === 'web' || initialUrl === null) {
          const savedStateString = Platform.OS === 'web'
            ? localStorage.getItem(PERSISTENCE_KEY)
            : await AsyncStorage.getItem(PERSISTENCE_KEY);

          const state = savedStateString ? JSON.parse(savedStateString) : undefined;

          if (state !== undefined) {
            setInitialState(state);
          }
        }
      } finally {
        setIsReady(true);
        setLinkingEnabled(true);
      }
    };

    if (!isReady) {
      restoreState();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <View className={isDark ? 'dark' : ''} style={{ flex: 1 }}>
      <SafeAreaProvider>
        <NavigationContainer
          initialState={initialState}
          onStateChange={(state) => {
            if (Platform.OS === 'web') {
              localStorage.setItem(PERSISTENCE_KEY, JSON.stringify(state));
            } else {
              AsyncStorage.setItem(PERSISTENCE_KEY, JSON.stringify(state));
            }
          }}
          linking={linkingEnabled ? linking : undefined}
          fallback={<></>}
        >
          <AuthProvider>
            <TeacherProvider>
              <StudentProvider>
                <RootNavigator />
                <Toast config={toastConfig} />
              </StudentProvider>
            </TeacherProvider>
          </AuthProvider>
        </NavigationContainer>
      </SafeAreaProvider>
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}