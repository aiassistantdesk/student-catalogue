import React from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Menu, ArrowLeft } from 'lucide-react-native';
import { useNotionColors } from '../../hooks/useColors';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  onMenuPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showBack = false,
  onBack,
  rightAction,
  onMenuPress,
}) => {
  const notionColors = useNotionColors();

  return (
    <View
      className={`
        bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar border-b border-notion-bg-grey dark:border-notion-darkBg-grey
        ${Platform.OS === 'web' ? 'shadow-sm' : ''}
      `}
    >
      <View className="px-4 py-4 flex-row items-center justify-between">
        {/* Left side */}
        <View className="flex-row items-center flex-1">
          {showBack && onBack ? (
            <TouchableOpacity
              onPress={onBack}
              className="w-10 h-10 rounded-full bg-notion-bg-grey dark:bg-notion-darkBg-grey items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color={notionColors.text.grey} />
            </TouchableOpacity>
          ) : onMenuPress ? (
            <TouchableOpacity onPress={onMenuPress} className="mr-3">
              <Menu size={24} color={notionColors.text.default || notionColors.text.grey} />
            </TouchableOpacity>
          ) : null}

          <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-grey" numberOfLines={1}>
            {title}
          </Text>
        </View>

        {/* Right side */}
        {rightAction && <View>{rightAction}</View>}
      </View>
    </View>
  );
};
