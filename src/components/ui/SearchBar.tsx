import React from 'react';
import { View, TextInput, TouchableOpacity, TextInputProps } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useNotionColors } from '../../hooks/useColors';
import { useTheme } from '../../contexts/ThemeContext';

interface SearchBarProps extends TextInputProps {
  onClear?: () => void;
  containerClassName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  onClear,
  placeholder = 'Search...',
  containerClassName = '',
  ...props
}) => {
  const notionColors = useNotionColors();
  const { isDark } = useTheme();

  return (
    <View className={`relative ${containerClassName}`}>
      <View className="absolute left-3 top-3 z-10">
        <Search size={20} color={notionColors.text.grey} />
      </View>

      <TextInput
        className="border border-notion-bg-grey dark:border-notion-darkBg-grey rounded-lg pl-10 pr-10 py-3 text-base text-notion-text-default dark:text-notion-darkText-default"
        style={{ backgroundColor: isDark ? '#454B4E' : notionColors.ui.main }}
        placeholder={placeholder}
        placeholderTextColor={notionColors.text.grey}
        value={value}
        onChangeText={onChangeText}
        {...props}
      />

      {value && value.length > 0 && (
        <TouchableOpacity
          className="absolute right-3 top-3 z-10"
          onPress={onClear}
        >
          <X size={20} color={notionColors.text.grey} />
        </TouchableOpacity>
      )}
    </View>
  );
};
