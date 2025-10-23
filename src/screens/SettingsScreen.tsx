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
import { exportStudentsToJSON, importStudentsFromJSON } from '../utils/storage';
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
      await clearAllData();
      setClearModalVisible(false);
      toast.success('Data Cleared', 'All student data has been removed');
    } catch (error) {
      toast.error('Clear Failed', 'Could not clear data. Please try again.');
      console.error(error);
    }
  };

  const handleExportData = async () => {
    try {
      setIsExporting(true);
      const jsonData = await exportStudentsToJSON();

      if (Platform.OS === 'web') {
        // For web: Download as file
        const blob = new Blob([jsonData], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `students-export-${new Date().getTime()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success('Export Successful', `Exported ${students.length} students`);
      } else {
        // For mobile: Share
        await Share.share({
          message: jsonData,
          title: 'Students Export',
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
      if (Platform.OS === 'web') {
        toast.info('Not Available', 'Import is available on mobile devices');
        return;
      }

      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
      });

      if (result.canceled) {
        return;
      }

      const fileUri = result.assets[0].uri;
      const content = await FileSystem.readAsStringAsync(fileUri);
      await importStudentsFromJSON(content);
      await refreshStudents();
      toast.success('Import Successful', 'Students imported successfully');
    } catch (error) {
      toast.error('Import Failed', 'Failed to import data: ' + (error as Error).message);
      console.error(error);
    } finally {
      setIsImporting(false);
    }
  };

  const generateSampleData = async () => {
    try {
      setIsGenerating(true);

      if (!currentSession) {
        toast.error('No Session', 'Please set up your teacher profile first');
        return;
      }

      // Use teacher's class and division for all sample students
      const teacherClass = currentSession.teacher.classStandard;
      const teacherDivision = currentSession.teacher.division || '';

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
          fatherMobileNo: faker.phone.number('##########'),
          motherMobileNo: faker.phone.number('##########'),
          motherTongue: faker.helpers.arrayElement(['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil']),
          religion: faker.helpers.arrayElement(['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist']),
          caste: faker.helpers.arrayElement(['General', 'OBC', 'SC', 'ST']),
          casteCategory: faker.helpers.arrayElement(['General', 'OBC', 'SC', 'ST']),
          fullAddress: faker.location.streetAddress(true),
          studentBankAccountNo: faker.finance.accountNumber(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        sampleStudents.push(student);
      }

      for (const student of sampleStudents) {
        await addStudent(student);
      }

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
          <View className={isSmallDevice ? "px-4 py-6" : "px-8 py-8"}>
            {/* Title Section */}
            <View className="mb-8">
              <View className="flex-row items-center mb-3">
                <Text className={isSmallDevice ? "text-2xl font-bold text-gray-900" : "text-4xl font-bold text-gray-900"}>
                  App Settings
                </Text>
                <View className="ml-3">
                  <Sparkles size={isSmallDevice ? 24 : 28} color="#9333ea" />
                </View>
              </View>
              <Text className={isSmallDevice ? "text-sm text-gray-600" : "text-lg text-gray-600"}>
                Manage your classroom data, export records, and configure app settings.
              </Text>
            </View>

            {/* Data Statistics - Full Width Card */}
            <Animated.View
              className="bg-gradient-to-br bg-white p-8 rounded-3xl border border-gray-200 mb-6"
              style={[shadows.lg, { transform: [{ scale: fadeAnim }] }]}
            >
              <View className="flex-row items-center justify-between mb-6">
                <View className="flex-row items-center">
                  <View className="w-16 h-16 bg-blue-500 rounded-2xl items-center justify-center" style={shadows.md}>
                    <Database size={32} color="#ffffff" />
                  </View>
                  <View className="ml-4">
                    <Text className="text-2xl font-bold text-gray-900">Data Overview</Text>
                    <Text className="text-sm text-gray-500 mt-1">Current student statistics</Text>
                  </View>
                </View>
                {students.length > 0 && (
                  <View className="bg-green-500 px-4 py-2 rounded-full" style={shadows.sm}>
                    <Text className="text-sm font-bold text-white">Active</Text>
                  </View>
                )}
              </View>

              <View className="bg-blue-50 p-6 rounded-2xl mb-5" style={shadows.xs}>
                <View className="flex-row items-center mb-3">
                  <Users size={24} color="#3b82f6" />
                  <Text className="ml-2 text-sm font-semibold text-blue-600 uppercase tracking-wide">Total Enrolled</Text>
                </View>
                <Text className="text-6xl font-bold text-blue-600 mb-2">{students.length}</Text>
                <Text className="text-lg text-blue-500">Students</Text>
              </View>

              <View className="flex-row">
                <View className="flex-1 bg-gray-50 p-5 rounded-2xl mr-3" style={shadows.xs}>
                  <Text className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">Male</Text>
                  <Text className="text-4xl font-bold text-gray-900">
                    {students.filter(s => s.gender === 'male').length}
                  </Text>
                  {students.length > 0 && (
                    <Text className="text-sm text-gray-500 mt-2">
                      {Math.round((students.filter(s => s.gender === 'male').length / students.length) * 100)}%
                    </Text>
                  )}
                </View>
                <View className="flex-1 bg-gray-50 p-5 rounded-2xl" style={shadows.xs}>
                  <Text className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">Female</Text>
                  <Text className="text-4xl font-bold text-gray-900">
                    {students.filter(s => s.gender === 'female').length}
                  </Text>
                  {students.length > 0 && (
                    <Text className="text-sm text-gray-500 mt-2">
                      {Math.round((students.filter(s => s.gender === 'female').length / students.length) * 100)}%
                    </Text>
                  )}
                </View>
              </View>
            </Animated.View>

            {/* Two Column Layout for Management & Info */}
            <View className={isSmallDevice ? "" : "flex-row"}>
              {/* Data Management Card - Left */}
              <View className={isSmallDevice ? "mb-6" : "flex-1 mr-4"}>
                <Animated.View
                  className="bg-white p-8 rounded-3xl border border-gray-200"
                  style={[shadows.lg, { transform: [{ scale: fadeAnim }] }]}
                >
                  <View className="flex-row items-center mb-6">
                    <View className="w-14 h-14 bg-indigo-500 rounded-2xl items-center justify-center" style={shadows.md}>
                      <FileJson size={28} color="#ffffff" />
                    </View>
                    <View className="ml-4 flex-1">
                      <Text className="text-2xl font-bold text-gray-900">Data Management</Text>
                      <Text className="text-sm text-gray-500 mt-1">Import, export & samples</Text>
                    </View>
                  </View>

                  {/* Export Button */}
                  <TouchableOpacity
                    onPress={handleExportData}
                    disabled={isExporting || students.length === 0}
                    className={`${isExporting || students.length === 0 ? 'opacity-50' : ''} bg-green-500 py-5 px-5 rounded-2xl flex-row items-center justify-between mb-4`}
                    style={shadows.md}
                  >
                    <View className="flex-row items-center flex-1">
                      <Download size={24} color="#ffffff" />
                      <View className="ml-3 flex-1">
                        <Text className="text-lg font-bold text-white">Export Data</Text>
                        <Text className="text-sm text-green-50">Download JSON file</Text>
                      </View>
                    </View>
                    {students.length > 0 && (
                      <View className="bg-white px-3 py-2 rounded-xl">
                        <Text className="text-base font-bold text-green-600">{students.length}</Text>
                      </View>
                    )}
                  </TouchableOpacity>

                  {/* Import Button */}
                  <TouchableOpacity
                    onPress={handleImportData}
                    disabled={isImporting}
                    className={`${isImporting ? 'opacity-50' : ''} bg-blue-500 py-5 px-5 rounded-2xl flex-row items-center justify-between mb-4`}
                    style={shadows.md}
                  >
                    <View className="flex-row items-center flex-1">
                      <Upload size={24} color="#ffffff" />
                      <View className="ml-3 flex-1">
                        <Text className="text-lg font-bold text-white">Import Data</Text>
                        <Text className="text-sm text-blue-50">Load JSON file</Text>
                      </View>
                    </View>
                  </TouchableOpacity>

                  {/* Generate Sample Data Button */}
                  <TouchableOpacity
                    onPress={generateSampleData}
                    disabled={isGenerating}
                    className={`${isGenerating ? 'opacity-50' : ''} bg-purple-500 py-5 px-5 rounded-2xl flex-row items-center justify-between`}
                    style={shadows.md}
                  >
                    <View className="flex-row items-center flex-1">
                      <PlusCircle size={24} color="#ffffff" />
                      <View className="ml-3 flex-1">
                        <Text className="text-lg font-bold text-white">Generate Samples</Text>
                        <Text className="text-sm text-purple-50">Add 10 demo students</Text>
                      </View>
                    </View>
                    <View className="bg-white px-3 py-2 rounded-xl">
                      <Text className="text-base font-bold text-purple-600">+10</Text>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
              </View>

              {/* Right Column - App Info & Danger Zone */}
              <View className={isSmallDevice ? "" : "flex-1"}>
                {/* App Information Card */}
                <Animated.View
                  className="bg-purple-50 p-8 rounded-3xl border-2 border-purple-200 mb-4"
                  style={[shadows.md, { transform: [{ scale: fadeAnim }] }]}
                >
                  <View className="flex-row items-center mb-6">
                    <View className="w-14 h-14 bg-purple-500 rounded-2xl items-center justify-center" style={shadows.md}>
                      <Info size={28} color="#ffffff" />
                    </View>
                    <View className="ml-4">
                      <Text className="text-2xl font-bold text-purple-900">App Info</Text>
                      <Text className="text-sm text-purple-600 mt-1">Application details</Text>
                    </View>
                  </View>

                  <View className="bg-white p-5 rounded-2xl mb-4" style={shadows.xs}>
                    <Text className="text-sm font-semibold text-purple-600 mb-2 uppercase tracking-wide">Version</Text>
                    <Text className="text-3xl font-bold text-purple-900">1.2.3</Text>
                  </View>

                  <View className="flex-row items-center bg-white p-4 rounded-2xl" style={shadows.xs}>
                    <CheckCircle size={20} color="#10b981" />
                    <Text className="ml-3 text-base font-semibold text-gray-700">All systems operational</Text>
                  </View>
                </Animated.View>

                {/* Danger Zone Card */}
                <Animated.View
                  className="bg-red-50 p-8 rounded-3xl border-2 border-red-300"
                  style={[shadows.lg, { transform: [{ scale: fadeAnim }] }]}
                >
                  <View className="flex-row items-center mb-6">
                    <View className="w-14 h-14 bg-red-500 rounded-2xl items-center justify-center" style={shadows.md}>
                      <AlertTriangle size={28} color="#ffffff" />
                    </View>
                    <View className="ml-4">
                      <Text className="text-2xl font-bold text-red-900">Danger Zone</Text>
                      <Text className="text-sm text-red-600 mt-1">Irreversible actions</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() => setClearModalVisible(true)}
                    disabled={students.length === 0}
                    className={`${students.length === 0 ? 'opacity-50' : ''} bg-red-600 py-5 px-5 rounded-2xl flex-row items-center justify-center`}
                    style={shadows.lg}
                  >
                    <Trash2 size={24} color="#fff" />
                    <Text className="ml-3 text-lg font-bold text-white">Clear All Data</Text>
                  </TouchableOpacity>

                  {students.length > 0 ? (
                    <View className="bg-red-100 p-4 rounded-2xl mt-4" style={shadows.xs}>
                      <Text className="text-base text-red-900 text-center font-bold">
                        ⚠️ This will delete {students.length} student{students.length !== 1 ? 's' : ''}
                      </Text>
                    </View>
                  ) : (
                    <Text className="text-base text-red-600 mt-4 text-center font-semibold">
                      No data to clear
                    </Text>
                  )}
                </Animated.View>
              </View>
            </View>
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
          <View className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 mb-2">
            <Text className="text-yellow-900 text-sm text-center font-semibold">
              ⚠️ This action cannot be undone
            </Text>
          </View>
          <Text className="text-gray-500 text-sm text-center">
            Consider exporting your data before proceeding
          </Text>
        </View>
      </Modal>
    </View>
  );
};
