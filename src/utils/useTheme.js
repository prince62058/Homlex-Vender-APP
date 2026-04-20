import { useColorScheme } from 'react-native';
import { useMemo } from 'react';
import { Theme } from '../constants';

/**
 * Shared hook — replaces the 2-line pattern repeated in every screen:
 *   const isDark = useColorScheme() === 'dark';
 *   const themeMode = isDark ? Theme.dark : Theme.light;
 *
 * Usage:
 *   const { isDark, themeMode } = useTheme();
 */
export const useTheme = () => {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';
    const themeMode = useMemo(() => isDark ? Theme.dark : Theme.light, [isDark]);
    return { isDark, themeMode };
};
