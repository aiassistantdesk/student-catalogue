import React from 'react';
import { View, Text } from 'react-native';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-notion-bg-blue dark:bg-notion-darkBg-blue text-notion-text-blue dark:text-notion-darkText-blue';
      case 'success':
        return 'bg-notion-bg-green dark:bg-notion-darkBg-green text-notion-text-green dark:text-notion-darkText-green';
      case 'warning':
        return 'bg-notion-bg-yellow dark:bg-notion-darkBg-yellow text-notion-text-yellow dark:text-notion-darkText-yellow';
      case 'danger':
        return 'bg-notion-bg-red dark:bg-notion-darkBg-red text-notion-text-red dark:text-notion-darkText-red';
      case 'info':
        return 'bg-notion-bg-purple dark:bg-notion-darkBg-purple text-notion-text-purple dark:text-notion-darkText-purple';
      case 'default':
      default:
        return 'bg-notion-bg-grey dark:bg-notion-darkBg-grey text-notion-text-grey dark:text-notion-darkText-grey';
    }
  };

  return (
    <View className={`px-2 py-1 rounded-full ${className}`}>
      <Text className={`text-xs font-medium ${getVariantClasses()}`}>
        {children}
      </Text>
    </View>
  );
};
