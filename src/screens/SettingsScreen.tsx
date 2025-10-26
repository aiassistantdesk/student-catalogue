import React, { useState, useRef, useEffect } from 'react';
import { View, ScrollView, Text, TouchableOpacity, Platform, Share, Animated } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import { useStudents } from '../contexts/StudentContext';
import { useTeacher } from '../contexts/TeacherContext';
import { Button, Modal, ProfileMenu } from '../components/ui';
import { toast } from '../components/ui/Toast';
import {
  Trash2,
  Download,
  Upload,
  AlertTriangle,
  Info,
  Database,
  Settings as SettingsIcon,
  PlusCircle,
  FileJson,
  TrendingUp,
  CheckCircle,
  Sparkles,
  Users
} from 'lucide-react-native';
import { exportStudentsToJSON, importStudentsFromJSON, saveStudents } from '../utils/storage';
import { exportStudentsToCSV, importStudentsFromCSV } from '../utils/csvExport';
import { generateId, calculateAge } from '../utils/helpers';
import { Student } from '../types/student';
import { faker } from '@faker-js/faker';
import { useResponsive } from '../hooks/useResponsive';
import { shadows } from '../theme/shadows';

export const SettingsScreen: React.FC = () => {
  const { students, clearAllData, refreshStudents, addStudent } = useStudents();
  const { currentSession } = useTeacher();
  const [clearModalVisible, setClearModalVisible] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { isSmallDevice } = useResponsive();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleClearData = async () => {
    try {
      // First, automatically export data as backup
      if (students.length > 0) {
        toast.info('Exporting Backup', 'Creating CSV backup before deletion...');

        const csvData = exportStudentsToCSV(students);

        if (Platform.OS === 'web') {
          // For web: Download as file
          const blob = new Blob([csvData], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `students-backup-${new Date().getTime()}.csv`;
          link.click();
          URL.revokeObjectURL(url);
        } else {
          // For mobile: Share
          await Share.share({
            message: csvData,
            title: 'Students CSV Backup Before Deletion',
          });
        }

        // Small delay to ensure export completes
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      // Then clear the data
      await clearAllData();
      setClearModalVisible(false);
      toast.success('Data Cleared', `CSV backup exported. All student data has been removed.`);
    } catch (error) {
      toast.error('Clear Failed', 'Could not clear data. Please try again.');
      console.error(error);
    }
  };

  const handleExportData = async () => {
    try {
      setIsExporting(true);
      const csvData = exportStudentsToCSV(students);

      if (Platform.OS === 'web') {
        // For web: Download as CSV file
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `students-export-${new Date().getTime()}.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success('Export Successful', `Exported ${students.length} students to CSV`);
      } else {
        // For mobile: Share as CSV
        await Share.share({
          message: csvData,
          title: 'Students CSV Export',
        });
      }
    } catch (error) {
      toast.error('Export Failed', 'Could not export student data');
      console.error(error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportData = async () => {
    try {
      setIsImporting(true);

      if (!currentSession) {
        toast.error('No Session', 'Please set up your teacher profile first');
        setIsImporting(false);
        return;
      }

      if (Platform.OS === 'web') {
        // Web: Use file input
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.csv,text/csv';

        input.onchange = async (e: any) => {
          const file = e.target.files?.[0];
          if (!file) {
            setIsImporting(false);
            return;
          }

          try {
            const reader = new FileReader();
            reader.onload = async (event) => {
              try {
                const csvContent = event.target?.result as string;
                const importedStudents = importStudentsFromCSV(csvContent, currentSession.teacher.id);

                console.log('🔥 Importing', importedStudents.length, 'students to Firestore');

                // Import students to Firestore one by one
                for (const student of importedStudents) {
                  try {
                    await addStudent(student);
                  } catch (err) {
                    console.error('❌ Failed to import student:', student.studentFullName, err);
                  }
                }

                toast.success('Import Successful', `Imported ${importedStudents.length} students from CSV`);
              } catch (error) {
                toast.error('Import Failed', 'Failed to parse CSV: ' + (error as Error).message);
                console.error(error);
              } finally {
                setIsImporting(false);
              }
            };
            reader.readAsText(file);
          } catch (error) {
            toast.error('Import Failed', 'Could not read file');
            console.error(error);
            setIsImporting(false);
          }
        };

        // Handle cancel (when user closes file picker without selecting)
        input.oncancel = () => {
          setIsImporting(false);
        };

        input.click();
      } else {
        // Mobile: Use DocumentPicker
        const result = await DocumentPicker.getDocumentAsync({
          type: 'text/csv',
        });

        if (result.canceled) {
          setIsImporting(false);
          return;
        }

        const fileUri = result.assets[0].uri;
        const content = await FileSystem.readAsStringAsync(fileUri);
        const importedStudents = importStudentsFromCSV(content, currentSession.teacher.id);

        console.log('🔥 Importing', importedStudents.length, 'students to Firestore');

        // Import students to Firestore one by one
        for (const student of importedStudents) {
          try {
            await addStudent(student);
          } catch (err) {
            console.error('❌ Failed to import student:', student.studentFullName, err);
          }
        }

        toast.success('Import Successful', `Imported ${importedStudents.length} students from CSV`);
        setIsImporting(false);
      }
    } catch (error) {
      toast.error('Import Failed', 'Failed to import data: ' + (error as Error).message);
      console.error(error);
      setIsImporting(false);
    }
  };

  const generateSampleData = async () => {
    try {
      setIsGenerating(true);

      if (!currentSession) {
        toast.error('No Session', 'Please set up your teacher profile first');
        setIsGenerating(false);
        return;
      }

      // Use teacher's class, division, and academic year for all sample students
      const teacherClass = currentSession.teacher.classStandard;
      const teacherDivision = currentSession.teacher.division || '';
      const academicYear = currentSession.academicYear;

      const sampleStudents: Student[] = [];
      for (let i = 0; i < 10; i++) {
        const birthDate = faker.date.between({ from: '2010-01-01', to: '2012-12-31' }).toISOString().split('T')[0];
        const student: Student = {
          id: generateId(),
          rollNo: (i + 1).toString().padStart(2, '0'), // Sequential roll numbers: 01, 02, 03...
          registerName: faker.person.fullName(),
          studentFullName: faker.person.fullName(),
          classStandard: teacherClass, // Use teacher's class
          division: teacherDivision, // Use teacher's division
          academicYear: academicYear, // Use current academic year - CRITICAL for filtering!
          saralId: `SR${faker.string.numeric(9)}`,
          aparId: `AP${faker.string.numeric(9)}`,
          penNo: `PEN${faker.string.numeric(9)}`,
          aadhaarNo: faker.string.numeric(12),
          studentWeight: faker.number.int({ min: 30, max: 60 }).toString(),
          studentHeight: faker.number.int({ min: 130, max: 160 }).toString(),
          gender: faker.helpers.arrayElement(['male', 'female']),
          birthDate: birthDate,
          age: calculateAge(birthDate),
          bloodGroup: faker.helpers.arrayElement(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
          studentFatherName: faker.person.fullName({ sex: 'male' }),
          studentMotherName: faker.person.fullName({ sex: 'female' }),
          fatherMobileNo: faker.string.numeric(10),
          motherMobileNo: faker.string.numeric(10),
          motherTongue: faker.helpers.arrayElement(['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil']),
          religion: faker.helpers.arrayElement(['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist']),
          caste: faker.helpers.arrayElement(['General', 'OBC', 'SC', 'ST']),
          casteCategory: faker.helpers.arrayElement(['General', 'OBC', 'SC', 'ST']),
          fullAddress: faker.location.streetAddress(true),
          studentBankAccountNo: faker.finance.accountNumber(),
          teacherId: currentSession.teacher.id,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        sampleStudents.push(student);
      }

      // Add all students
      for (const student of sampleStudents) {
        await addStudent(student);
      }

      // Refresh the student list to show new students
      await refreshStudents();

      toast.success(
        'Sample Data Added',
        `Added ${sampleStudents.length} students for Class ${teacherClass}${teacherDivision ? `-${teacherDivision}` : ''}`
      );
    } catch (error) {
      toast.error('Generation Failed', 'Could not generate sample data');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Enhanced Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between border-b border-gray-200" style={shadows.sm}>
        <View className="flex-row items-center">
          <View className="bg-purple-100 rounded-full p-2">
            <SettingsIcon size={28} color="#9333ea" />
          </View>
          <View className="ml-3">
            <Text className="text-xl font-bold text-gray-900">Settings</Text>
            {currentSession && (
              <Text className="text-xs text-gray-500">
                Class {currentSession.teacher.classStandard}{currentSession.teacher.division ? `-${currentSession.teacher.division}` : ''} • {currentSession.academicYear}
              </Text>
            )}
          </View>
        </View>
        <ProfileMenu />
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }}
        >
          <View className="px-6 py-6">
            {/* Data Statistics Card */}
            <Animated.View
              className="bg-white p-6 rounded-2xl border border-gray-200 mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-gray-900 mb-1">Data Overview</Text>
                <Text className="text-sm text-gray-500">Current student statistics</Text>
              </View>

              <View className="flex-row mb-4">
                <View className="flex-1 bg-blue-50 p-4 rounded-xl mr-2">
                  <Text className="text-sm text-blue-600 mb-1">Total</Text>
                  <Text className="text-3xl font-bold text-blue-600">{students.length}</Text>
                </View>
                <View className="flex-1 bg-green-50 p-4 rounded-xl mr-2">
                  <Text className="text-sm text-green-600 mb-1">Male</Text>
                  <Text className="text-3xl font-bold text-green-600">
                    {students.filter(s => s.gender === 'male').length}
                  </Text>
                </View>
                <View className="flex-1 bg-pink-50 p-4 rounded-xl">
                  <Text className="text-sm text-pink-600 mb-1">Female</Text>
                  <Text className="text-3xl font-bold text-pink-600">
                    {students.filter(s => s.gender === 'female').length}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Data Management Card */}
            <Animated.View
              className="bg-white p-6 rounded-2xl border border-gray-200 mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-gray-900 mb-1">Data Management</Text>
                <Text className="text-sm text-gray-500">Import, export, and generate sample data</Text>
              </View>

              {/* Export Button */}
              <TouchableOpacity
                onPress={handleExportData}
                disabled={isExporting || students.length === 0}
                className={`${isExporting || students.length === 0 ? 'opacity-50' : ''} bg-green-500 py-4 px-4 rounded-xl flex-row items-center justify-between mb-3`}
              >
                <View className="flex-row items-center flex-1">
                  <Download size={20} color="#ffffff" />
                  <View className="ml-3">
                    <Text className="text-base font-semibold text-white">Export to CSV</Text>
                    <Text className="text-xs text-green-100">Download student data as CSV file</Text>
                  </View>
                </View>
                {students.length > 0 && (
                  <Text className="text-sm font-bold text-white">{students.length} students</Text>
                )}
              </TouchableOpacity>

              {/* Import Button */}
              <TouchableOpacity
                onPress={handleImportData}
                disabled={isImporting}
                className={`${isImporting ? 'opacity-50' : ''} bg-blue-500 py-4 px-4 rounded-xl flex-row items-center mb-3`}
              >
                <Upload size={20} color="#ffffff" />
                <View className="ml-3">
                  <Text className="text-base font-semibold text-white">Import from CSV</Text>
                  <Text className="text-xs text-blue-100">Upload CSV file to add students</Text>
                </View>
              </TouchableOpacity>

              {/* Generate Sample Data Button */}
              <TouchableOpacity
                onPress={generateSampleData}
                disabled={isGenerating}
                className={`${isGenerating ? 'opacity-50' : ''} bg-purple-500 py-4 px-4 rounded-xl flex-row items-center justify-between`}
              >
                <View className="flex-row items-center flex-1">
                  <PlusCircle size={20} color="#ffffff" />
                  <Text className="ml-3 text-base font-semibold text-white">Generate Sample Data</Text>
                </View>
                <Text className="text-sm font-bold text-white">+10</Text>
              </TouchableOpacity>
            </Animated.View>

            {/* Danger Zone Card */}
            <Animated.View
              className="bg-white p-6 rounded-2xl border border-red-200 mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-red-600 mb-1">Danger Zone</Text>
                <Text className="text-sm text-gray-500">Irreversible actions</Text>
              </View>

              <TouchableOpacity
                onPress={() => setClearModalVisible(true)}
                disabled={students.length === 0}
                className={`${students.length === 0 ? 'opacity-50' : ''} bg-red-600 py-4 px-4 rounded-xl flex-row items-center justify-center`}
              >
                <Trash2 size={20} color="#fff" />
                <Text className="ml-3 text-base font-semibold text-white">Clear All Data</Text>
              </TouchableOpacity>

              {students.length > 0 && (
                <Text className="text-sm text-red-600 mt-3 text-center">
                  This will delete {students.length} student{students.length !== 1 ? 's' : ''}
                </Text>
              )}
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Enhanced Clear Data Confirmation Modal */}
      <Modal
        visible={clearModalVisible}
        onClose={() => setClearModalVisible(false)}
        title="⚠️ Confirm Data Deletion"
        size="sm"
        footer={
          <View className="flex-row space-x-3">
            <View className="flex-1">
              <Button
                variant="outline"
                fullWidth
                onPress={() => setClearModalVisible(false)}
              >
                Cancel
              </Button>
            </View>
            <View className="flex-1">
              <Button variant="danger" fullWidth onPress={handleClearData}>
                Delete All
              </Button>
            </View>
          </View>
        }
      >
        <View className="items-center py-6">
          <View className="bg-red-100 rounded-full p-6 mb-4">
            <AlertTriangle size={48} color="#ef4444" />
          </View>
          <Text className="text-gray-900 text-xl mb-3 text-center font-bold">
            Delete All Student Data?
          </Text>
          <View className="bg-red-50 p-4 rounded-xl mb-4 w-full">
            <Text className="text-gray-700 text-base text-center mb-2">
              You are about to permanently delete:
            </Text>
            <View className="bg-white p-3 rounded-lg">
              <Text className="text-red-600 text-2xl text-center font-bold">
                {students.length} Student{students.length !== 1 ? 's' : ''}
              </Text>
            </View>
          </View>
          <View className="bg-blue-50 p-3 rounded-lg border border-blue-200 mb-2">
            <Text className="text-blue-900 text-sm text-center font-semibold">
              💾 CSV backup will be automatically exported before deletion
            </Text>
          </View>
          <View className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
            <Text className="text-yellow-900 text-sm text-center font-semibold">
              ⚠️ This action cannot be undone
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};
