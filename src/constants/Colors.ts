// Notion-inspired color palette
export const NotionColors = {
  light: {
    // Text colors (best for icons and text)
    text: {
      default: '#37352F',
      grey: '#787774',
      brown: '#9F6B53',
      orange: '#D9730D',
      yellow: '#CB912F',
      green: '#448361',
      blue: '#337EA9',
      purple: '#9065B0',
      pink: '#C14C8A',
      red: '#D44C47',
    },
    // Background colors (callout/banner/text background)
    bg: {
      grey: '#F1F1EF',
      brown: '#F4EEEE',
      orange: '#FAEBDD',
      yellow: '#FBF3DB',
      green: '#EDF3EC',
      blue: '#E7F3F8',
      purple: '#F6F3F9',
      pink: '#FAF1F5',
      red: '#FDEBEC',
    },
    // UI colors
    ui: {
      main: '#FFFFFF',
      sidebar: '#F7F6F3',
      hover: '#FFFFFF',
    },
  },
  dark: {
    // Text colors (best for icons and text)
    text: {
      default: '#F5F5F4',    // Very light white for primary text - excellent contrast
      grey: '#C7C7C5',       // Much lighter grey for better readability
      brown: '#937264',
      orange: '#FFA344',
      yellow: '#FFDC49',
      green: '#4DAB9A',
      blue: '#529CCA',
      purple: '#9A6DD7',
      pink: '#E255A1',
      red: '#FF7369',
    },
    // Background colors (banner/callout background)
    bg: {
      grey: '#454B4E',
      brown: '#594A3A',
      orange: '#594A3A',
      yellow: '#59563B',
      green: '#354C4B',
      blue: '#364954',
      purple: '#443F57',
      pink: '#533B4C',
      red: '#594141',
    },
    // UI colors
    ui: {
      main: '#2F3438',
      sidebar: '#373C3F',
      hover: '#3F4448',
    },
  },
};

// Semantic color mappings using Notion palette
export const Colors = {
  light: {
    // Primary actions use blue
    primary: NotionColors.light.text.blue,
    primaryLight: NotionColors.light.bg.blue,

    // Secondary/neutral elements
    secondary: NotionColors.light.text.grey,

    // Backgrounds
    background: NotionColors.light.ui.main,
    surface: NotionColors.light.ui.sidebar,
    surfaceSecondary: NotionColors.light.bg.grey,

    // Text
    text: NotionColors.light.text.default,
    textSecondary: NotionColors.light.text.grey,

    // Border using grey background
    border: NotionColors.light.bg.grey,

    // Semantic colors
    error: NotionColors.light.text.red,
    errorBg: NotionColors.light.bg.red,
    success: NotionColors.light.text.green,
    successBg: NotionColors.light.bg.green,
    warning: NotionColors.light.text.orange,
    warningBg: NotionColors.light.bg.orange,
    info: NotionColors.light.text.blue,
    infoBg: NotionColors.light.bg.blue,
  },
  dark: {
    // Primary actions use blue
    primary: NotionColors.dark.text.blue,
    primaryLight: NotionColors.dark.bg.blue,

    // Secondary/neutral elements
    secondary: NotionColors.dark.text.grey,

    // Backgrounds
    background: NotionColors.dark.ui.main,
    surface: NotionColors.dark.ui.sidebar,
    surfaceSecondary: NotionColors.dark.bg.grey,

    // Text - dark mode uses light white/grey for better contrast
    text: NotionColors.dark.text.default,
    textSecondary: NotionColors.dark.text.grey,

    // Border using grey background
    border: NotionColors.dark.bg.grey,

    // Semantic colors
    error: NotionColors.dark.text.red,
    errorBg: NotionColors.dark.bg.red,
    success: NotionColors.dark.text.green,
    successBg: NotionColors.dark.bg.green,
    warning: NotionColors.dark.text.orange,
    warningBg: NotionColors.dark.bg.orange,
    info: NotionColors.dark.text.blue,
    infoBg: NotionColors.dark.bg.blue,
  },
};

// Type definitions for better IDE support
export type ColorTheme = typeof Colors.light;
export type NotionColorTheme = typeof NotionColors.light;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const FontWeights = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};
