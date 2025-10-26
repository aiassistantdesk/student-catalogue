/**
 * Utility functions for date handling in forms
 */

/**
 * Get the number of days in a given month and year
 * @param month Month number (1-12)
 * @param year Full year (e.g., 2025)
 * @returns Number of days in the month
 */
export const getDaysInMonth = (month: number, year: number): number => {
  // Month is 1-12, but Date constructor expects 0-11
  // Using day 0 of next month gives last day of current month
  return new Date(year, month, 0).getDate();
};

/**
 * Convert DD-MM-YYYY to ISO format (YYYY-MM-DD)
 * @param day Day of month (1-31)
 * @param month Month (1-12)
 * @param year Full year
 * @returns ISO format date string
 */
export const formatDateToISO = (day: string, month: string, year: string): string => {
  const paddedMonth = month.padStart(2, '0');
  const paddedDay = day.padStart(2, '0');
  return `${year}-${paddedMonth}-${paddedDay}`;
};

/**
 * Parse ISO date (YYYY-MM-DD) to DD-MM-YYYY components
 * @param isoDate ISO format date string
 * @returns Object with day, month, year as strings
 */
export const parseISODate = (isoDate: string): { day: string; month: string; year: string } => {
  const [year, month, day] = isoDate.split('-');
  return {
    day: parseInt(day).toString(), // Remove leading zero
    month: parseInt(month).toString(), // Remove leading zero
    year,
  };
};

/**
 * Generate array of day options for dropdown
 * @param month Current selected month (1-12)
 * @param year Current selected year
 * @returns Array of day numbers
 */
export const getDayOptions = (month: string, year: string): number[] => {
  if (!month || !year) {
    // If month/year not selected, show all 31 days
    return Array.from({ length: 31 }, (_, i) => i + 1);
  }

  const daysInMonth = getDaysInMonth(parseInt(month), parseInt(year));
  return Array.from({ length: daysInMonth }, (_, i) => i + 1);
};

/**
 * Generate array of month options with names
 * @returns Array of objects with label and value
 */
export const getMonthOptions = (): { label: string; value: string }[] => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return monthNames.map((name, index) => ({
    label: `${index + 1} - ${name}`,
    value: (index + 1).toString(),
  }));
};

/**
 * Generate array of year options (2000 to current year)
 * @returns Array of year numbers in descending order
 */
export const getYearOptions = (): number[] => {
  const currentYear = new Date().getFullYear();
  const years: number[] = [];

  for (let year = currentYear; year >= 2000; year--) {
    years.push(year);
  }

  return years;
};

/**
 * Validate if a date is valid
 * @param day Day (1-31)
 * @param month Month (1-12)
 * @param year Full year
 * @returns true if date is valid
 */
export const isValidDate = (day: string, month: string, year: string): boolean => {
  const d = parseInt(day);
  const m = parseInt(month);
  const y = parseInt(year);

  if (isNaN(d) || isNaN(m) || isNaN(y)) {
    return false;
  }

  if (m < 1 || m > 12) {
    return false;
  }

  if (d < 1 || d > getDaysInMonth(m, y)) {
    return false;
  }

  return true;
};
