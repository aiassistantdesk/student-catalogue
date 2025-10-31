import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Users, Settings } from 'lucide-react-native';
import { TabParamList } from './types';
import { StudentsScreen } from '../screens/StudentsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { useTheme } from '../contexts/ThemeContext';
import { NotionColors } from '../constants/Colors';

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = isDark ? NotionColors.dark : NotionColors.light;

  return (
    <Tab.Navigator
      initialRouteName="Students"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.text.blue,
        tabBarInactiveTintColor: colors.text.grey,
        tabBarStyle: {
          backgroundColor: colors.ui.main,
          borderTopWidth: 1,
          borderTopColor: isDark ? colors.bg.grey : colors.bg.grey,
          paddingBottom: 12,  // Increased from 8 for better touch
          paddingTop: 12,     // Increased from 8 for better touch
          height: 68,         // Increased from 60 for larger touch targets
          pointerEvents: 'auto',
        },
        tabBarLabelStyle: {
          fontSize: 13,       // Increased from 12 for better readability
          fontWeight: '600',
          marginTop: 4,       // Added spacing between icon and label
        },
        tabBarIconStyle: {
          marginTop: 4,       // Added top margin for better spacing
        },
        tabBarLabel: route.name === 'Students' ? 'Students' : 'Settings',
      })}
    >
      <Tab.Screen
        name="Students"
        component={StudentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Users size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Settings size={26} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};
