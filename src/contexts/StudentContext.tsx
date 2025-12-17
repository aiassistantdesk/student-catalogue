import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Student,
  CreateStudentInput,
  UpdateStudentInput,
  StudentFilters,
  StudentSortOptions,
} from '../types/student';
import { calculateAge, matchesSearch } from '../utils/helpers';
import { useTeacher } from './TeacherContext';
import { useAuth } from './AuthContext';
import {
  addStudent as addStudentToFirestore,
  updateStudent as updateStudentInFirestore,
  deleteStudent as deleteStudentFromFirestore,
  subscribeToStudents,
} from '../services/firestore';

interface StudentContextType {
  students: Student[];
  loading: boolean;
  error: string | null;

  // CRUD operations
  addStudent: (input: CreateStudentInput) => Promise<Student>;
  updateStudent: (input: UpdateStudentInput) => Promise<Student>;
  deleteStudent: (id: string) => Promise<void>;
  getStudentById: (id: string) => Student | undefined;

  // Filtering and sorting
  filteredStudents: Student[];
  setFilters: (filters: StudentFilters) => void;
  setSortOptions: (options: StudentSortOptions) => void;
  filters: StudentFilters;
  sortOptions: StudentSortOptions;

  // Utility functions
  clearAllData: () => Promise<void>;
  refreshStudents: () => Promise<void>;

  // Statistics
  getTotalStudents: () => number;
  getStudentsByClass: (classStandard: string) => Student[];
  getStudentsByGender: (gender: string) => Student[];
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

interface StudentProviderProps {
  children: ReactNode;
}

export const StudentProvider: React.FC<StudentProviderProps> = ({ children }) => {
  const { currentSession } = useTeacher();
  const { firebaseUser } = useAuth();
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<StudentFilters>({});
  const [sortOptions, setSortOptions] = useState<StudentSortOptions>({
    field: 'studentFullName',
    order: 'asc',
  });

  // Subscribe to Firestore real-time updates when user is authenticated
  useEffect(() => {
    if (firebaseUser?.uid) {
      setLoading(true);
      console.log('🔥 Subscribing to Firestore for teacherId:', firebaseUser.uid);

      const unsubscribe = subscribeToStudents(
        firebaseUser.uid,
        (firestoreStudents) => {
          console.log('🔥 Received students from Firestore:', firestoreStudents.length);
          setStudents(firestoreStudents);
          setLoading(false);
          setError(null);
        }
      );

      return () => {
        console.log('🔥 Unsubscribing from Firestore');
        unsubscribe();
      };
    } else {
      // No Firebase user, reset students
      console.log('❌ No Firebase user, clearing students');
      setStudents([]);
      setLoading(false);
    }
  }, [firebaseUser?.uid]);

  // Apply filters and sorting whenever students, filters, sortOptions, or teacher session changes
  useEffect(() => {
    applyFiltersAndSort();
  }, [students, filters, sortOptions, currentSession]);

  const addStudent = async (input: CreateStudentInput): Promise<Student> => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to add students');
      }

      console.log('🔥 Adding student to Firestore for teacher:', firebaseUser.uid);

      // Remove undefined fields (Firestore doesn't accept undefined values)
      const cleanedInput: any = {
        ...input,
        age: calculateAge(input.birthDate),
      };

      // Filter out undefined values
      Object.keys(cleanedInput).forEach(key => {
        if (cleanedInput[key] === undefined) {
          delete cleanedInput[key];
        }
      });

      // Add to Firestore (returns the generated ID)
      const studentId = await addStudentToFirestore(firebaseUser.uid, cleanedInput);

      console.log('✅ Student added to Firestore with ID:', studentId);

