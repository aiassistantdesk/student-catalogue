import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Student } from '../../types/student';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { InfoRow } from './InfoRow';
import { formatDate, formatPhoneNumber, formatAadhaar } from '../../utils/helpers';
import {
  User,
  School,
  FileText,
  Heart,
  Ruler,
  Users,
  MapPin,
  Wallet,
  Calendar,
  Phone,
  Home,
  CreditCard,
  Activity,
} from 'lucide-react-native';
import { shadows } from '../../theme/shadows';
import { useResponsive } from '../../hooks/useResponsive';

interface StudentProfileProps {
  student: Student;
}

export const StudentProfile: React.FC<StudentProfileProps> = ({ student }) => {
  const { isSmallDevice } = useResponsive();

  const SectionHeader = ({ icon: Icon, title, color }: { icon: any; title: string; color: string }) => (
    <View className="flex-row items-center mb-2.5">
      <View className={`${color} rounded-lg p-2 mr-2.5`}>
        <Icon size={18} color="#ffffff" />
      </View>
      <Text className="text-base font-bold text-gray-900">{title}</Text>
    </View>
  );

  return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
      {/* Enhanced Header with Photo */}
      <View className="bg-white rounded-2xl overflow-hidden mb-4" style={shadows.md}>
        {/* Gradient Background Header */}
        <View className="bg-blue-600 pt-8 pb-16 px-6">
          <View className="items-center">
            <View className="bg-white rounded-full p-1.5" style={shadows.lg}>
              <Avatar
                name={student.studentFullName}
                photoUrl={student.photoUrl}
                size="xl"
                gender={student.gender === 'male' || student.gender === 'female' ? student.gender : undefined}
              />
            </View>
            <Text className="text-white text-2xl font-bold mt-4 text-center">
              {student.studentFullName}
            </Text>

            {/* Quick Info Badges below name */}
            <View className="flex-row flex-wrap justify-center mt-3" style={{ gap: 8 }}>
              <View className="bg-white/20 px-3 py-1.5 rounded-full border border-white/30">
                <Text className={`text-white font-semibold capitalize ${isSmallDevice ? 'text-base' : 'text-sm'}`}>{student.gender}</Text>
              </View>
              <View className="bg-white/20 px-3 py-1.5 rounded-full border border-white/30 flex-row items-center">
                <Calendar size={14} color="#ffffff" />
                <Text className={`text-white font-semibold ml-1.5 ${isSmallDevice ? 'text-base' : 'text-sm'}`}>Age: {student.age}</Text>
              </View>
              <View className="bg-white/20 px-3 py-1.5 rounded-full border border-white/30 flex-row items-center">
                <Activity size={14} color="#ffffff" />
                <Text className={`text-white font-semibold ml-1.5 ${isSmallDevice ? 'text-base' : 'text-sm'}`}>{student.bloodGroup}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Info Cards Overlapping Header */}
        <View className="px-4" style={{ marginTop: -32 }}>
          {/* First Row: Roll No and Class */}
          <View className="flex-row mb-2" style={{ gap: 8 }}>
            {/* Roll Number Card */}
            <View className="flex-1 bg-white rounded-xl p-3 border border-blue-100" style={shadows.sm}>
              <Text className={`font-semibold text-blue-600 uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Roll No</Text>
              <Text className={`font-bold text-gray-900 ${isSmallDevice ? 'text-base' : 'text-xl'}`}>{student.rollNo}</Text>
            </View>

            {/* Class Card */}
            <View className="flex-1 bg-white rounded-xl p-3 border border-blue-100" style={shadows.sm}>
              <Text className={`font-semibold text-blue-600 uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Class</Text>
              <Text className={`font-bold text-gray-900 ${isSmallDevice ? 'text-base' : 'text-xl'}`}>
                {student.classStandard}-{student.division}
              </Text>
            </View>
          </View>

          {/* Second Row: PEN and Aadhaar */}
          <View className="flex-row mb-4" style={{ gap: 8 }}>
            {/* PEN Number Card */}
            <View className="flex-1 bg-white rounded-xl p-3 border border-blue-100" style={shadows.sm}>
              <Text className={`font-semibold text-blue-600 uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>PEN No</Text>
              <Text className={`font-bold text-gray-900 ${isSmallDevice ? 'text-base' : 'text-xl'}`} numberOfLines={1}>
                {student.penNo || 'N/A'}
              </Text>
            </View>

            {/* Aadhaar Card */}
            <View className="flex-1 bg-white rounded-xl p-3 border border-blue-100" style={shadows.sm}>
              <Text className={`font-semibold text-blue-600 uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Aadhaar</Text>
              <Text className={`font-bold text-gray-900 ${isSmallDevice ? 'text-base' : 'text-xl'}`} numberOfLines={1}>
                {formatAadhaar(student.aadhaarNo) || 'N/A'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Basic Information with Cards */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={User} title="Basic Information" color="bg-blue-500" />

        <View className="bg-blue-50 rounded-xl p-3 mb-2 border border-blue-100">
          <Text className="text-xs font-semibold text-blue-600 uppercase mb-0.5 tracking-wide">Full Name</Text>
          <Text className="text-base font-medium text-gray-900">{student.studentFullName}</Text>
        </View>

        <View className="bg-blue-50 rounded-xl p-3 mb-2 border border-blue-100">
          <Text className="text-xs font-semibold text-blue-600 uppercase mb-0.5 tracking-wide">Register Name</Text>
          <Text className="text-base font-medium text-gray-900">{student.registerName}</Text>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-blue-50 rounded-xl p-3 border border-blue-100">
            <Text className="text-xs font-semibold text-blue-600 uppercase mb-0.5 tracking-wide">Roll No</Text>
            <Text className="text-base font-medium text-gray-900">{student.rollNo}</Text>
          </View>
          <View className="flex-1 bg-blue-50 rounded-xl p-3 border border-blue-100">
            <Text className="text-xs font-semibold text-blue-600 uppercase mb-0.5 tracking-wide">Academic Year</Text>
            <Text className="text-base font-medium text-gray-900">{student.academicYear}</Text>
          </View>
        </View>
      </View>

      {/* Government IDs with Cards */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={FileText} title="Government IDs" color="bg-indigo-500" />

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-indigo-50 rounded-xl p-3 border border-indigo-100">
            <Text className="text-xs font-semibold text-indigo-600 uppercase mb-0.5 tracking-wide">Saral ID</Text>
            <Text className="text-base font-medium text-gray-900">{student.saralId || 'Not provided'}</Text>
          </View>
          <View className="flex-1 bg-indigo-50 rounded-xl p-3 border border-indigo-100">
            <Text className="text-xs font-semibold text-indigo-600 uppercase mb-0.5 tracking-wide">Apar ID</Text>
            <Text className="text-base font-medium text-gray-900">{student.aparId || 'Not provided'}</Text>
          </View>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-indigo-50 rounded-xl p-3 border border-indigo-100">
            <Text className="text-xs font-semibold text-indigo-600 uppercase mb-0.5 tracking-wide">PEN Number</Text>
            <Text className="text-base font-medium text-gray-900">{student.penNo || 'Not provided'}</Text>
          </View>
          <View className="flex-1 bg-indigo-50 rounded-xl p-3 border border-indigo-100">
            <Text className="text-xs font-semibold text-indigo-600 uppercase mb-0.5 tracking-wide">Aadhaar</Text>
            <Text className="text-base font-medium text-gray-900">{formatAadhaar(student.aadhaarNo) || 'Not provided'}</Text>
          </View>
        </View>
      </View>

      {/* Personal Information with Cards */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Heart} title="Personal Information" color="bg-pink-500" />

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Gender</Text>
            <Text className="text-base font-medium text-gray-900 capitalize">{student.gender}</Text>
          </View>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Age</Text>
            <Text className="text-base font-medium text-gray-900">{student.age}</Text>
          </View>
        </View>

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Birth Date</Text>
            <Text className="text-base font-medium text-gray-900">{formatDate(student.birthDate)}</Text>
          </View>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Blood Group</Text>
            <Text className="text-base font-medium text-gray-900">{student.bloodGroup}</Text>
          </View>
        </View>

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Mother Tongue</Text>
            <Text className="text-base font-medium text-gray-900">{student.motherTongue || 'Not provided'}</Text>
          </View>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Religion</Text>
            <Text className="text-base font-medium text-gray-900">{student.religion || 'Not provided'}</Text>
          </View>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Caste</Text>
            <Text className="text-base font-medium text-gray-900">{student.caste || 'Not provided'}</Text>
          </View>
          <View className="flex-1 bg-pink-50 rounded-xl p-3 border border-pink-100">
            <Text className="text-xs font-semibold text-pink-600 uppercase mb-0.5 tracking-wide">Caste Category</Text>
            <Text className="text-base font-medium text-gray-900">{student.casteCategory || 'Not provided'}</Text>
          </View>
        </View>
      </View>

      {/* Physical Attributes */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Ruler} title="Physical Attributes" color="bg-orange-500" />
        <View className="flex-row" style={{ gap: 10 }}>
          <View className="flex-1 bg-orange-50 rounded-xl p-3 border border-orange-100">
            <Text className="text-xs font-semibold text-orange-600 uppercase mb-0.5">Height</Text>
            <Text className="text-xl font-bold text-gray-900">{student.studentHeight}</Text>
            <Text className="text-xs text-gray-500">centimeters</Text>
          </View>
          <View className="flex-1 bg-orange-50 rounded-xl p-3 border border-orange-100">
            <Text className="text-xs font-semibold text-orange-600 uppercase mb-0.5">Weight</Text>
            <Text className="text-xl font-bold text-gray-900">{student.studentWeight}</Text>
            <Text className="text-xs text-gray-500">kilograms</Text>
          </View>
        </View>
      </View>

      {/* Family Details */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Users} title="Family Details" color="bg-green-500" />

        <View className={isSmallDevice ? '' : 'flex-row'} style={isSmallDevice ? {} : { gap: 8 }}>
          {/* Father Info */}
          <View className={`bg-green-50 rounded-xl p-3 border border-green-100 ${isSmallDevice ? 'mb-2' : 'flex-1'}`}>
            <View className="flex-row items-center mb-1">
              <User size={14} color="#059669" />
              <Text className="text-xs font-bold text-green-700 uppercase ml-1.5">Father</Text>
            </View>
            <Text className="text-sm font-semibold text-gray-900 mb-0.5">{student.studentFatherName}</Text>
            <View className="flex-row items-center">
              <Phone size={12} color="#6b7280" />
              <Text className="text-xs text-gray-600 ml-1.5">{formatPhoneNumber(student.fatherMobileNo)}</Text>
            </View>
          </View>

          {/* Mother Info */}
          <View className={`bg-green-50 rounded-xl p-3 border border-green-100 ${isSmallDevice ? '' : 'flex-1'}`}>
            <View className="flex-row items-center mb-1">
              <User size={14} color="#059669" />
              <Text className="text-xs font-bold text-green-700 uppercase ml-1.5">Mother</Text>
            </View>
            <Text className="text-sm font-semibold text-gray-900 mb-0.5">{student.studentMotherName}</Text>
            <View className="flex-row items-center">
              <Phone size={12} color="#6b7280" />
              <Text className="text-xs text-gray-600 ml-1.5">{formatPhoneNumber(student.motherMobileNo)}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Address & Financial Combined */}
      <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={MapPin} title="Contact & Financial" color="bg-cyan-500" />

        {/* Address */}
        <View className="bg-cyan-50 rounded-xl p-3 mb-2 border border-cyan-100">
          <View className="flex-row items-center mb-1">
            <Home size={14} color="#0891b2" />
            <Text className="text-xs font-bold text-cyan-700 uppercase ml-1.5">Address</Text>
          </View>
          <Text className="text-sm text-gray-900 leading-5">{student.fullAddress}</Text>
        </View>

        {/* Bank Account */}
        <View className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
          <View className="flex-row items-center mb-1">
            <CreditCard size={14} color="#059669" />
            <Text className="text-xs font-bold text-emerald-700 uppercase ml-1.5">Bank Account</Text>
          </View>
          <Text className="text-sm font-mono text-gray-900">
            {student.studentBankAccountNo || 'Not provided'}
          </Text>
        </View>
      </View>

      {/* Additional Notes */}
      {student.notes && (
        <View className="bg-white rounded-2xl p-4 mb-3" style={shadows.sm}>
          <SectionHeader icon={FileText} title="Additional Notes" color="bg-amber-500" />
          <View className="bg-amber-50 rounded-xl p-3 border border-amber-100">
            <Text className="text-sm text-gray-900 leading-5">{student.notes}</Text>
          </View>
        </View>
      )}

      {/* Metadata */}
      <View className="bg-gray-50 rounded-2xl p-3 mb-4 border border-gray-200">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <Calendar size={14} color="#6b7280" />
            <View className="ml-2">
              <Text className="text-xs text-gray-500">Created</Text>
              <Text className="text-xs font-medium text-gray-700">{formatDate(student.createdAt)}</Text>
            </View>
          </View>
          <View className="w-px h-6 bg-gray-300 mx-2" />
          <View className="flex-row items-center flex-1">
            <Calendar size={14} color="#6b7280" />
            <View className="ml-2">
              <Text className="text-xs text-gray-500">Updated</Text>
              <Text className="text-xs font-medium text-gray-700">{formatDate(student.updatedAt)}</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
