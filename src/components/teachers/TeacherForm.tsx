import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Input } from '../ui/Input';
import { Select, SelectOption } from '../ui/Select';
import { calculateCurrentAcademicYear, getAcademicYearOptions } from '../../utils/academicYear';
import { useNotionColors } from '../../hooks/useColors';

const teacherSchema = z.object({
  name: z.string().min(3, 'Full name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(2, 'Subject must be at least 2 characters'),
  schoolName: z.string().min(3, 'School name must be at least 3 characters'),
  classStandard: z.string().min(1, 'Class is required'),
  division: z.string().default(''), // Division is optional - default to empty string
  academicYear: z.string().min(1, 'Academic year is required'),
});

export type TeacherFormData = z.infer<typeof teacherSchema>;

interface TeacherFormProps {
  onSubmit: (data: TeacherFormData) => void;
  defaultValues?: Partial<TeacherFormData>;
  isSubmitting: boolean;
  initialEmail?: string;
}

export const TeacherForm: React.FC<TeacherFormProps> = ({
  onSubmit,
  defaultValues,
  isSubmitting,
  initialEmail,
}) => {
  const notionColors = useNotionColors();
  const { control, handleSubmit, formState: { errors } } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      ...defaultValues,
      email: initialEmail || defaultValues?.email || '',
      academicYear: defaultValues?.academicYear || calculateCurrentAcademicYear(),
      division: defaultValues?.division || '', // Default to empty string
    },
  });

  const classOptions: SelectOption[] = [
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
    { label: '6', value: '6' },
    { label: '7', value: '7' },
    { label: '8', value: '8' },
    { label: '9', value: '9' },
    { label: '10', value: '10' },
    { label: '11', value: '11' },
    { label: '12', value: '12' },
  ];

  const divisionOptions: SelectOption[] = [
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'C', value: 'C' },
    { label: 'D', value: 'D' },
  ];

  const academicYearOptions: SelectOption[] = getAcademicYearOptions().map(year => ({
    label: year,
    value: year
  }));

  return (
    <View className="p-6 bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl border border-notion-bg-grey dark:border-notion-darkBg-grey">
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Email"
            placeholder="your.email@example.com"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={!initialEmail} // Disable if pre-filled from login
          />
        )}
      />

      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Full Name"
            placeholder="Enter your full name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.name?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="subject"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Subject"
            placeholder="e.g., Mathematics, English"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.subject?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="schoolName"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="School Name"
            placeholder="Enter your school name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.schoolName?.message}
          />
        )}
      />

      <View className="flex-row space-x-4">
        <View className="flex-1">
          <Controller
            control={control}
            name="classStandard"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Class Teacher Of"
                value={value}
                options={classOptions}
                onChange={onChange}
                error={errors.classStandard?.message}
                required
              />
            )}
          />
        </View>
        <View className="flex-1">
          <Controller
            control={control}
            name="division"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Division (Optional)"
                value={value}
                options={divisionOptions}
                onChange={onChange}
                error={errors.division?.message}
              />
            )}
          />
        </View>
      </View>

      <Controller
        control={control}
        name="academicYear"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Academic Year"
            value={value}
            options={academicYearOptions}
            onChange={onChange}
            error={errors.academicYear?.message}
            required
          />
        )}
      />

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={isSubmitting}
        className="mt-6 py-4 rounded-xl"
        style={{
          backgroundColor: isSubmitting ? notionColors.bg.grey : notionColors.text.blue,
        }}
      >
        <Text className="text-white text-center font-bold text-lg">
          {isSubmitting ? 'Saving...' : 'Save and Continue'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
