import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Platform,
} from 'react-native';

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  containerClassName?: string;
}

export const Select: React.FC<SelectProps> = ({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  error,
  required,
  disabled = false,
  containerClassName = '',
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption ? selectedOption.label : placeholder;

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setModalVisible(false);
  };

  return (
    <View className={`mb-4 ${containerClassName}`}>
      {label && (
        <Text className="text-notion-text-default dark:text-notion-darkText-default text-sm font-medium mb-1">
          {label}
          {required && <Text className="text-notion-text-red dark:text-notion-darkText-red"> *</Text>}
        </Text>
      )}

      <TouchableOpacity
        className={`
          border rounded-lg px-4 py-3
          ${error ? 'border-notion-text-red dark:border-notion-darkText-red' : 'border-notion-bg-grey dark:border-notion-darkBg-grey'}
          ${disabled ? 'bg-notion-bg-grey dark:bg-notion-darkBg-grey' : 'bg-notion-ui-main dark:bg-notion-darkUi-main'}
        `}
        onPress={() => !disabled && setModalVisible(true)}
        disabled={disabled}
      >
        <Text
          className={`text-base ${
            selectedOption ? 'text-notion-text-default dark:text-notion-darkText-default' : 'text-notion-text-grey dark:text-notion-darkText-grey'
          }`}
        >
          {displayValue}
        </Text>
      </TouchableOpacity>

      {error && <Text className="text-notion-text-red dark:text-notion-darkText-red text-sm mt-1">{error}</Text>}

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/50">
          <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-t-3xl max-h-96">
            <View className="p-4 border-b border-notion-bg-grey dark:border-notion-darkBg-grey flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-notion-text-default dark:text-notion-darkText-default">
                {label || 'Select'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text className="text-notion-text-blue dark:text-notion-darkText-blue text-base font-medium">Done</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  className={`p-4 border-b border-notion-bg-grey dark:border-notion-darkBg-grey ${
                    item.value === value ? 'bg-notion-bg-blue dark:bg-notion-darkBg-blue' : ''
                  }`}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text
                    className={`text-base ${
                      item.value === value
                        ? 'text-notion-text-blue dark:text-notion-darkText-blue font-semibold'
                        : 'text-notion-text-default dark:text-notion-darkText-default'
                    }`}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