      // Create the full student object to return
      const newStudent: Student = {
        ...cleanedInput,
        id: studentId,
        teacherId: firebaseUser.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return newStudent;
    } catch (err: any) {
      console.error('❌ Error adding student:', err);
      setError(err.message || 'Failed to add student');
      throw err;
    }
  };

  const updateStudent = async (input: UpdateStudentInput): Promise<Student> => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to update students');
      }

      console.log('🔥 Updating student in Firestore:', input.id);

      const existingStudent = students.find((s) => s.id === input.id);
      if (!existingStudent) {
        console.error('Student not found with id:', input.id);
        throw new Error('Student not found');
      }

      // Recalculate age if birthDate is updated
      const age = input.birthDate
        ? calculateAge(input.birthDate)
        : existingStudent.age;

      // Remove undefined fields (Firestore doesn't accept undefined values)
      const updates: any = {
        ...input,
        age,
      };

      // Filter out undefined values
      Object.keys(updates).forEach(key => {
        if (updates[key] === undefined) {
          delete updates[key];
        }
      });

      // Update in Firestore
      await updateStudentInFirestore(input.id, updates);
      console.log('✅ Student updated in Firestore');

      const updatedStudent: Student = {
        ...existingStudent,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      return updatedStudent;
    } catch (err: any) {
      console.error('❌ Error updating student:', err);
      setError(err.message || 'Failed to update student');
      throw err;
    }
  };

  const deleteStudent = async (id: string): Promise<void> => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to delete students');
      }

      console.log('🔥 Deleting student from Firestore:', id);
      await deleteStudentFromFirestore(id);
      console.log('✅ Student deleted from Firestore');
    } catch (err: any) {
      console.error('❌ Error deleting student:', err);
      setError(err.message || 'Failed to delete student');
      throw err;
    }
  };

  const getStudentById = (id: string): Student | undefined => {
    return students.find((s) => s.id === id);
  };

  const applyFiltersAndSort = () => {
    let result = [...students];

    console.log('=== STUDENT FILTERING DEBUG ===');
    console.log('Total students in storage:', students.length);
    console.log('All students:', students.map(s => ({
      name: s.studentFullName,
      class: s.classStandard,
      division: s.division,
      academicYear: s.academicYear
    })));
    console.log('Current session:', currentSession);

    // Apply teacher-specific filters first (class and academic year) if session exists
    if (currentSession) {
      const teacher = currentSession.teacher;
      const academicYear = currentSession.academicYear;

      console.log('Teacher class:', teacher.classStandard);
      console.log('Teacher division:', teacher.division);
      console.log('Current academic year:', academicYear);

      // Filter by teacher's class
      result = result.filter((s) => s.classStandard === teacher.classStandard);
      console.log('After class filter:', result.length, 'students');
      console.log('Students after class filter:', result.map(s => ({
        name: s.studentFullName,
        class: s.classStandard,
        division: s.division,
        academicYear: s.academicYear
      })));

      // Filter by teacher's division if specified (case-insensitive)
      if (teacher.division) {
        result = result.filter((s) =>
          s.division?.toLowerCase() === teacher.division?.toLowerCase()
        );
        console.log('After division filter:', result.length, 'students');
        console.log('Students after division filter:', result.map(s => ({
          name: s.studentFullName,
          division: s.division,
          academicYear: s.academicYear
        })));
      }

      // Filter by current academic year - ONLY show students from the selected year
      result = result.filter((s) => s.academicYear === academicYear);
      console.log('After academic year filter:', result.length, 'students');
      console.log('Filtered students:', result.map(s => ({ name: s.studentFullName, year: s.academicYear })));
    }

    // Apply search filter
    if (filters.searchQuery) {
      result = result.filter(
        (student) =>
          matchesSearch(student.studentFullName, filters.searchQuery!) ||
          matchesSearch(student.rollNo, filters.searchQuery!) ||
          matchesSearch(student.saralId || '', filters.searchQuery!) ||
          matchesSearch(student.aadhaarNo, filters.searchQuery!)
      );
    }

    // Apply class filter (additional to teacher's class if needed)
    if (filters.classStandard) {
      result = result.filter((s) => s.classStandard === filters.classStandard);
    }

    // Apply division filter
    if (filters.division) {
      result = result.filter((s) => s.division === filters.division);
    }

    // Apply gender filter
    if (filters.gender) {
      result = result.filter((s) => s.gender === filters.gender);
    }

    // Apply caste category filter
    if (filters.casteCategory) {
      result = result.filter((s) => s.casteCategory === filters.casteCategory);
    }

    // Apply blood group filter
    if (filters.bloodGroup) {
      result = result.filter((s) => s.bloodGroup === filters.bloodGroup);
    }

    // Apply academic year filter
    if (filters.academicYear) {
      result = result.filter((s) => s.academicYear === filters.academicYear);
    }

    // Apply sorting
    result.sort((a, b) => {
      let aValue: any = a[sortOptions.field];
      let bValue: any = b[sortOptions.field];

      // Handle string comparison
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortOptions.order === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOptions.order === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredStudents(result);
  };

  const clearAllData = async (): Promise<void> => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to clear data');
      }

      console.log('🔥 Clearing all students from Firestore');

      // Delete all students one by one
      const deletePromises = students.map((student) =>
        deleteStudentFromFirestore(student.id)
      );

      await Promise.all(deletePromises);
      console.log('✅ All students cleared from Firestore');
    } catch (err: any) {
      console.error('❌ Error clearing students:', err);
      setError(err.message || 'Failed to clear all data');
      throw err;
    }
  };

  const refreshStudents = async (): Promise<void> => {
    // No need to manually refresh - Firestore real-time listener handles this
    console.log('ℹ️ Students auto-refresh via Firestore real-time sync');
  };

  const getTotalStudents = (): number => {
    return students.length;
  };

  const getStudentsByClass = (classStandard: string): Student[] => {
    return students.filter((s) => s.classStandard === classStandard);
  };

  const getStudentsByGender = (gender: string): Student[] => {
    return students.filter((s) => s.gender === gender);
  };

  const value: StudentContextType = {
    students,
    loading,
    error,
    addStudent,
    updateStudent,
    deleteStudent,
    getStudentById,
    filteredStudents,
    setFilters,
    setSortOptions,
    filters,
    sortOptions,
    clearAllData,
    refreshStudents,
    getTotalStudents,
    getStudentsByClass,
    getStudentsByGender,
  };

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
};

export const useStudents = (): StudentContextType => {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error('useStudents must be used within a StudentProvider');
  }
  return context;
};
