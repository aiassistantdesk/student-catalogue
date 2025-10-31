## Project Color Usage

### 1. Defined Color Palettes

#### 1.1. src/constants/Colors.ts (Notion-inspired and Semantic Colors)

```typescript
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
```

#### 1.2. tailwind.config.js (Tailwind Default and Extended Colors)

```javascript
// ... (other tailwind config)
    extend: {
      colors: {
        // Notion-inspired color palette
        notion: {
          // Light mode text colors (best for icons)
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
          // Light mode backgrounds (callout/banner/text background)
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
          // Light mode UI colors
          ui: {
            main: '#FFFFFF',
            sidebar: '#F7F6F3',
            hover: '#FFFFFF',
          },
          // Dark mode text colors (best for icons)
          darkText: {
            default: '#F5F5F4',
            grey: '#C7C7C5',
            brown: '#937264',
            orange: '#FFA344',
            yellow: '#FFDC49',
            green: '#4DAB9A',
            blue: '#529CCA',
            purple: '#9A6DD7',
            pink: '#E255A1',
            red: '#FF7369',
          },
          // Dark mode backgrounds (banner/callout background)
          darkBg: {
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
          // Dark mode UI colors
          darkUi: {
            main: '#2F3438',
            sidebar: '#373C3F',
            hover: '#3F4448',
          },
        },
        // Legacy colors (keeping for backwards compatibility during migration)
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      // ... (other tailwind extend properties)
    },
// ... (other tailwind config)
```

### 2. Directly Used Hex Codes (Outside of Defined Palettes)

*   **`#000` (Black):**
    *   `src/theme/shadows.ts`: L11, L18, L25, L32
    *   `src/components/ui/Toast.tsx`: L67
    *   `src/components/ui/ProfileMenu.tsx`: L80, L116, L143, L255, L282, L343
    *   `src/screens/LoginScreen.tsx`: L170

*   **`#4285F4` (Google Blue):**
    *   `src/components/icons/GoogleIcon.tsx`: L13

*   **`#34A853` (Google Green):**
    *   `src/components/icons/GoogleIcon.tsx`: L18

*   **`#FBBC05` (Google Yellow):**
    *   `src/components/icons/GoogleIcon.tsx`: L23

*   **`#EA4335` (Google Red):**
    *   `src/components/icons/GoogleIcon.tsx`: L28

*   **`#6b7280` (Grey):**
    *   `src/components/students/SortControls.tsx`: L47
    *   `src/components/ui/Modal.tsx`: L60
    *   `src/components/ui/ProfileMenu.tsx`: L97, L132, L169, L177, L183, L197, L209, L221
    *   `src/components/students/FilterControls.tsx`: L96
    *   `src/navigation/RootNavigator.tsx`: L27

*   **`#2563eb` (Blue):**
    *   `src/components/students/SortControls.tsx`: L83
    *   `src/components/dashboard/QuickActions.tsx`: L38
    *   `src/components/dashboard/StatsCard.tsx`: L17
    *   `src/components/ui/LoadingSpinner.tsx`: L13
    *   `src/components/students/StudentCard.tsx`: L80
    *   `src/components/ui/ProfileMenu.tsx`: L292, L318

*   **`#9ca3af` (Grey):**
    *   `src/components/dashboard/RecentStudents.tsx`: L52
    *   `src/components/ui/SearchBar.tsx`: L21, L27, L38
    *   `src/components/students/StudentCard.tsx`: L90
    *   `src/components/ui/ProfileMenu.tsx`: L97
    *   `src/components/students/StudentList.tsx`: L24

*   **`#ffffff` (White):**
    *   `src/components/dashboard/QuickActions.tsx`: L25
    *   `src/components/ui/Button.tsx`: L154
    *   `src/components/students/StudentForm.tsx`: L169
    *   `src/components/students/StudentProfile.tsx`: L38, L69, L73
    *   `src/components/teachers/ProfileInfoModal.tsx`: L34, L126
    *   `src/screens/LoginScreen.tsx`: L126
    *   `src/screens/StudentsScreen.tsx`: L300, L479
    *   `src/screens/SettingsScreen.tsx`: L469
    *   `src/screens/CreateTeacherScreen.tsx`: L119
    *   `src/navigation/RootNavigator.tsx`: L25
    *   `app.json`: L13, L22

*   **`#dbeafe` (Light Blue):**
    *   `src/components/dashboard/StatsCard.tsx`: L18

*   **`#f59e0b` (Orange/Yellow):**
    *   `src/components/ui/DarkModeToggle.tsx`: L53, L55

*   **`#ef4444` (Red):**
    *   `src/components/students/StudentCard.tsx`: L87
    *   `src/screens/LoginScreen.tsx`: L152

*   **`#2663EB` (Blue):**
    *   `src/components/ui/ProfileMenu.tsx`: L142

*   **`#3b82f6` (Blue):**
    *   `src/components/ui/ProfileMenu.tsx`: L240
    *   `src/navigation/RootNavigator.tsx`: L26

*   **`#dc2626` (Red):**
    *   `src/components/ui/ProfileMenu.tsx`: L352, L371

*   **`#60A5FA` (Light Blue):**
    *   `src/components/teachers/ProfileInfoModal.tsx`: L43, L56, L69, L82, L95, L109

*   **`#374151` (Dark Grey):**
    *   `src/screens/ProfileScreen.tsx`: L47