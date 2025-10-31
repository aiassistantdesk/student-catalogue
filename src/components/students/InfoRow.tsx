import React from 'react';
import { View, Text } from 'react-native';

interface InfoRowProps {
  label: string;
  value: string | number | undefined;
  fullWidth?: boolean;
}

export const InfoRow: React.FC<InfoRowProps> = ({ label, value, fullWidth = false }) => {
  return (
    <View className={`${fullWidth ? 'mb-2.5' : 'mb-2'}`}>
      <Text className="text-gray-500 dark:text-gray-400 text-xs font-semibold mb-0.5 uppercase tracking-wide">{label}</Text>
      <Text className="text-gray-900 dark:text-gray-100 text-base font-medium">
        {value || 'Not provided'}
      </Text>
    </View>
  );
};
