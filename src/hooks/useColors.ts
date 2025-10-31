import { useTheme } from '../contexts/ThemeContext';
import { Colors, NotionColors } from '../constants/Colors';

/**
 * Hook to access theme-aware colors
 * Returns colors based on current theme (light/dark)
 *
 * Usage:
 * const colors = useColors();
 * <View style={{ backgroundColor: colors.background }} />
 * <Text style={{ color: colors.text }}>Hello</Text>
 *
 * For direct access to Notion colors:
 * const notion = useNotionColors();
 * <View style={{ backgroundColor: notion.bg.blue }} />
 */
export function useColors() {
  const { theme } = useTheme();
  return theme === 'dark' ? Colors.dark : Colors.light;
}

/**
 * Hook to access theme-aware Notion color palette
 * Provides direct access to all Notion colors (text, bg, ui)
 *
 * Usage:
 * const notion = useNotionColors();
 * <View style={{ backgroundColor: notion.bg.blue }} />
 * <Text style={{ color: notion.text.purple }}>Hello</Text>
 */
export function useNotionColors() {
  const { theme } = useTheme();
  return theme === 'dark' ? NotionColors.dark : NotionColors.light;
}
