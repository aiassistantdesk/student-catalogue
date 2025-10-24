import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import { Input, Select, SelectOption, Button, Avatar } from '../ui';
import { toast } from '../ui/Toast';
import { studentSchema, StudentFormData } from '../../utils/validation';
import { Student, CreateStudentInput } from '../../types/student';
import { calculateAge } from '../../utils/helpers';
import { useTeacher } from '../../contexts/TeacherContext';
import { Camera, User, School, FileText, Heart, Ruler, Users, MapPin, Wallet, StickyNote } from 'lucide-react-native';
import { shadows } from '../../theme/shadows';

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
  const [photoUri, setPhotoUri] = useState<string | undefined>(initialData?.photoUrl);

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
          registerName: initialData.registerName,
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
          motherTongue: initialData.motherTongue,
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

  // Watch birth date to auto-calculate age
  const birthDate = watch('birthDate');

  useEffect(() => {
    if (birthDate) {
      try {
        const age = calculateAge(birthDate);
        // Age will be calculated on submit
      } catch (error) {
        // Invalid date
      }
    }
  }, [birthDate]);

  const pickImage = async () => {
    if (Platform.OS === 'web') {
      toast.info('Not Available', 'Image upload is available on mobile devices');
      return;
    }

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      toast.error('Permission Required', 'Please grant camera roll permission');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setPhotoUri(result.assets[0].uri);
      setValue('photoUrl', result.assets[0].uri);
    }
  };

  const onFormSubmit = async (data: StudentFormData) => {
    setLoading(true);
    try {
      const submitData: CreateStudentInput = {
        ...data,
        photoUrl: photoUri,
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
    { label: 'EWS', value: 'EWS' },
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
      <Text className="text-base font-bold text-gray-900">{title}</Text>
    </View>
  );

  return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
      {/* Photo Section */}
      <View className="items-center mb-6">
        <TouchableOpacity onPress={pickImage} className="relative">
          <Avatar
            name={watch('studentFullName') || 'Student'}
            photoUrl={photoUri}
            size="xl"
          />
          <View className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2">
            <Camera size={20} color="#ffffff" />
          </View>
        </TouchableOpacity>
        <Text className="text-gray-600 text-sm mt-2">Tap to change photo</Text>
      </View>

      {/* Section 1: Basic Information */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={User} title="Basic Information" color="bg-blue-500" />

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
        name="registerName"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Register Name"
            value={value}
            onChangeText={onChange}
            error={errors.registerName?.message}
            required
            placeholder="Enter register name"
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
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={School} title="Class Information" color="bg-purple-500" />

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
              <Input
                label="Division"
                value={value}
                onChangeText={onChange}
                error={errors.division?.message}
                required
                placeholder="e.g., A"
                editable={mode === 'add'}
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
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={FileText} title="Government IDs" color="bg-indigo-500" />

      <Controller
        control={control}
        name="saralId"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Saral ID"
            value={value}
            onChangeText={onChange}
            error={errors.saralId?.message}
            required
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
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Heart} title="Personal Information" color="bg-pink-500" />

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

      <Controller
        control={control}
        name="birthDate"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Birth Date"
            value={value}
            onChangeText={onChange}
            error={errors.birthDate?.message}
            required
            placeholder="YYYY-MM-DD"
            helperText="Format: YYYY-MM-DD (e.g., 2010-05-15)"
          />
        )}
      />

      <Controller
        control={control}
        name="bloodGroup"
        render={({ field: { onChange, value } }) => (
          <Select
            label="Blood Group"
            value={value}
            options={bloodGroupOptions}
            onChange={onChange}
            error={errors.bloodGroup?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="motherTongue"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Mother Tongue"
            value={value}
            onChangeText={onChange}
            error={errors.motherTongue?.message}
            required
            placeholder="Enter mother tongue"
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
            label="Caste"
            value={value}
            onChangeText={onChange}
            error={errors.caste?.message}
            required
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
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Ruler} title="Physical Attributes" color="bg-orange-500" />

      <View className="flex-row space-x-3">
        <View className="flex-1">
          <Controller
            control={control}
            name="studentHeight"
            render={({ field: { onChange, value } }) => (
              <Input
                label="Height (cm)"
                value={value}
                onChangeText={onChange}
                error={errors.studentHeight?.message}
                required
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
                label="Weight (kg)"
                value={value}
                onChangeText={onChange}
                error={errors.studentWeight?.message}
                required
                placeholder="e.g., 45"
                keyboardType="decimal-pad"
              />
            )}
          />
        </View>
      </View>

      </View>

      {/* Section 6: Family Details */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Users} title="Family Details" color="bg-green-500" />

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
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={MapPin} title="Address Information" color="bg-cyan-500" />

      <Controller
        control={control}
        name="fullAddress"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Full Address"
            value={value}
            onChangeText={onChange}
            error={errors.fullAddress?.message}
            required
            placeholder="Enter complete address"
            multiline
            numberOfLines={3}
          />
        )}
      />

      </View>

      {/* Section 8: Financial Information */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Wallet} title="Financial Information" color="bg-emerald-500" />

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

      {/* Section 9: Additional Notes */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={StickyNote} title="Additional Notes" color="bg-amber-500" />

      <Controller
        control={control}
        name="notes"
        render={({ field: { onChange, value } }) => (
          <Input
            label="Notes"
            value={value}
            onChangeText={onChange}
            error={errors.notes?.message}
            placeholder="Any additional notes (optional)"
            multiline
            numberOfLines={4}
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
