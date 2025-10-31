import React from 'react';
import { View, TouchableOpacity, TouchableOpacityProps } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onPress?: () => void;
  pressable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onPress,
  pressable = false,
}) => {
  // Using Notion UI colors: main window bg with grey bg border
  const cardClasses = `bg-notion-ui-main dark:bg-notion-darkUi-main rounded-xl p-4 shadow-sm border border-notion-bg-grey dark:border-notion-darkBg-grey ${className}`;

  if (pressable || onPress) {
    return (
      <TouchableOpacity
        className={`${cardClasses} active:bg-notion-ui-sidebar dark:active:bg-notion-darkUi-sidebar`}
        onPress={onPress}
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View className={cardClasses}>{children}</View>;
};
