import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { useNotionColors } from '../../hooks/useColors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  required?: boolean;
  helperText?: string;
  containerClassName?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  required,
  helperText,
  containerClassName = '',
  className = '',
  ...props
}) => {
  const notionColors = useNotionColors();

  return (
    <View className={`mb-4 ${containerClassName}`}>
      {label && (
        <Text className="text-notion-text-default dark:text-notion-darkText-default text-sm font-medium mb-1">
          {label}
          {required && <Text className="text-notion-text-red dark:text-notion-darkText-red"> *</Text>}
        </Text>
      )}
      <TextInput
        className={`
          border rounded-lg px-4 py-3 text-base
          bg-notion-ui-main dark:bg-notion-darkUi-main
          ${error ? 'border-notion-text-red dark:border-notion-darkText-red' : 'border-notion-bg-grey dark:border-notion-darkBg-grey'}
          ${props.editable === false ? 'text-notion-text-grey dark:text-notion-darkText-grey opacity-75' : 'text-notion-text-default dark:text-notion-darkText-default'}
          ${className}
        `}
        placeholderTextColor={notionColors.text.grey}
        {...props}
      />
      {error && <Text className="text-notion-text-red dark:text-notion-darkText-red text-sm mt-1">{error}</Text>}
      {helperText && !error && (
        <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-sm mt-1">{helperText}</Text>
      )}
    </View>
  );
};
