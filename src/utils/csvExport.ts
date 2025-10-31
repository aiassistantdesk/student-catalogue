import { Student } from '../types/student';

/**
 * Convert students array to CSV format
 */
export const exportStudentsToCSV = (students: Student[]): string => {
  if (students.length === 0) {
    return '';
  }

  // Define CSV headers
  const headers = [
    'Roll No',
    'Register Number',
    'Student Full Name',
    'Class',
    'Division',
    'Academic Year',
    'Saral ID',
    'Apar ID',
    'PEN No',
    'Aadhaar No',
    'Weight (kg)',
    'Height (cm)',
    'Gender',
    'Birth Date',
    'Age',
    'Blood Group',
    'Father Name',
    'Mother Name',
    'Father Mobile',
    'Mother Mobile',
    'Mother Tongue',
    'Religion',
    'Caste',
    'Caste Category',
    'Address',
    'Bank Account No',
  ];

  // Create CSV rows
  const rows = students.map(student => [
    student.rollNo || '',
    student.registerNumber || '',
    student.studentFullName || '',
    student.classStandard || '',
    student.division || '',
    student.academicYear || '',
    student.saralId || '',
    student.aparId || '',
    student.penNo || '',
    student.aadhaarNo || '',
    student.studentWeight || '',
    student.studentHeight || '',
    student.gender || '',
    student.birthDate || '',
    student.age?.toString() || '',
    student.bloodGroup || '',
    student.studentFatherName || '',
    student.studentMotherName || '',
    student.fatherMobileNo || '',
    student.motherMobileNo || '',
    student.motherTongue || '',
    student.religion || '',
    student.caste || '',
    student.casteCategory || '',
    student.fullAddress || '',
    student.studentBankAccountNo || '',
  ]);

  // Escape CSV fields (handle commas, quotes, newlines)
  const escapeCSVField = (field: string): string => {
    if (field.includes(',') || field.includes('"') || field.includes('\n')) {
      return `"${field.replace(/"/g, '""')}"`;
    }
    return field;
  };

  // Combine headers and rows
  const csvContent = [
    headers.map(escapeCSVField).join(','),
    ...rows.map(row => row.map(escapeCSVField).join(',')),
  ].join('\n');

  return csvContent;
};

/**
 * Parse CSV content and convert to students array
 */
export const importStudentsFromCSV = (csvContent: string, teacherId: string): Student[] => {
  const lines = csvContent.split('\n').filter(line => line.trim());

  if (lines.length < 2) {
    throw new Error('CSV file is empty or invalid');
  }

  // Skip header row
  const dataLines = lines.slice(1);

  const students: Student[] = [];

  for (let i = 0; i < dataLines.length; i++) {
    const line = dataLines[i].trim();
    if (!line) continue;

    // Parse CSV line (handle quoted fields)
    const fields: string[] = [];
    let currentField = '';
    let insideQuotes = false;

    for (let j = 0; j < line.length; j++) {
      const char = line[j];
      const nextChar = line[j + 1];

      if (char === '"') {
        if (insideQuotes && nextChar === '"') {
          // Escaped quote
          currentField += '"';
          j++; // Skip next quote
        } else {
          // Toggle quote mode
          insideQuotes = !insideQuotes;
        }
      } else if (char === ',' && !insideQuotes) {
        // Field separator
        fields.push(currentField);
        currentField = '';
      } else {
        currentField += char;
      }
    }
    // Add last field
    fields.push(currentField);

    // Validate field count
    if (fields.length < 26) {
      console.warn(`Line ${i + 2}: Expected 26 fields, got ${fields.length}. Skipping.`);
      continue;
    }

    try {
      const student: Student = {
        id: `imported_${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${i}`,
        rollNo: fields[0],
        registerNumber: fields[1],
        studentFullName: fields[2],
        classStandard: fields[3],
        division: fields[4],
        academicYear: fields[5],
        saralId: fields[6],
        aparId: fields[7],
        penNo: fields[8],
        aadhaarNo: fields[9],
        studentWeight: fields[10],
        studentHeight: fields[11],
        gender: fields[12] as 'male' | 'female' | 'other',
        birthDate: fields[13],
        age: fields[14] ? parseInt(fields[14]) : 0,
        bloodGroup: fields[15] as any,
        studentFatherName: fields[16],
        studentMotherName: fields[17],
        fatherMobileNo: fields[18],
        motherMobileNo: fields[19],
        motherTongue: fields[20],
        religion: fields[21],
        caste: fields[22],
        casteCategory: fields[23] as any,
        fullAddress: fields[24],
        studentBankAccountNo: fields[25],
        teacherId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      students.push(student);
    } catch (error) {
      console.error(`Error parsing line ${i + 2}:`, error);
      continue;
    }
  }

  if (students.length === 0) {
    throw new Error('No valid student records found in CSV');
  }

  return students;
};
