import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Modal, Button } from '../ui';
import { ArrowUpDown, Check } from 'lucide-react-native';
import { StudentSortField, SortOrder } from '../../types/student';
import { useNotionColors } from '../../hooks/useColors';
import { useTheme } from '../../contexts/ThemeContext';

interface SortControlsProps {
  onSortChange: (field: StudentSortField, order: SortOrder) => void;
  currentField: StudentSortField;
  currentOrder: SortOrder;
}

interface SortOption {
  label: string;
  field: StudentSortField;
}

const sortOptions: SortOption[] = [
  { label: 'Name', field: 'studentFullName' },
  { label: 'Roll Number', field: 'rollNo' },
  { label: 'Age', field: 'age' },
];

export const SortControls: React.FC<SortControlsProps> = ({
  onSortChange,
  currentField,
  currentOrder,
}) => {
  const notionColors = useNotionColors();
  const { isDark } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedField, setSelectedField] = useState<StudentSortField>(currentField);
  const [selectedOrder, setSelectedOrder] = useState<SortOrder>(currentOrder);

  const handleApply = () => {
    onSortChange(selectedField, selectedOrder);
    setModalVisible(false);
  };

  const currentSortLabel =
    sortOptions.find((opt) => opt.field === currentField)?.label || 'Name';

  return (
    <>
      <TouchableOpacity
        className="flex-row items-center justify-center border border-notion-bg-grey dark:border-notion-darkBg-grey rounded-lg px-4 py-3"
        style={{ backgroundColor: isDark ? '#454B4E' : notionColors.ui.main }}
        onPress={() => setModalVisible(true)}
      >
        <ArrowUpDown size={20} color={notionColors.text.grey} />
        <Text className="ml-2 text-notion-text-default dark:text-notion-darkText-default font-medium">
          {currentSortLabel} ({currentOrder === 'asc' ? 'A-Z' : 'Z-A'})
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Sort Students"
        size="md"
        footer={
          <Button variant="primary" fullWidth onPress={handleApply}>
            Apply Sort
          </Button>
        }
      >
        <View>
          <Text className="text-notion-text-default dark:text-notion-darkText-default font-semibold mb-3">Sort By</Text>
          {sortOptions.map((option) => (
            <TouchableOpacity
              key={option.field}
              className={`flex-row items-center justify-between p-3 rounded-lg mb-2 ${
                selectedField === option.field ? 'bg-notion-bg-blue dark:bg-notion-darkBg-blue' : 'bg-notion-bg-grey dark:bg-notion-darkBg-grey'
              }`}
              onPress={() => setSelectedField(option.field)}
            >
              <Text
                className={`text-base ${
                  selectedField === option.field
                    ? 'text-notion-text-blue dark:text-notion-darkText-blue font-semibold'
                    : 'text-notion-text-default dark:text-notion-darkText-default'
                }`}
              >
                {option.label}
              </Text>
              {selectedField === option.field && <Check size={20} color={notionColors.text.blue} />}
            </TouchableOpacity>
          ))}

          <Text className="text-notion-text-default dark:text-notion-darkText-default font-semibold mb-3 mt-4">Order</Text>
          <View className="flex-row space-x-3">
            <TouchableOpacity
              className={`flex-1 p-3 rounded-lg ${
                selectedOrder === 'asc' ? 'bg-notion-bg-blue dark:bg-notion-darkBg-blue' : 'bg-notion-bg-grey dark:bg-notion-darkBg-grey'
              }`}
              onPress={() => setSelectedOrder('asc')}
            >
              <Text
                className={`text-center font-medium ${
                  selectedOrder === 'asc' ? 'text-notion-text-blue dark:text-notion-darkText-blue' : 'text-notion-text-default dark:text-notion-darkText-default'
                }`}
              >
                Ascending (A-Z)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className={`flex-1 p-3 rounded-lg ${
                selectedOrder === 'desc' ? 'bg-notion-bg-blue dark:bg-notion-darkBg-blue' : 'bg-notion-bg-grey dark:bg-notion-darkBg-grey'
              }`}
              onPress={() => setSelectedOrder('desc')}
            >
              <Text
                className={`text-center font-medium ${
                  selectedOrder === 'desc' ? 'text-notion-text-blue dark:text-notion-darkText-blue' : 'text-notion-text-default dark:text-notion-darkText-default'
                }`}
              >
                Descending (Z-A)
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};
