/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      'xs': '320px',   // Extra small devices (small phones)
      'sm': '640px',   // Small devices (phones)
      'md': '768px',   // Medium devices (tablets)
      'lg': '1024px',  // Large devices (desktops)
      'xl': '1280px',  // Extra large devices
      '2xl': '1536px', // 2X Extra large devices
    },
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
            default: '#F5F5F4',  // Very light white for primary text - excellent contrast
            grey: '#C7C7C5',     // Much lighter grey for better readability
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
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      minHeight: {
        'touch': '44px', // Minimum touch target size
      },
      minWidth: {
        'touch': '44px', // Minimum touch target size
      },
    },
  },
  plugins: [],
}
