import React, { useState, useRef, useEffect } from 'react';
import { View, ScrollView, Text, TouchableOpacity, Platform, Share, Animated } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import { useStudents } from '../contexts/StudentContext';
import { useTeacher } from '../contexts/TeacherContext';
import { Button, Modal, ProfileMenu } from '../components/ui';
import { DarkModeToggle } from '../components/ui/DarkModeToggle';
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
import { useNotionColors } from '../hooks/useColors';

export const SettingsScreen: React.FC = () => {
  const { students, clearAllData, refreshStudents, addStudent } = useStudents();
  const { currentSession } = useTeacher();
  const [clearModalVisible, setClearModalVisible] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { isSmallDevice } = useResponsive();
  const notionColors = useNotionColors();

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

        // Generate filename: class-7A_30.10.2025_09.39.csv
        const now = new Date();
        const day = now.getDate().toString().padStart(2, '0');
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const year = now.getFullYear();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');

        const classStandard = currentSession?.teacher.classStandard || '';
        const division = currentSession?.teacher.division || '';
        const className = `Class-${classStandard}${division}`;
        const dateStr = `${day}.${month}.${year}`;
        const timeStr = `${hours}.${minutes}`;
        const filename = `Backup_${className}_${dateStr}_${timeStr}.csv`;

        if (Platform.OS === 'web') {
          // For web: Download as file
          const blob = new Blob([csvData], { type: 'text/csv' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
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

      // Generate filename: class-7A_30.10.2025_09.39.csv
      const now = new Date();
      const day = now.getDate().toString().padStart(2, '0');
      const month = (now.getMonth() + 1).toString().padStart(2, '0');
      const year = now.getFullYear();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');

      const classStandard = currentSession?.teacher.classStandard || '';
      const division = currentSession?.teacher.division || '';
      const className = `Class-${classStandard}${division}`;
      const dateStr = `${day}.${month}.${year}`;
      const timeStr = `${hours}.${minutes}`;
      const filename = `Export_${className}_${dateStr}_${timeStr}.csv`;

      if (Platform.OS === 'web') {
        // For web: Download as CSV file
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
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
          registerNumber: `REG${(i + 1).toString().padStart(4, '0')}`, // Sequential register numbers: REG0001, REG0002, etc.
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
    <View className="flex-1 bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar">
      {/* Enhanced Header */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main px-6 py-4 flex-row items-center justify-between border-b border-notion-bg-grey dark:border-notion-darkBg-grey" style={shadows.sm}>
        <View className="flex-row items-center">
          <View className="bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-full p-2">
            <SettingsIcon size={28} color={notionColors.text.purple} />
          </View>
          <View className="ml-3">
            <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-grey">Settings</Text>
            {currentSession && (
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">
                Class {currentSession.teacher.classStandard}{currentSession.teacher.division ? `-${currentSession.teacher.division}` : ''} • {currentSession.academicYear}
              </Text>
            )}
          </View>
        </View>
        <View className="flex-row items-center">
          <DarkModeToggle />
          <ProfileMenu />
        </View>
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
              className="bg-notion-ui-main dark:bg-notion-darkUi-main p-6 rounded-2xl border border-notion-bg-grey dark:border-notion-darkBg-grey mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-1">Data Overview</Text>
                <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-default" style={{ opacity: 0.7 }}>Current student statistics</Text>
              </View>

              <View className="flex-row mb-4">
                <View className="flex-1 bg-notion-bg-blue dark:bg-notion-darkBg-blue p-4 rounded-xl mr-2">
                  <Text className="text-sm text-notion-text-blue dark:text-notion-darkText-blue mb-1">Total</Text>
                  <Text className="text-3xl font-bold text-notion-text-blue dark:text-notion-darkText-blue">{students.length}</Text>
                </View>
                <View className="flex-1 bg-notion-bg-green dark:bg-notion-darkBg-green p-4 rounded-xl mr-2">
                  <Text className="text-sm text-notion-text-green dark:text-notion-darkText-green mb-1">Male</Text>
                  <Text className="text-3xl font-bold text-notion-text-green dark:text-notion-darkText-green">
                    {students.filter(s => s.gender === 'male').length}
                  </Text>
                </View>
                <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink p-4 rounded-xl">
                  <Text className="text-sm text-notion-text-pink dark:text-notion-darkText-pink mb-1">Female</Text>
                  <Text className="text-3xl font-bold text-notion-text-pink dark:text-notion-darkText-pink">
                    {students.filter(s => s.gender === 'female').length}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Data Management Card */}
            <Animated.View
              className="bg-notion-ui-main dark:bg-notion-darkUi-main p-6 rounded-2xl border border-notion-bg-grey dark:border-notion-darkBg-grey mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-default mb-1">Data Management</Text>
                <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-default" style={{ opacity: 0.7 }}>Import, export, and generate sample data</Text>
              </View>

              {/* Export Button */}
              <TouchableOpacity
                onPress={handleExportData}
                disabled={isExporting || students.length === 0}
                className={`${isExporting || students.length === 0 ? 'opacity-50' : ''} bg-notion-bg-green dark:bg-notion-darkBg-green border border-notion-bg-green dark:border-notion-darkBg-green py-4 px-4 rounded-xl flex-row items-center justify-between mb-3`}
              >
                <View className="flex-row items-center flex-1">
                  <Download size={20} color={notionColors.text.green} />
                  <View className="ml-3">
                    <Text className="text-base font-semibold text-notion-text-green dark:text-notion-darkText-green">Export to CSV</Text>
                    <Text className="text-xs text-notion-text-green dark:text-white" style={{ opacity: 0.8 }}>Download student data as CSV file</Text>
                  </View>
                </View>
                {students.length > 0 && !isSmallDevice && (
                  <Text className="text-sm font-bold text-notion-text-green dark:text-notion-darkText-green">{students.length} students</Text>
                )}
              </TouchableOpacity>

              {/* Import Button */}
              <TouchableOpacity
                onPress={handleImportData}
                disabled={isImporting}
                className={`${isImporting ? 'opacity-50' : ''} bg-notion-bg-blue dark:bg-notion-darkBg-blue border border-notion-bg-blue dark:border-notion-darkBg-blue py-4 px-4 rounded-xl flex-row items-center mb-3`}
              >
                <Upload size={20} color={notionColors.text.blue} />
                <View className="ml-3">
                  <Text className="text-base font-semibold text-notion-text-blue dark:text-notion-darkText-blue">Import from CSV</Text>
                  <Text className="text-xs text-notion-text-blue dark:text-white" style={{ opacity: 0.8 }}>Upload CSV file to add students</Text>
                </View>
              </TouchableOpacity>

              {/* Generate Sample Data Button */}
              <TouchableOpacity
                onPress={generateSampleData}
                disabled={isGenerating}
                className={`${isGenerating ? 'opacity-50' : ''} bg-notion-bg-purple dark:bg-notion-darkBg-purple border border-notion-bg-purple dark:border-notion-darkBg-purple py-4 px-4 rounded-xl flex-row items-center justify-between`}
              >
                <View className="flex-row items-center flex-1">
                  <PlusCircle size={20} color={notionColors.text.purple} />
                  <View className="ml-3">
                    <Text className="text-base font-semibold text-notion-text-purple dark:text-notion-darkText-purple">Generate Sample Data</Text>
                    <Text className="text-xs text-notion-text-purple dark:text-white" style={{ opacity: 0.8 }}>Add 10 sample students for testing</Text>
                  </View>
                </View>
                {!isSmallDevice && (
                  <Text className="text-sm font-bold text-notion-text-purple dark:text-notion-darkText-purple">+10</Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            {/* Danger Zone Card */}
            <Animated.View
              className="bg-notion-ui-main dark:bg-notion-darkUi-main p-6 rounded-2xl border border-notion-bg-red dark:border-notion-darkBg-red mb-6"
              style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="mb-4">
                <Text className="text-xl font-bold text-notion-text-red dark:text-notion-darkText-red mb-1">Danger Zone</Text>
                <Text className="text-sm text-notion-text-grey dark:text-notion-darkText-default" style={{ opacity: 0.7 }}>Irreversible actions</Text>
              </View>

              <TouchableOpacity
                onPress={() => setClearModalVisible(true)}
                disabled={students.length === 0}
                className={`${students.length === 0 ? 'opacity-50' : ''} bg-notion-text-red dark:bg-notion-darkText-red py-4 px-4 rounded-xl flex-row items-center justify-center`}
              >
                <Trash2 size={20} color="#fff" />
                <Text className="ml-3 text-base font-semibold text-white">Clear All Data</Text>
              </TouchableOpacity>

              {students.length > 0 && (
                <Text className="text-sm text-notion-text-red dark:text-notion-darkText-red mt-3 text-center">
                  This will delete {students.length} student{students.length !== 1 ? 's' : ''}
                </Text>
              )}
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Clear Data Confirmation Modal - Notion Style */}
      <Modal
        visible={clearModalVisible}
        onClose={() => setClearModalVisible(false)}
        title=""
        size="sm"
        footer={
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Button
                variant="outline"
                size="md"
                fullWidth
                onPress={() => setClearModalVisible(false)}
              >
                Cancel
              </Button>
            </View>
            <View className="flex-1">
              <Button
                variant="danger"
                size="md"
                fullWidth
                onPress={handleClearData}
              >
                Delete All Data
              </Button>
            </View>
          </View>
        }
      >
        <View>
          {/* Icon and Title - 8px top padding */}
          <View className="items-center mb-5 pt-2">
            {/* Icon Container - 56x56 with 14px padding = 28px icon space */}
            <View className="bg-notion-bg-red dark:bg-notion-darkBg-red rounded-xl p-3.5 mb-3">
              <AlertTriangle size={40} color={notionColors.text.red} strokeWidth={2} />
            </View>

            {/* Title - 18px, bold, 8px bottom margin */}
            <Text className="text-notion-text-default dark:text-notion-darkText-default text-lg font-bold text-center mb-2 px-4">
              Delete all student data?
            </Text>

            {/* Description - 14px, line height 20px */}
            <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-sm text-center px-6" style={{ lineHeight: 20 }}>
              This action cannot be undone. All student records will be permanently removed.
            </Text>
          </View>

          {/* Info Box - 16px padding, 12px border radius */}
          <View className="bg-notion-ui-sidebar dark:bg-notion-darkUi-sidebar rounded-xl border border-notion-bg-grey dark:border-notion-darkBg-grey overflow-hidden">
            {/* First Info Item - 16px padding */}
            <View className="flex-row items-start p-4">
              <Users size={16} color={notionColors.text.red} style={{ marginTop: 2 }} />
              <View className="ml-3 flex-1">
                <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-sm" style={{ lineHeight: 20 }}>
                  All records from your current class will be deleted
                </Text>
              </View>
            </View>

            {/* Divider - 1px, no margin */}
            <View className="h-px bg-notion-bg-grey dark:bg-notion-darkBg-grey mx-4" />

            {/* Second Info Item - 16px padding */}
            <View className="flex-row items-start p-4">
              <Download size={16} color={notionColors.text.green} style={{ marginTop: 2 }} />
              <View className="ml-3 flex-1">
                <Text className="text-notion-text-grey dark:text-notion-darkText-grey text-sm" style={{ lineHeight: 20 }}>
                  A CSV export will be downloaded before deletion
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
