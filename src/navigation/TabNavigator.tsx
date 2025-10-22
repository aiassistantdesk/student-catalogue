import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Users, Settings } from 'lucide-react-native';
import { TabParamList } from './types';
import { DashboardScreen } from '../screens/DashboardScreen';
import { StudentsScreen } from '../screens/StudentsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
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
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home size={26} color={color} />,
        }}
      />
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
