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
import { useNotionColors } from '../../hooks/useColors';
import { useTheme } from '../../contexts/ThemeContext';

interface StudentProfileProps {
  student: Student;
}

export const StudentProfile: React.FC<StudentProfileProps> = ({ student }) => {
  const { isSmallDevice } = useResponsive();
  const notionColors = useNotionColors();
  const { isDark } = useTheme();

  const SectionHeader = ({ icon: Icon, title, color }: { icon: any; title: string; color: string }) => (
    <View className="flex-row items-center mb-2.5">
      <View className={`${color} rounded-lg p-2 mr-2.5`}>
        <Icon size={18} color="#ffffff" />
      </View>
      <Text className="text-base font-bold text-notion-text-default dark:text-notion-darkText-default">{title}</Text>
    </View>
  );

  return (
    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
      {/* Enhanced Header with Photo */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl overflow-hidden mb-4" style={shadows.md}>
        {/* Gradient Background Header - Using Notion Blue */}
        <View style={{ backgroundColor: isDark ? '#364954' : notionColors.text.blue }} className="pt-8 pb-16 px-6">
          <View className="items-center">
            <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-full p-1.5" style={shadows.lg}>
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
            <View className="flex-1 bg-notion-ui-main dark:bg-notion-darkUi-main rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue" style={shadows.sm}>
              <Text className={`font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Roll No</Text>
              <Text className={`font-bold text-notion-text-default dark:text-notion-darkText-default ${isSmallDevice ? '' : 'text-xl'}`} style={isSmallDevice ? { fontSize: 15 } : {}}>{student.rollNo}</Text>
            </View>

            {/* Class Card */}
            <View className="flex-1 bg-notion-ui-main dark:bg-notion-darkUi-main rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue" style={shadows.sm}>
              <Text className={`font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Class</Text>
              <Text className={`font-bold text-notion-text-default dark:text-notion-darkText-default ${isSmallDevice ? '' : 'text-xl'}`} style={isSmallDevice ? { fontSize: 15 } : {}}>
                {student.classStandard}-{student.division}
              </Text>
            </View>
          </View>

          {/* Second Row: PEN and Aadhaar */}
          <View className="flex-row mb-4" style={{ gap: 8 }}>
            {/* PEN Number Card */}
            <View className="flex-1 bg-notion-ui-main dark:bg-notion-darkUi-main rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue" style={shadows.sm}>
              <Text className={`font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>PEN No</Text>
              <Text className={`font-bold text-notion-text-default dark:text-notion-darkText-default ${isSmallDevice ? '' : 'text-xl'}`} style={isSmallDevice ? { fontSize: 15 } : {}} numberOfLines={1}>
                {student.penNo || '-'}
              </Text>
            </View>

            {/* Aadhaar Card */}
            <View className="flex-1 bg-notion-ui-main dark:bg-notion-darkUi-main rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue" style={shadows.sm}>
              <Text className={`font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-1 ${isSmallDevice ? 'text-base' : 'text-xs'}`}>Aadhaar</Text>
              <Text className={`font-bold text-notion-text-default dark:text-notion-darkText-default ${isSmallDevice ? '' : 'text-xl'}`} style={isSmallDevice ? { fontSize: 15 } : {}} numberOfLines={1}>
                {formatAadhaar(student.aadhaarNo) || '-'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Basic Information with Cards */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={User} title="Basic Information" color="bg-notion-text-blue dark:bg-notion-darkText-blue" />

        <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-3 mb-2 border border-notion-bg-blue dark:border-notion-darkBg-blue">
          <Text className="text-xs font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-0.5 tracking-wide">Full Name</Text>
          <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.studentFullName}</Text>
        </View>

        <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-3 mb-2 border border-notion-bg-blue dark:border-notion-darkBg-blue">
          <Text className="text-xs font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-0.5 tracking-wide">Register Number</Text>
          <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.registerNumber}</Text>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue">
            <Text className="text-xs font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-0.5 tracking-wide">Roll No</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.rollNo}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-3 border border-notion-bg-blue dark:border-notion-darkBg-blue">
            <Text className="text-xs font-semibold text-notion-text-blue dark:text-notion-darkText-blue uppercase mb-0.5 tracking-wide">Academic Year</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.academicYear}</Text>
          </View>
        </View>
      </View>

      {/* Government IDs with Cards */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={FileText} title="Government IDs" color="bg-notion-text-purple dark:bg-notion-darkText-purple" />

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-xl p-3 border border-notion-bg-purple dark:border-notion-darkBg-purple">
            <Text className="text-xs font-semibold text-notion-text-purple dark:text-notion-darkText-purple uppercase mb-0.5 tracking-wide">Saral ID</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.saralId || '-'}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-xl p-3 border border-notion-bg-purple dark:border-notion-darkBg-purple">
            <Text className="text-xs font-semibold text-notion-text-purple dark:text-notion-darkText-purple uppercase mb-0.5 tracking-wide">Apar ID</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.aparId || '-'}</Text>
          </View>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-xl p-3 border border-notion-bg-purple dark:border-notion-darkBg-purple">
            <Text className="text-xs font-semibold text-notion-text-purple dark:text-notion-darkText-purple uppercase mb-0.5 tracking-wide">PEN Number</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.penNo || '-'}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-purple dark:bg-notion-darkBg-purple rounded-xl p-3 border border-notion-bg-purple dark:border-notion-darkBg-purple">
            <Text className="text-xs font-semibold text-notion-text-purple dark:text-notion-darkText-purple uppercase mb-0.5 tracking-wide">Aadhaar</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{formatAadhaar(student.aadhaarNo) || '-'}</Text>
          </View>
        </View>
      </View>

      {/* Personal Information with Cards */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Heart} title="Personal Information" color="bg-notion-text-pink dark:bg-notion-darkText-pink" />

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Gender</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default capitalize">{student.gender}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Age</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.age}</Text>
          </View>
        </View>

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Birth Date</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{formatDate(student.birthDate)}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Blood Group</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.bloodGroup}</Text>
          </View>
        </View>

        <View className="flex-row mb-2" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Mother Tongue</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.motherTongue || '-'}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Religion</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.religion || '-'}</Text>
          </View>
        </View>

        <View className="flex-row" style={{ gap: 8 }}>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Caste</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.caste || '-'}</Text>
          </View>
          <View className="flex-1 bg-notion-bg-pink dark:bg-notion-darkBg-pink rounded-xl p-3 border border-notion-bg-pink dark:border-notion-darkBg-pink">
            <Text className="text-xs font-semibold text-notion-text-pink dark:text-notion-darkText-pink uppercase mb-0.5 tracking-wide">Caste Category</Text>
            <Text className="text-base font-medium text-notion-text-default dark:text-notion-darkText-default">{student.casteCategory || '-'}</Text>
          </View>
        </View>
      </View>

      {/* Physical Attributes */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Ruler} title="Physical Attributes" color="bg-notion-text-orange dark:bg-notion-darkText-orange" />
        <View className="flex-row" style={{ gap: 10 }}>
          <View className="flex-1 bg-notion-bg-orange dark:bg-notion-darkBg-orange rounded-xl p-3 border border-notion-bg-orange dark:border-notion-darkBg-orange">
            <Text className="text-xs font-semibold text-notion-text-orange dark:text-notion-darkText-orange uppercase mb-0.5">Height</Text>
            <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-default">{student.studentHeight}</Text>
            <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">centimeters</Text>
          </View>
          <View className="flex-1 bg-notion-bg-orange dark:bg-notion-darkBg-orange rounded-xl p-3 border border-notion-bg-orange dark:border-notion-darkBg-orange">
            <Text className="text-xs font-semibold text-notion-text-orange dark:text-notion-darkText-orange uppercase mb-0.5">Weight</Text>
            <Text className="text-xl font-bold text-notion-text-default dark:text-notion-darkText-default">{student.studentWeight}</Text>
            <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">kilograms</Text>
          </View>
        </View>
      </View>

      {/* Family Details */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={Users} title="Family Details" color="bg-notion-text-green dark:bg-notion-darkText-green" />

        <View className={isSmallDevice ? '' : 'flex-row'} style={isSmallDevice ? {} : { gap: 8 }}>
          {/* Father Info */}
          <View className={`bg-notion-bg-green dark:bg-notion-darkBg-green rounded-xl p-3 border border-notion-bg-green dark:border-notion-darkBg-green ${isSmallDevice ? 'mb-2' : 'flex-1'}`}>
            <View className="flex-row items-center mb-1">
              <User size={14} color={notionColors.text.green} />
              <Text className="text-xs font-bold text-notion-text-green dark:text-notion-darkText-green uppercase ml-1.5">Father</Text>
            </View>
            <Text className="text-sm font-semibold text-notion-text-default dark:text-notion-darkText-default mb-0.5">{student.studentFatherName}</Text>
            <View className="flex-row items-center">
              <Phone size={12} color={notionColors.text.grey} />
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey ml-1.5">{formatPhoneNumber(student.fatherMobileNo)}</Text>
            </View>
          </View>

          {/* Mother Info */}
          <View className={`bg-notion-bg-green dark:bg-notion-darkBg-green rounded-xl p-3 border border-notion-bg-green dark:border-notion-darkBg-green ${isSmallDevice ? '' : 'flex-1'}`}>
            <View className="flex-row items-center mb-1">
              <User size={14} color={notionColors.text.green} />
              <Text className="text-xs font-bold text-notion-text-green dark:text-notion-darkText-green uppercase ml-1.5">Mother</Text>
            </View>
            <Text className="text-sm font-semibold text-notion-text-default dark:text-notion-darkText-default mb-0.5">{student.studentMotherName}</Text>
            <View className="flex-row items-center">
              <Phone size={12} color={notionColors.text.grey} />
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey ml-1.5">{formatPhoneNumber(student.motherMobileNo)}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Address & Financial Combined */}
      <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
        <SectionHeader icon={MapPin} title="Contact & Financial" color="bg-notion-text-blue dark:bg-notion-darkText-blue" />

        {/* Address */}
        <View className="bg-notion-bg-blue dark:bg-notion-darkBg-blue rounded-xl p-3 mb-2 border border-notion-bg-blue dark:border-notion-darkBg-blue">
          <View className="flex-row items-center mb-1">
            <Home size={14} color={notionColors.text.blue} />
            <Text className="text-xs font-bold text-notion-text-blue dark:text-notion-darkText-blue uppercase ml-1.5">Address</Text>
          </View>
          <Text className="text-sm text-notion-text-default dark:text-notion-darkText-default leading-5">{student.fullAddress}</Text>
        </View>

        {/* Bank Account */}
        <View className="bg-notion-bg-green dark:bg-notion-darkBg-green rounded-xl p-3 border border-notion-bg-green dark:border-notion-darkBg-green">
          <View className="flex-row items-center mb-1">
            <CreditCard size={14} color={notionColors.text.green} />
            <Text className="text-xs font-bold text-notion-text-green dark:text-notion-darkText-green uppercase ml-1.5">Bank Account</Text>
          </View>
          <Text className="text-sm font-mono text-notion-text-default dark:text-notion-darkText-default">
            {student.studentBankAccountNo || '-'}
          </Text>
        </View>
      </View>

      {/* Additional Notes */}
      {student.notes && (
        <View className="bg-notion-ui-main dark:bg-notion-darkUi-main rounded-2xl p-4 mb-3" style={shadows.sm}>
          <SectionHeader icon={FileText} title="Additional Notes" color="bg-notion-text-yellow dark:bg-notion-darkText-yellow" />
          <View className="bg-notion-bg-yellow dark:bg-notion-darkBg-yellow rounded-xl p-3 border border-notion-bg-yellow dark:border-notion-darkBg-yellow">
            <Text className="text-sm text-notion-text-default dark:text-notion-darkText-default leading-5">{student.notes}</Text>
          </View>
        </View>
      )}

      {/* Metadata */}
      <View className="bg-notion-bg-grey dark:bg-notion-darkBg-grey rounded-2xl p-3 mb-4 border border-notion-bg-grey dark:border-notion-darkBg-grey">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <Calendar size={14} color={notionColors.text.grey} />
            <View className="ml-2">
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">Created</Text>
              <Text className="text-xs font-medium text-notion-text-default dark:text-notion-darkText-default">{formatDate(student.createdAt)}</Text>
            </View>
          </View>
          <View className="w-px h-6 bg-notion-bg-grey dark:bg-notion-darkBg-grey mx-2" />
          <View className="flex-row items-center flex-1">
            <Calendar size={14} color={notionColors.text.grey} />
            <View className="ml-2">
              <Text className="text-xs text-notion-text-grey dark:text-notion-darkText-grey">Updated</Text>
              <Text className="text-xs font-medium text-notion-text-default dark:text-notion-darkText-default">{formatDate(student.updatedAt)}</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
