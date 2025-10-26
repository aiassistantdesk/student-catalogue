/**
 * Utility functions for calculating and managing academic years
 *
 * Academic year runs from June to May
 * Example: If current date is November 2025, academic year is 2025-2026
 */

/**
 * Calculate the current academic year based on current date
 * @returns Academic year in format "YYYY-YYYY" (e.g., "2025-2026")
 */
export const calculateCurrentAcademicYear = (): string => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // getMonth() returns 0-11

  // If current month is June (6) or later, academic year starts this year
  // Otherwise, academic year started last year
  if (currentMonth >= 6) {
    return `${currentYear}-${currentYear + 1}`;
  } else {
    return `${currentYear - 1}-${currentYear}`;
  }
};

/**
 * Generate a list of academic years (current year ±2 years)
 * @returns Array of academic year strings
 */
export const getAcademicYearOptions = (): string[] => {
  const currentAcademicYear = calculateCurrentAcademicYear();
  const startYear = parseInt(currentAcademicYear.split('-')[0]);

  const years: string[] = [];
  for (let i = -2; i <= 2; i++) {
    const year = startYear + i;
    years.push(`${year}-${year + 1}`);
  }

  return years;
};

/**
 * Check if a given academic year is the current academic year
 * @param academicYear Academic year string (e.g., "2025-2026")
 * @returns true if it's the current academic year
 */
export const isCurrentAcademicYear = (academicYear: string): boolean => {
  return academicYear === calculateCurrentAcademicYear();
};
