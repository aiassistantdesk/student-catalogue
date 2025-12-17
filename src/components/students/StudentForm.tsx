import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Select, SelectOption, Button } from '../ui';
import { toast } from '../ui/Toast';
import { studentSchema, StudentFormData } from '../../utils/validation';
import { Student, CreateStudentInput } from '../../types/student';
import { calculateAge } from '../../utils/helpers';
import { useTeacher } from '../../contexts/TeacherContext';
import { User, School, FileText, Heart, Ruler, Users, MapPin, Wallet } from 'lucide-react-native';
import { shadows } from '../../theme/shadows';
import { getDayOptions, getMonthOptions, getYearOptions, formatDateToISO, parseISODate } from '../../utils/dateHelpers';

interface StudentFormProps {
  mode: 'add' | 'edit';
  initialData?: Student;
  onSubmit: (data: CreateStudentInput) => Promise<void>;
  onCancel: () => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({
  mode,
  initialData,
  onSubmit,
  onCancel,
}) => {
  const { currentSession } = useTeacher();
  const [loading, setLoading] = useState(false);

  // Date state for birth date dropdowns
  const [birthDay, setBirthDay] = useState<string>('');
  const [birthMonth, setBirthMonth] = useState<string>('');
  const [birthYear, setBirthYear] = useState<string>('');

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: initialData
      ? {
          rollNo: initialData.rollNo,
          registerNumber: initialData.registerNumber,
          studentFullName: initialData.studentFullName,
          classStandard: initialData.classStandard,
          division: initialData.division,
          academicYear: initialData.academicYear,
          saralId: initialData.saralId,
          aparId: initialData.aparId,
          penNo: initialData.penNo,
          aadhaarNo: initialData.aadhaarNo,
          studentWeight: initialData.studentWeight,
          studentHeight: initialData.studentHeight,
          gender: initialData.gender,
          birthDate: initialData.birthDate,
          bloodGroup: initialData.bloodGroup,
          studentFatherName: initialData.studentFatherName,
          studentMotherName: initialData.studentMotherName,
          fatherMobileNo: initialData.fatherMobileNo,
          motherMobileNo: initialData.motherMobileNo,
          motherTongue: initialData.motherTongue as 'Hindi' | 'Marathi',
          religion: initialData.religion,
          caste: initialData.caste,
          casteCategory: initialData.casteCategory,
          fullAddress: initialData.fullAddress,
          studentBankAccountNo: initialData.studentBankAccountNo || '',
          photoUrl: initialData.photoUrl,
          notes: initialData.notes,
        }
      : {
          classStandard: currentSession?.teacher.classStandard || '',
          division: currentSession?.teacher.division || '',
          academicYear: currentSession?.academicYear || '',
        },
  });


  // Initialize date dropdowns from initialData
  useEffect(() => {
    if (initialData?.birthDate) {
      const { day, month, year } = parseISODate(initialData.birthDate);
      setBirthDay(day);
      setBirthMonth(month);
      setBirthYear(year);
    }
  }, [initialData]);

  const onFormSubmit = async (data: StudentFormData) => {
    setLoading(true);
    try {
      const submitData: CreateStudentInput = {
        ...data,
        studentBankAccountNo: data.studentBankAccountNo || '',
      };
      await onSubmit(submitData);
    } catch (error) {
      toast.error('Save Failed', 'Could not save student information');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Select options
  const genderOptions: SelectOption[] = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
  ];

  const categoryOptions: SelectOption[] = [
    { label: 'General', value: 'General' },
    { label: 'OBC', value: 'OBC' },
    { label: 'SC', value: 'SC' },
    { label: 'ST', value: 'ST' },
    { label: 'NT', value: 'NT' },
    { label: 'Other', value: 'Other' },
  ];

  const bloodGroupOptions: SelectOption[] = [
    { label: 'A+', value: 'A+' },
    { label: 'A-', value: 'A-' },
    { label: 'B+', value: 'B+' },
    { label: 'B-', value: 'B-' },
    { label: 'AB+', value: 'AB+' },
    { label: 'AB-', value: 'AB-' },
    { label: 'O+', value: 'O+' },
    { label: 'O-', value: 'O-' },
  ];

  const religionOptions: SelectOption[] = [
    { label: 'Hindu', value: 'Hindu' },
    { label: 'Muslim', value: 'Muslim' },
    { label: 'Christian', value: 'Christian' },
    { label: 'Other', value: 'Other' },
  ];

  const motherTongueOptions: SelectOption[] = [
    { label: 'Marathi', value: 'Marathi' },
    { label: 'Hindi', value: 'Hindi' },
  ];

  const divisionOptions: SelectOption[] = [
    { label: 'A', value: 'A' },
    { label: 'B', value: 'B' },
    { label: 'C', value: 'C' },
    { label: 'D', value: 'D' },
  ];

  // Generate academic year options (current year - 2 to current year + 3)
  const currentYear = new Date().getFullYear();
  const academicYearOptions: SelectOption[] = [];
  for (let i = -2; i <= 3; i++) {
    const startYear = currentYear + i;
    const endYear = startYear + 1;
    academicYearOptions.push({
      label: `${startYear}-${endYear}`,
      value: `${startYear}-${endYear}`,
    });
  }

  const SectionHeader = ({ icon: Icon, title, color }: { icon: any; title: string; color: string }) => (
    <View className="flex-row items-center mb-3">
      <View className={`${color} rounded-lg p-2 mr-2.5`}>
        <Icon size={18} color="#ffffff" />
      </View>
      <Text className="text-base font-bold text-notion-text-default dark:text-notion-darkText-default">{title}</Text>
    </View>
  );

  return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
      {/* Section 1: Basic Information */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={User} title="Basic Information" color="bg-notion-text-blue dark:bg-notion-darkText-blue" />

      <Controller
        control={control}
        name="studentFullName"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Student Full Name"
            value={value}
            onChangeText={onChange}
            error={errors.studentFullName?.message}
            required
            placeholder="Enter full name"
          />
        )}
      />

      <Controller
        control={control}
        name="registerNumber"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Register Number"
            value={value}
            onChangeText={onChange}
            error={errors.registerNumber?.message}
            required
            placeholder="Enter register number"
          />
        )}
      />

      <Controller
        control={control}
        name="rollNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Roll Number"
            value={value}
            onChangeText={onChange}
            error={errors.rollNo?.message}
            required
            placeholder="Enter roll number"
          />
        )}
      />
      </View>

      {/* Section 2: Class Information */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={School} title="Class Information" color="bg-notion-text-purple dark:bg-notion-darkText-purple" />

      <View className="flex-row space-x-3">
        <View className="flex-1">
          <Controller
            control={control}
            name="classStandard"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Class Standard"
                value={value}
                onChangeText={onChange}
                error={errors.classStandard?.message}
                required
                placeholder="e.g., 10"
                editable={mode === 'add'}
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
                label="Division"
                value={value}
                options={divisionOptions}
                onChange={onChange}
                error={errors.division?.message}
                required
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
      </View>

      {/* Section 3: Government IDs */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={FileText} title="Government IDs" color="bg-notion-text-purple dark:bg-notion-darkText-purple" />

      <Controller
        control={control}
        name="saralId"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Saral ID (Optional)"
            value={value}
            onChangeText={onChange}
            error={errors.saralId?.message}
            placeholder="Enter Saral ID"
          />
        )}
      />

      <Controller
        control={control}
        name="aparId"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Apar ID"
            value={value}
            onChangeText={onChange}
            error={errors.aparId?.message}
            required
            placeholder="Enter Apar ID"
          />
        )}
      />

      <Controller
        control={control}
        name="penNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="PEN Number"
            value={value}
            onChangeText={onChange}
            error={errors.penNo?.message}
            required
            placeholder="Enter PEN number"
          />
        )}
      />

      <Controller
        control={control}
        name="aadhaarNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Aadhaar Number"
            value={value}
            onChangeText={onChange}
            error={errors.aadhaarNo?.message}
            required
            placeholder="Enter 12-digit Aadhaar"
            keyboardType="number-pad"
            maxLength={12}
          />
        )}
      />

      </View>

      {/* Section 4: Personal Information */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Heart} title="Personal Information" color="bg-notion-text-pink dark:bg-notion-darkText-pink" />

      <Controller
        control={control}
        name="gender"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Gender"
            value={value}
            options={genderOptions}
            onChange={onChange}
            error={errors.gender?.message}
            required
          />
        )}
      />

      <View className="mb-4">
        <Text className="text-sm font-medium text-notion-text-default dark:text-notion-darkText-default mb-2">
          Birth Date (DD-MM-YYYY) <Text className="text-notion-text-red dark:text-notion-darkText-red">*</Text>
        </Text>
        <View className="flex-row space-x-2">
          <View className="flex-1">
            <Select
              label="Day"
              value={birthDay}
              options={getDayOptions(birthMonth, birthYear).map(d => ({
                label: d.toString(),
                value: d.toString()
              }))}
              onChange={(value) => {
                setBirthDay(value);
                if (value && birthMonth && birthYear) {
                  setValue('birthDate', formatDateToISO(value, birthMonth, birthYear));
                }
              }}
              error={errors.birthDate?.message}
              required
            />
          </View>
          <View className="flex-1">
            <Select
              label="Month"
              value={birthMonth}
              options={getMonthOptions()}
              onChange={(value) => {
                setBirthMonth(value);
                if (birthDay && value && birthYear) {
                  setValue('birthDate', formatDateToISO(birthDay, value, birthYear));
                }
              }}
              required
            />
          </View>
          <View className="flex-1">
            <Select
              label="Year"
              value={birthYear}
              options={getYearOptions().map(y => ({
                label: y.toString(),
                value: y.toString()
              }))}
              onChange={(value) => {
                setBirthYear(value);
                if (birthDay && birthMonth && value) {
                  setValue('birthDate', formatDateToISO(birthDay, birthMonth, value));
                }
              }}
              required
            />
          </View>
        </View>
      </View>

      <Controller
        control={control}
        name="bloodGroup"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Blood Group (Optional)"
            value={value || ''}
            options={bloodGroupOptions}
            onChange={onChange}
            error={errors.bloodGroup?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="motherTongue"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Mother Tongue"
            value={value || 'Marathi'}
            options={motherTongueOptions}
            onChange={onChange}
            error={errors.motherTongue?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="religion"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Religion"
            value={value}
            options={religionOptions}
            onChange={onChange}
            error={errors.religion?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="caste"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Caste (Optional)"
            value={value}
            onChangeText={onChange}
            error={errors.caste?.message}
            placeholder="Enter caste"
          />
        )}
      />

      <Controller
        control={control}
        name="casteCategory"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Caste Category"
            value={value}
            options={categoryOptions}
            onChange={onChange}
            error={errors.casteCategory?.message}
            required
          />
        )}
      />

      </View>

      {/* Section 5: Physical Attributes */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Ruler} title="Physical Attributes" color="bg-notion-text-orange dark:bg-notion-darkText-orange" />

      <View className="flex-row space-x-3">
        <View className="flex-1">
          <Controller
            control={control}
            name="studentHeight"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Height (cm) (Optional)"
                value={value}
                onChangeText={onChange}
                error={errors.studentHeight?.message}
                placeholder="e.g., 150"
                keyboardType="decimal-pad"
              />
            )}
          />
        </View>
        <View className="flex-1">
          <Controller
            control={control}
            name="studentWeight"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Weight (kg) (Optional)"
                value={value}
                onChangeText={onChange}
                error={errors.studentWeight?.message}
                placeholder="e.g., 45"
                keyboardType="decimal-pad"
              />
            )}
          />
        </View>
      </View>

      </View>

      {/* Section 6: Family Details */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Users} title="Family Details" color="bg-notion-text-green dark:bg-notion-darkText-green" />

      <Controller
        control={control}
        name="studentFatherName"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Father's Name"
            value={value}
            onChangeText={onChange}
            error={errors.studentFatherName?.message}
            required
            placeholder="Enter father's full name"
          />
        )}
      />

      <Controller
        control={control}
        name="fatherMobileNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Father's Mobile Number"
            value={value}
            onChangeText={onChange}
            error={errors.fatherMobileNo?.message}
            required
            placeholder="Enter 10-digit mobile"
            keyboardType="phone-pad"
            maxLength={10}
          />
        )}
      />

      <Controller
        control={control}
        name="studentMotherName"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Mother's Name"
            value={value}
            onChangeText={onChange}
            error={errors.studentMotherName?.message}
            required
            placeholder="Enter mother's full name"
          />
        )}
      />

      <Controller
        control={control}
        name="motherMobileNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Mother's Mobile Number"
            value={value}
            onChangeText={onChange}
            error={errors.motherMobileNo?.message}
            required
            placeholder="Enter 10-digit mobile"
            keyboardType="phone-pad"
            maxLength={10}
          />
        )}
      />

      </View>

      {/* Section 7: Address */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={MapPin} title="Address Information" color="bg-notion-text-blue dark:bg-notion-darkText-blue" />

      <Controller
        control={control}
        name="fullAddress"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Full Address (Optional)"
            value={value}
            onChangeText={onChange}
            error={errors.fullAddress?.message}
            placeholder="Enter complete address"
            multiline
            numberOfLines={3}
          />
        )}
      />

      </View>

      {/* Section 8: Financial Information */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Wallet} title="Financial Information" color="bg-notion-text-green dark:bg-notion-darkText-green" />

      <Controller
        control={control}
        name="studentBankAccountNo"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Bank Account Number"
            value={value}
            onChangeText={onChange}
            error={errors.studentBankAccountNo?.message}
            placeholder="Enter bank account number (optional)"
            keyboardType="number-pad"
          />
        )}
      />

      </View>

      {/* Action Buttons */}
      <View className="flex-row space-x-3 mt-6 mb-8">
        <View className="flex-1">
          <Button variant="outline" fullWidth onPress={onCancel}>
            Cancel
          </Button>
        </View>
        <View className="flex-1">
          <Button
            variant="primary"
            fullWidth
            onPress={handleSubmit(onFormSubmit)}
            loading={loading}
          >
            {mode === 'add' ? 'Add Student' : 'Save Changes'}
          </Button>
        </View>
      </View>
    </ScrollView>
  );
};
