import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Teacher, TeacherSession } from '../types/teacher';
import { getAuthSession } from '../utils/storage';
import { useAuth } from './AuthContext';
import {
  getTeacherProfile,
  saveTeacherProfile as saveTeacherToFirestore,
  subscribeToTeacherProfile,
} from '../services/firestore';

interface TeacherContextType {
  teacher: Teacher | null;
  loading: boolean;
  refreshTeacherData: () => Promise<void>;
  updateTeacherProfile: (updates: Partial<Teacher>) => Promise<void>;
  saveTeacher: (teacher: Teacher) => Promise<void>;
  currentSession: TeacherSession | null;
  changeAcademicYear: (academicYear: string) => Promise<void>;
}

const TeacherContext = createContext<TeacherContextType | undefined>(undefined);

export const TeacherProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { email, isAuthenticated, firebaseUser } = useAuth();
  const [teacher, setTeacher] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentSession, setCurrentSession] = useState<TeacherSession | null>(null);

  // Subscribe to Firestore real-time updates when user is authenticated
  useEffect(() => {
    if (firebaseUser?.uid) {
      setLoading(true);
      console.log('🔥 Subscribing to teacher profile for userId:', firebaseUser.uid);

      const unsubscribe = subscribeToTeacherProfile(
        firebaseUser.uid,
        async (teacherData) => {
          console.log('🔥 Received teacher data from Firestore:', teacherData);
          setTeacher(teacherData);

          if (teacherData) {
            const session = await getAuthSession();
            setCurrentSession({
              teacher: teacherData,
              academicYear: teacherData.academicYear,
              loginTime: session?.loginTime || new Date().toISOString(),
            });
          } else {
            setCurrentSession(null);
          }

          setLoading(false);
        }
      );

      return () => {
        console.log('🔥 Unsubscribing from teacher profile');
        unsubscribe();
      };
    } else {
      // No Firebase user, reset teacher
      console.log('❌ No Firebase user, clearing teacher data');
      setTeacher(null);
      setCurrentSession(null);
      setLoading(false);
    }
  }, [firebaseUser?.uid]);

  const refreshTeacherData = async () => {
    if (firebaseUser?.uid) {
      try {
        console.log('🔥 Refreshing teacher data from Firestore');
        const teacherData = await getTeacherProfile(firebaseUser.uid);
        console.log('✅ Teacher data refreshed:', teacherData);
      } catch (error) {
        console.error('❌ Error refreshing teacher data:', error);
      }
    }
  };

  const saveTeacher = async (teacherData: Teacher) => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to save teacher profile');
      }

      console.log('🔥 Saving teacher profile to Firestore for userId:', firebaseUser.uid);

      // Save to Firestore
      await saveTeacherToFirestore(firebaseUser.uid, teacherData);
      console.log('✅ Teacher profile saved to Firestore');

      // Real-time listener will update the local state automatically
    } catch (error) {
      console.error('❌ Error saving teacher:', error);
      throw error;
    }
  };

  const updateTeacherProfile = async (updates: Partial<Teacher>) => {
    try {
      if (!firebaseUser?.uid) {
        throw new Error('You must be signed in with Google to update teacher profile');
      }

      if (!teacher) {
        throw new Error('No teacher profile to update');
      }

      console.log('🔥 Updating teacher profile in Firestore');

      const updatedTeacher: Teacher = {
        ...teacher,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      await saveTeacher(updatedTeacher);
      console.log('✅ Teacher profile updated');
    } catch (error) {
      console.error('❌ Error updating teacher profile:', error);
      throw error;
    }
  };

  const changeAcademicYear = async (academicYear: string) => {
    if (teacher) {
      await updateTeacherProfile({ academicYear });
    }
  };

  return (
    <TeacherContext.Provider
      value={{
        teacher,
        loading,
        refreshTeacherData,
        updateTeacherProfile,
        saveTeacher,
        currentSession,
        changeAcademicYear,
      }}
    >
      {children}
    </TeacherContext.Provider>
  );
};

export const useTeacher = (): TeacherContextType => {
  const context = useContext(TeacherContext);
  if (context === undefined) {
    throw new Error('useTeacher must be used within a TeacherProvider');
  }
  return context;
};
